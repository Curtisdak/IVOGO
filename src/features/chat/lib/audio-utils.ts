export const MAX_VOICE_MESSAGE_SECONDS = 60;

const preferredAudioTypes = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/ogg;codecs=opus",
];

export function isMediaRecorderAvailable() {
  return typeof window !== "undefined" && "MediaRecorder" in window;
}

export function getSupportedAudioMimeType() {
  if (!isMediaRecorderAvailable()) {
    return undefined;
  }

  return preferredAudioTypes.find((type) => MediaRecorder.isTypeSupported(type));
}

export function formatAudioDuration(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
