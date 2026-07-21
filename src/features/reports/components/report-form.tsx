"use client";

import { AlertTriangle, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { filterChatMessage } from "@/features/chat/lib/message-filter";
import { ReportCategoryCard } from "@/features/reports/components/report-category-card";
import { reportCategories } from "@/features/reports/lib/report-categories";
import { addReport } from "@/features/reports/lib/report-storage";
import type {
  Report,
  ReportCategory,
  ReportPriority,
  ReportSource,
} from "@/features/reports/types";
import { cn } from "@/lib/utils";

const reportFormSchema = z.object({
  category: z.enum([
    "DRIVER_NO_SHOW",
    "TRAVELER_NO_SHOW",
    "PRICE_CHANGED",
    "DANGEROUS_BEHAVIOR",
    "HARASSMENT",
    "FAKE_PROFILE",
    "VEHICLE_NOT_MATCHING",
    "QR_CODE_PROBLEM",
    "PAYMENT_CONFUSION",
    "SUSPICIOUS_CANCELLATION",
    "REVIEW_ABUSE",
    "CHAT_ABUSE",
    "OTHER",
  ]),
  tripId: z.string().trim().max(100).optional(),
  reportedUserName: z.string().trim().max(100).optional(),
  title: z.string().trim().min(5, "Le titre doit contenir au moins 5 caractères.").max(120),
  description: z
    .string()
    .trim()
    .min(20, "La description doit contenir au moins 20 caractères.")
    .max(1000, "La description est limitée à 1000 caractères."),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  source: z.enum(["TRIP", "CHAT", "REVIEW", "PROFILE", "PAYMENT", "OTHER"]),
});

type ReportFormValues = {
  category: ReportCategory | "";
  tripId?: string;
  reportedUserName?: string;
  title: string;
  description: string;
  priority: ReportPriority;
  source: ReportSource;
};

type ReportFormProps = {
  source?: ReportSource;
  tripId?: string;
};

const priorities: Array<{
  value: ReportPriority;
  label: string;
  description: string;
}> = [
  { value: "LOW", label: "Normal", description: "Suivi standard" },
  { value: "MEDIUM", label: "Important", description: "Impact significatif" },
  { value: "HIGH", label: "Urgent", description: "Sécurité ou fraude" },
];

export function ReportForm({ source = "OTHER", tripId = "" }: ReportFormProps) {
  const router = useRouter();
  const {
    clearErrors,
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    setError,
    setValue,
  } = useForm<ReportFormValues>({
    defaultValues: {
      category: "",
      tripId,
      reportedUserName: "",
      title: "",
      description: "",
      priority: "LOW",
      source,
    },
  });

  const selectedCategory = useWatch({ control, name: "category" });
  const selectedPriority = useWatch({ control, name: "priority" });
  const description = useWatch({ control, name: "description" }) ?? "";

  function submitReport(values: ReportFormValues) {
    clearErrors();
    const parsed = reportFormSchema.safeParse(values);

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ReportFormValues;
        setError(field, { type: "validate", message: issue.message });
      }
      return;
    }

    const filterResult = filterChatMessage(parsed.data.description);

    if (!filterResult.allowed && filterResult.reason === "CONTACT_INFO") {
      setError("description", {
        type: "validate",
        message:
          "Les numéros, emails et liens WhatsApp ne sont pas autorisés dans les signalements.",
      });
      return;
    }

    const now = new Date().toISOString();
    const report: Report = {
      id: `report-${now.replace(/\D/g, "")}`,
      userId: "user-jean",
      userName: "Jean Kouassi",
      tripId: parsed.data.tripId || undefined,
      reportedUserName: parsed.data.reportedUserName || undefined,
      category: parsed.data.category,
      title: parsed.data.title,
      description: parsed.data.description,
      priority: parsed.data.priority,
      source: parsed.data.source,
      status: parsed.data.priority === "HIGH" ? "UNDER_REVIEW" : "OPEN",
      createdAt: now,
      updatedAt: now,
    };

    addReport(report);
    router.push(`/reports/${report.id}`);
  }

  return (
    <form onSubmit={handleSubmit(submitReport)} className="space-y-5">
      <input type="hidden" {...register("category")} />
      <input type="hidden" {...register("source")} />

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <Label className="text-base font-semibold">Catégorie du problème</Label>
        <p className="mt-1 text-sm leading-5 text-slate-500">
          Choisissez la situation qui correspond le mieux.
        </p>
        <div className="mt-4 grid gap-2">
          {reportCategories.map((category) => (
            <ReportCategoryCard
              key={category.value}
              category={category}
              selected={selectedCategory === category.value}
              onSelect={() => {
                setValue("category", category.value);
                clearErrors("category");
              }}
            />
          ))}
        </div>
        {errors.category ? <FieldError message={errors.category.message} /> : null}
      </section>

      <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="space-y-2">
          <Label htmlFor="reportTripId">Trajet concerné (optionnel)</Label>
          <Input
            id="reportTripId"
            placeholder="Ex. abj-yak-001"
            {...register("tripId")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reportedUserName">Personne concernée (optionnel)</Label>
          <Input
            id="reportedUserName"
            placeholder="Nom affiché dans IvoGo"
            {...register("reportedUserName")}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reportTitle">Titre</Label>
          <Input
            id="reportTitle"
            aria-invalid={Boolean(errors.title)}
            placeholder="Résumez le problème"
            {...register("title")}
          />
          {errors.title ? <FieldError message={errors.title.message} /> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="reportDescription">Description</Label>
          <Textarea
            id="reportDescription"
            aria-invalid={Boolean(errors.description)}
            className="min-h-32"
            maxLength={1000}
            placeholder="Expliquez les faits, le lieu et le moment sans partager de coordonnées."
            {...register("description")}
          />
          <div className="flex items-start justify-between gap-3 text-xs text-slate-500">
            <span>Aucun numéro, email ou lien de contact.</span>
            <span>{description.length}/1000</span>
          </div>
          {errors.description ? (
            <FieldError message={errors.description.message} />
          ) : null}
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <Label className="text-base font-semibold">Niveau d&apos;urgence</Label>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {priorities.map((priority) => (
            <button
              key={priority.value}
              type="button"
              aria-pressed={selectedPriority === priority.value}
              onClick={() => setValue("priority", priority.value)}
              className={cn(
                "min-h-20 rounded-lg border p-2 text-center transition",
                selectedPriority === priority.value
                  ? "border-ivogo-orange bg-orange-50"
                  : "border-slate-200 bg-white"
              )}
            >
              <span className="block text-sm font-semibold text-ivogo-black">
                {priority.label}
              </span>
              <span className="mt-1 block text-[11px] leading-4 text-slate-500">
                {priority.description}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="flex gap-3 rounded-lg border border-orange-100 bg-orange-50 p-4 text-sm leading-5 text-slate-700">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-ivogo-orange" aria-hidden="true" />
        <p>
          Les signalements aident à protéger la communauté IvoGo. Ils seront
          examinés avant toute décision.
        </p>
      </section>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
      >
        <Send className="size-5" aria-hidden="true" />
        {isSubmitting ? "Envoi..." : "Envoyer le signalement"}
      </Button>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? (
    <p className="mt-2 text-sm font-medium text-red-600">{message}</p>
  ) : null;
}
