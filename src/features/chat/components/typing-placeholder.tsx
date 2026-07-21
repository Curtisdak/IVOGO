export function TypingPlaceholder() {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs text-slate-500 shadow-sm">
      <span className="size-1.5 rounded-full bg-slate-300" />
      <span className="size-1.5 rounded-full bg-slate-300" />
      <span className="size-1.5 rounded-full bg-slate-300" />
      <span className="ml-1">Synchronisation temps réel bientôt avec Ably</span>
    </div>
  );
}
