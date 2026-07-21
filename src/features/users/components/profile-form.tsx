"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProfilePhotoUploader } from "@/features/users/components/profile-photo-uploader";
import { saveUserProfile } from "@/features/users/lib/user-storage";
import type { UserProfile } from "@/features/users/types";
import { cn } from "@/lib/utils";

const profileSchema = z.object({
  firstName: z.string().trim().min(1, "Le prénom est requis."),
  lastName: z.string().trim().optional(),
  phoneNumber: z.string().trim().min(1),
  email: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => !value || z.email().safeParse(value).success,
      "Email invalide."
    ),
  city: z.string().trim().optional(),
  bio: z.string().trim().max(160, "La bio est limitée à 160 caractères.").optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

type ProfileFormProps = {
  profile: UserProfile;
};

export function ProfileForm({ profile }: ProfileFormProps) {
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const [photo, setPhoto] = useState<{
    previewUrl: string;
    fileName: string;
  } | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName ?? "",
      phoneNumber: profile.phoneNumber,
      email: profile.email ?? "",
      city: profile.city ?? "",
      bio: profile.bio ?? "",
    },
  });

  function onSubmit(values: ProfileFormValues) {
    const result = profileSchema.safeParse(values);

    if (!result.success) {
      const issue = result.error.issues[0];
      const fieldName = issue?.path[0];

      setError(
        typeof fieldName === "string" && fieldName in values
          ? (fieldName as keyof ProfileFormValues)
          : "firstName",
        {
          type: "manual",
          message: issue?.message ?? "Profil invalide.",
        }
      );
      return;
    }

    saveUserProfile({
      ...profile,
      ...result.data,
      emailVerified:
        result.data.email && result.data.email === profile.email
          ? profile.emailVerified
          : false,
      profileImageUrl: photo?.previewUrl ?? profile.profileImageUrl,
      profilePhotoFileName: photo?.fileName ?? profile.profilePhotoFileName,
    });
    setSuccess(true);
    window.setTimeout(() => router.push("/profile"), 700);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ProfilePhotoUploader profile={profile} onPhotoSelected={setPhoto} />

      <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <FormField
          id="firstName"
          label="Prénom"
          error={errors.firstName?.message}
          inputProps={register("firstName")}
        />
        <FormField
          id="lastName"
          label="Nom"
          error={errors.lastName?.message}
          inputProps={register("lastName")}
        />
        <FormField
          id="phoneNumber"
          label="Téléphone"
          type="tel"
          disabled
          error={errors.phoneNumber?.message}
          inputProps={register("phoneNumber")}
        />
        <p className="-mt-2 rounded-lg bg-slate-100 p-3 text-sm leading-5 text-slate-500">
          Le changement de numéro sera disponible plus tard.
        </p>
        <FormField
          id="email"
          label="Email optionnel"
          type="email"
          error={errors.email?.message}
          inputProps={register("email")}
        />
        <FormField
          id="city"
          label="Ville optionnelle"
          error={errors.city?.message}
          inputProps={register("city")}
        />
        <TextAreaField
          id="bio"
          label="Bio optionnelle"
          error={errors.bio?.message}
          inputProps={register("bio")}
        />
      </section>

      {success ? (
        <p className="rounded-lg bg-green-50 p-3 text-sm font-semibold text-ivogo-green">
          Profil enregistré.
        </p>
      ) : null}

      <Button className="h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400">
        Enregistrer
      </Button>
      <Link
        href="/profile"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-12 w-full rounded-lg border-slate-200 bg-white text-base font-semibold"
        )}
      >
        Retour au profil
      </Link>
    </form>
  );
}

function FormField({
  id,
  label,
  type = "text",
  disabled = false,
  error,
  inputProps,
}: {
  id: string;
  label: string;
  type?: string;
  disabled?: boolean;
  error?: string;
  inputProps: UseFormRegisterReturn;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        disabled={disabled}
        className="h-11"
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

function TextAreaField({
  id,
  label,
  error,
  inputProps,
}: {
  id: string;
  label: string;
  error?: string;
  inputProps: UseFormRegisterReturn;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        className="min-h-24"
        maxLength={160}
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
