"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createDriverPublishedTrip,
  saveDriverTrip,
} from "@/features/trips/lib/trip-storage";

const publishTripSchema = z.object({
  fromCity: z.string().trim().min(1, "La ville de départ est requise."),
  departureArea: z.string().trim().min(1, "La zone de départ est requise."),
  departureDescription: z
    .string()
    .trim()
    .min(1, "La description du lieu de départ est requise."),
  toCity: z.string().trim().min(1, "La ville d’arrivée est requise."),
  arrivalArea: z.string().trim().min(1, "La zone d’arrivée est requise."),
  arrivalDescription: z
    .string()
    .trim()
    .min(1, "La description du lieu d’arrivée est requise."),
  departureDate: z.string().min(1, "La date est requise."),
  departureTime: z.string().min(1, "L’heure est requise."),
  estimatedDuration: z.string().optional(),
  pricePerSeat: z.coerce
    .number()
    .min(500, "Le prix minimum est 500 FCFA."),
  availableSeats: z.coerce
    .number()
    .int("Nombre de places invalide.")
    .min(1, "Minimum 1 place.")
    .max(10, "Maximum 10 places."),
  allowLuggage: z.boolean(),
  allowSmoking: z.boolean(),
  allowMusic: z.boolean(),
  notes: z.string().optional(),
});

type PublishTripValues = z.infer<typeof publishTripSchema>;

export function PublishTripForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PublishTripValues>({
    defaultValues: {
      fromCity: "Abidjan",
      departureArea: "",
      departureDescription: "",
      toCity: "",
      arrivalArea: "",
      arrivalDescription: "",
      departureDate: "",
      departureTime: "",
      estimatedDuration: "",
      pricePerSeat: 5000,
      availableSeats: 3,
      allowLuggage: true,
      allowSmoking: false,
      allowMusic: true,
      notes: "",
    },
  });

  function onSubmit(values: PublishTripValues) {
    const result = publishTripSchema.safeParse(values);

    if (!result.success) {
      const issue = result.error.issues[0];
      setError("fromCity", {
        type: "manual",
        message: issue?.message ?? "Trajet invalide.",
      });
      return;
    }

    saveDriverTrip(createDriverPublishedTrip(result.data));
    router.push("/driver/trips");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Alert className="border-orange-100 bg-orange-50">
        <AlertTitle>Important</AlertTitle>
        <AlertDescription>
          Après la première réservation, vous ne pourrez plus modifier le prix du
          trajet.
        </AlertDescription>
      </Alert>

      <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <FormField
          id="fromCity"
          label="Ville de départ"
          error={errors.fromCity?.message}
          inputProps={register("fromCity")}
        />
        <FormField
          id="departureArea"
          label="Zone de départ"
          error={errors.departureArea?.message}
          inputProps={register("departureArea")}
        />
        <TextAreaField
          id="departureDescription"
          label="Description du lieu de départ"
          error={errors.departureDescription?.message}
          inputProps={register("departureDescription")}
        />
        <FormField
          id="toCity"
          label="Ville d’arrivée"
          error={errors.toCity?.message}
          inputProps={register("toCity")}
        />
        <FormField
          id="arrivalArea"
          label="Zone d’arrivée"
          error={errors.arrivalArea?.message}
          inputProps={register("arrivalArea")}
        />
        <TextAreaField
          id="arrivalDescription"
          label="Description du lieu d’arrivée"
          error={errors.arrivalDescription?.message}
          inputProps={register("arrivalDescription")}
        />
      </section>

      <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <FormField
          id="departureDate"
          label="Date du départ"
          type="date"
          error={errors.departureDate?.message}
          inputProps={register("departureDate")}
        />
        <FormField
          id="departureTime"
          label="Heure du départ"
          type="time"
          error={errors.departureTime?.message}
          inputProps={register("departureTime")}
        />
        <FormField
          id="estimatedDuration"
          label="Durée estimée (optionnel)"
          error={errors.estimatedDuration?.message}
          inputProps={register("estimatedDuration")}
        />
        <FormField
          id="pricePerSeat"
          label="Prix par siège"
          type="number"
          error={errors.pricePerSeat?.message}
          inputProps={register("pricePerSeat", { valueAsNumber: true })}
        />
        <FormField
          id="availableSeats"
          label="Nombre de places disponibles"
          type="number"
          error={errors.availableSeats?.message}
          inputProps={register("availableSeats", { valueAsNumber: true })}
        />
      </section>

      <section className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <ToggleRow
          label="Bagages autorisés"
          inputProps={register("allowLuggage")}
        />
        <ToggleRow
          label="Fumeur autorisé"
          inputProps={register("allowSmoking")}
        />
        <ToggleRow
          label="Musique autorisée"
          inputProps={register("allowMusic")}
        />
        <TextAreaField
          id="notes"
          label="Notes pour les voyageurs (optionnel)"
          error={errors.notes?.message}
          inputProps={register("notes")}
        />
      </section>

      <Button className="h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400">
        Publier le trajet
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
      <Input id={id} type={type} className="h-11" {...inputProps} />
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
      <Textarea id={id} className="min-h-24" {...inputProps} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

function ToggleRow({
  label,
  inputProps,
}: {
  label: string;
  inputProps: UseFormRegisterReturn;
}) {
  return (
    <label className="flex items-center justify-between rounded-lg bg-slate-50 p-3 text-sm font-medium text-ivogo-black">
      {label}
      <input type="checkbox" className="size-4 accent-[#FF7A00]" {...inputProps} />
    </label>
  );
}
