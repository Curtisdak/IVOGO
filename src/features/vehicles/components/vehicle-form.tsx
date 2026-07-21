"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveVehicle } from "@/features/vehicles/lib/vehicle-storage";

const vehicleSchema = z.object({
  brand: z.string().trim().min(1, "La marque est requise."),
  model: z.string().trim().min(1, "Le modèle est requis."),
  color: z.string().trim().min(1, "La couleur est requise."),
  plateNumber: z.string().trim().min(1, "La plaque est requise."),
  seats: z.coerce
    .number()
    .int("Nombre de places invalide.")
    .min(1, "Minimum 1 place.")
    .max(10, "Maximum 10 places."),
  year: z.string().optional(),
  hasAirConditioning: z.boolean().optional(),
});

type VehicleFormValues = z.infer<typeof vehicleSchema>;

export function VehicleForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    defaultValues: {
      brand: "",
      model: "",
      color: "",
      plateNumber: "",
      seats: 3,
      year: "",
      hasAirConditioning: false,
    },
  });

  function onSubmit(values: VehicleFormValues) {
    const result = vehicleSchema.safeParse(values);

    if (!result.success) {
      const issue = result.error.issues[0];
      setError("brand", {
        type: "manual",
        message: issue?.message ?? "Informations invalides.",
      });
      return;
    }

    saveVehicle(result.data);
    router.push("/driver/verification");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <FormField
          id="brand"
          label="Marque"
          error={errors.brand?.message}
          inputProps={register("brand")}
        />
        <FormField
          id="model"
          label="Modèle"
          error={errors.model?.message}
          inputProps={register("model")}
        />
        <FormField
          id="color"
          label="Couleur"
          error={errors.color?.message}
          inputProps={register("color")}
        />
        <FormField
          id="plateNumber"
          label="Plaque d’immatriculation"
          error={errors.plateNumber?.message}
          inputProps={register("plateNumber")}
        />
        <FormField
          id="seats"
          label="Nombre de places disponibles"
          type="number"
          error={errors.seats?.message}
          inputProps={register("seats", { valueAsNumber: true })}
        />
        <FormField
          id="year"
          label="Année (optionnel)"
          error={errors.year?.message}
          inputProps={register("year")}
        />
        <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm font-medium text-ivogo-black">
          <input
            type="checkbox"
            className="size-4 accent-[#FF7A00]"
            {...register("hasAirConditioning")}
          />
          Climatisation disponible
        </label>
      </section>

      <Button className="h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400">
        Enregistrer le véhicule
      </Button>
    </form>
  );
}

function FormField({
  id,
  label,
  type = "text",
  error,
  inputProps,
}: {
  id: string;
  label: string;
  type?: string;
  error?: string;
  inputProps: UseFormRegisterReturn;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        className="h-11"
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
