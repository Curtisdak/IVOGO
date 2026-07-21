"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ChangeEvent } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { saveDriverLicense } from "@/features/drivers/lib/driver-storage";

const licenseSchema = z.object({
  lastName: z.string().trim().min(1, "Le nom est requis."),
  firstName: z.string().trim().min(1, "Le prénom est requis."),
  licenseNumber: z.string().trim().min(3, "Le numéro du permis est requis."),
});

type LicenseFormValues = z.infer<typeof licenseSchema>;

export function LicenseUploadCard() {
  const router = useRouter();
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LicenseFormValues>({
    defaultValues: {
      lastName: "",
      firstName: "",
      licenseNumber: "",
    },
  });

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setFileName(file.name);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function onSubmit(values: LicenseFormValues) {
    const result = licenseSchema.safeParse(values);

    if (!result.success) {
      const issue = result.error.issues[0];
      setError("licenseNumber", {
        type: "manual",
        message: issue?.message ?? "Informations invalides.",
      });
      return;
    }

    saveDriverLicense({
      ...result.data,
      fileName,
      uploadedAt: new Date().toISOString(),
      hasLicensePhoto: Boolean(fileName),
    });
    router.push("/driver/verification");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Alert className="border-orange-100 bg-orange-50">
        <AlertTitle>Démo</AlertTitle>
        <AlertDescription>
          Le fichier n’est pas encore envoyé au serveur.
        </AlertDescription>
      </Alert>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <Label htmlFor="licensePhoto">Photo du permis</Label>
        <Input
          id="licensePhoto"
          type="file"
          accept="image/*"
          className="mt-2 h-11"
          onChange={handleFileChange}
        />
        {previewUrl ? (
          <Image
            src={previewUrl}
            alt="Aperçu du permis"
            width={360}
            height={180}
            unoptimized
            className="mt-3 h-40 w-full rounded-lg object-cover"
          />
        ) : null}
      </section>

      <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <FormField
          id="lastName"
          label="Nom"
          error={errors.lastName?.message}
          inputProps={register("lastName")}
        />
        <FormField
          id="firstName"
          label="Prénom"
          error={errors.firstName?.message}
          inputProps={register("firstName")}
        />
        <FormField
          id="licenseNumber"
          label="Numéro du permis"
          error={errors.licenseNumber?.message}
          inputProps={register("licenseNumber")}
        />
      </section>

      <Button className="h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400">
        Enregistrer le permis
      </Button>
    </form>
  );
}

function FormField({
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
      <Input id={id} className="h-11" aria-invalid={Boolean(error)} {...inputProps} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
