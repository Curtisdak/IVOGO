"use client";

import { Mic, Send, Square, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  formatAudioDuration,
  getSupportedAudioMimeType,
  isMediaRecorderAvailable,
  MAX_VOICE_MESSAGE_SECONDS,
} from "@/features/chat/lib/audio-utils";

type VoiceRecorderProps = {
  onSend: (params: { audioUrl: string; durationSeconds: number }) => void;
};

type VoicePreview = {
  audioUrl: string;
  durationSeconds: number;
};

export function VoiceRecorder({ onSend }: VoiceRecorderProps) {
  const [isSupported, setIsSupported] = useState<boolean | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [preview, setPreview] = useState<VoicePreview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const startedAtRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsSupported(
        isMediaRecorderAvailable() && Boolean(navigator.mediaDevices?.getUserMedia)
      );
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    return () => {
      clearRecordingTimer();
      stopStream();
      if (previewUrlRef.current) {
        window.URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  async function startRecording() {
    if (!isSupported) return;

    setError(null);
    clearPreview();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = getSupportedAudioMimeType();
      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined
      );

      chunksRef.current = [];
      cancelledRef.current = false;
      streamRef.current = stream;
      mediaRecorderRef.current = recorder;
      startedAtRef.current = Date.now();

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        clearRecordingTimer();
        stopStream();
        setIsRecording(false);
        setElapsedSeconds(0);

        if (cancelledRef.current) {
          chunksRef.current = [];
          return;
        }

        const durationSeconds = Math.min(
          MAX_VOICE_MESSAGE_SECONDS,
          Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
        );
        const audioBlob = new Blob(chunksRef.current, {
          type: mimeType ?? "audio/webm",
        });
        const audioUrl = window.URL.createObjectURL(audioBlob);

        chunksRef.current = [];
        previewUrlRef.current = audioUrl;
        setPreview({ audioUrl, durationSeconds });
      };

      recorder.start();
      setIsRecording(true);
      setElapsedSeconds(0);
      timerRef.current = window.setInterval(() => {
        const nextElapsed = Math.min(
          MAX_VOICE_MESSAGE_SECONDS,
          Math.floor((Date.now() - startedAtRef.current) / 1000)
        );
        setElapsedSeconds(nextElapsed);
        if (nextElapsed >= MAX_VOICE_MESSAGE_SECONDS) stopRecording();
      }, 250);
    } catch {
      stopStream();
      setIsRecording(false);
      setError("Microphone indisponible. Vérifiez la permission du navigateur.");
    }
  }

  function stopRecording() {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
  }

  function cancelRecording() {
    cancelledRef.current = true;
    stopRecording();
  }

  function clearPreview() {
    if (preview?.audioUrl) window.URL.revokeObjectURL(preview.audioUrl);
    previewUrlRef.current = null;
    setPreview(null);
  }

  function sendPreview() {
    if (!preview) return;
    // Production will upload the audio to ImageKit. This prototype keeps a temporary object URL only.
    onSend({
      audioUrl: preview.audioUrl,
      durationSeconds: preview.durationSeconds,
    });
    previewUrlRef.current = null;
    setPreview(null);
  }

  function clearRecordingTimer() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function stopStream() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }

  return (
    <>
      <Button
        type="button"
        size="icon-lg"
        onClick={startRecording}
        disabled={isSupported !== true || isRecording || Boolean(preview)}
        className="size-11 rounded-full bg-ivogo-orange text-ivogo-black shadow-sm hover:bg-orange-400"
        aria-label="Enregistrer un message vocal"
        title={
          isSupported === false
            ? "L’enregistrement vocal n’est pas disponible"
            : "Message vocal"
        }
      >
        <Mic className="size-5" aria-hidden="true" />
      </Button>

      {isRecording ? (
        <div className="absolute inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-20 flex min-h-12 items-center gap-3 rounded-[24px] bg-white px-2 shadow-xl ring-1 ring-slate-200">
          <button
            type="button"
            onClick={cancelRecording}
            aria-label="Annuler l’enregistrement"
            className="flex size-10 items-center justify-center rounded-full text-red-600 transition hover:bg-red-50"
          >
            <Trash2 className="size-5" aria-hidden="true" />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="size-2.5 animate-pulse rounded-full bg-red-500" />
            <span className="font-mono text-sm font-semibold text-slate-700">
              {formatAudioDuration(elapsedSeconds)}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-red-500 transition-[width]"
                style={{
                  width: `${(elapsedSeconds / MAX_VOICE_MESSAGE_SECONDS) * 100}%`,
                }}
              />
            </div>
            <span className="text-[10px] text-slate-400">
              {MAX_VOICE_MESSAGE_SECONDS}s
            </span>
          </div>
          <Button
            type="button"
            size="icon"
            onClick={stopRecording}
            className="size-10 rounded-full bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
            aria-label="Arrêter l’enregistrement"
          >
            <Square className="size-4 fill-current" aria-hidden="true" />
          </Button>
        </div>
      ) : null}

      {preview ? (
        <div className="absolute inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-20 rounded-lg bg-white p-2 shadow-xl ring-1 ring-slate-200">
          <div className="flex items-center gap-2">
            <audio controls src={preview.audioUrl} className="h-9 min-w-0 flex-1" />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={clearPreview}
              aria-label="Supprimer le message vocal"
              className="text-red-600"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              size="icon"
              onClick={sendPreview}
              aria-label="Envoyer le message vocal"
              className="bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
            >
              <Send className="size-4" aria-hidden="true" />
            </Button>
          </div>
          <p className="mt-1 pl-1 text-[10px] text-slate-400">
            Message vocal · {formatAudioDuration(preview.durationSeconds)}
          </p>
        </div>
      ) : null}

      {error ? (
        <div className="absolute inset-x-2 bottom-16 z-20 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 shadow-sm">
          {error}
        </div>
      ) : null}
    </>
  );
}
