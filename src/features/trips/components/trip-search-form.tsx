"use client";

import { useForm } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const tripSearchSchema = z.object({
  fromCity: z.string().trim().optional(),
  toCity: z.string().trim().optional(),
  departureDate: z.string().optional(),
  passengers: z.coerce
    .number({ error: "Nombre de passagers invalide." })
    .int("Nombre de passagers invalide.")
    .min(1, "Choisissez au moins 1 passager.")
    .max(8, "Maximum 8 passagers pour cette recherche."),
});

export type TripSearchValues = z.infer<typeof tripSearchSchema>;

type TripSearchFormProps = {
  onSearch: (values: TripSearchValues) => void;
};

export function TripSearchForm({ onSearch }: TripSearchFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<TripSearchValues>({
    defaultValues: {
      fromCity: "Abidjan",
      toCity: "",
      departureDate: "",
      passengers: 1,
    },
  });

  function submit(values: TripSearchValues) {
    const result = tripSearchSchema.safeParse(values);

    if (!result.success) {
      const issue = result.error.issues[0];
      setError("passengers", {
        type: "manual",
        message: issue?.message ?? "Recherche invalide.",
      });
      return;
    }

    onSearch(result.data);
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="space-y-4">
        <SearchField
          id="fromCity"
          label="Ville de départ"
          iconTone="orange"
          placeholder="Abidjan"
          register={register("fromCity")}
        />
        <SearchField
          id="toCity"
          label="Ville d’arrivée"
          iconTone="green"
          placeholder="Bouaké"
          register={register("toCity")}
        />
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="departureDate">Date</Label>
            <div className="relative">
              <CalendarDays
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                id="departureDate"
                type="date"
                className="h-11 pl-9"
                {...register("departureDate")}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="passengers">Passagers</Label>
            <div className="relative">
              <Users
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                id="passengers"
                type="number"
                min={1}
                max={8}
                className="h-11 pl-9"
                {...register("passengers", { valueAsNumber: true })}
              />
            </div>
          </div>
        </div>
      </div>

      {errors.passengers ? (
        <p className="mt-3 text-sm text-red-600">{errors.passengers.message}</p>
      ) : null}

      <Button className="mt-5 h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400">
        Rechercher
      </Button>
    </form>
  );
}

type SearchFieldProps = {
  id: "fromCity" | "toCity";
  label: string;
  iconTone: "orange" | "green";
  placeholder: string;
  register: UseFormRegisterReturn;
};

function SearchField({
  id,
  label,
  iconTone,
  placeholder,
  register,
}: SearchFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <MapPin
          className={
            iconTone === "orange"
              ? "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ivogo-orange"
              : "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ivogo-green"
          }
          aria-hidden="true"
        />
        <Input
          id={id}
          placeholder={placeholder}
          className="h-11 pl-9"
          {...register}
        />
      </div>
    </div>
  );
}
