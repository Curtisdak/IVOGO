"use client";

import { cn } from "@/lib/utils";

type ReviewTagsSelectorProps = {
  availableTags: string[];
  selectedTags: string[];
  onChange: (tags: string[]) => void;
  disabled?: boolean;
};

export function ReviewTagsSelector({
  availableTags,
  selectedTags,
  onChange,
  disabled = false,
}: ReviewTagsSelectorProps) {
  function toggleTag(tag: string) {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter((item) => item !== tag));
      return;
    }

    onChange([...selectedTags, tag]);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {availableTags.map((tag) => {
        const selected = selectedTags.includes(tag);

        return (
          <button
            key={tag}
            type="button"
            disabled={disabled}
            onClick={() => toggleTag(tag)}
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-semibold transition",
              selected
                ? "bg-ivogo-orange text-ivogo-black"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200",
              disabled ? "cursor-not-allowed opacity-60" : ""
            )}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
