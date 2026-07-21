"use client";

import { Camera } from "lucide-react";
import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getUserInitials } from "@/features/users/lib/user-display";
import type { UserProfile } from "@/features/users/types";

type ProfilePhotoUploaderProps = {
  profile: UserProfile;
  onPhotoSelected: (params: {
    previewUrl: string;
    fileName: string;
  }) => void;
};

export function ProfilePhotoUploader({
  profile,
  onPhotoSelected,
}: ProfilePhotoUploaderProps) {
  const [previewUrl, setPreviewUrl] = useState(profile.profileImageUrl ?? "");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        window.URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (objectUrlRef.current) {
      window.URL.revokeObjectURL(objectUrlRef.current);
    }

    const nextPreviewUrl = window.URL.createObjectURL(file);
    objectUrlRef.current = nextPreviewUrl;
    setPreviewUrl(nextPreviewUrl);
    onPhotoSelected({
      previewUrl: nextPreviewUrl,
      fileName: file.name,
    });
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <Avatar className="size-20">
          <AvatarImage src={previewUrl} alt={profile.firstName} />
          <AvatarFallback className="bg-ivogo-black text-xl font-semibold text-white">
            {getUserInitials(profile)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-ivogo-black">Photo de profil</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            Votre photo aide les autres utilisateurs à vous reconnaître.
          </p>
          {profile.profilePhotoFileName ? (
            <p className="mt-1 truncate text-xs text-slate-400">
              Fichier actuel : {profile.profilePhotoFileName}
            </p>
          ) : null}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={() => inputRef.current?.click()}
        className="mt-4 h-11 w-full border-slate-200 bg-white"
      >
        <Camera className="size-4" aria-hidden="true" />
        Ajouter ou changer la photo
      </Button>
    </section>
  );
}
