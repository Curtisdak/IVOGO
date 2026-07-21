"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";

export type AdminFilterDefinition = {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
};

export function AdminSearchFilter({
  search,
  onSearchChange,
  placeholder = "Rechercher...",
  filters = [],
}: {
  search: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  filters?: AdminFilterDefinition[];
}) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm md:flex-row md:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <Input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder={placeholder} className="pl-9 pr-10" />
        {search ? (
          <button type="button" aria-label="Effacer la recherche" onClick={() => onSearchChange("")} className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {filters.map((filter) => (
        <label key={filter.label} className="grid gap-1 text-xs font-semibold text-slate-500">
          <span className="sr-only">{filter.label}</span>
          <select value={filter.value} onChange={(event) => filter.onChange(event.target.value)} className="h-12 min-w-40 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-ivogo-green focus:ring-2 focus:ring-green-100">
            {filter.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
      ))}
    </section>
  );
}
