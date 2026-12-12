import { Cross } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-500/20" />
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
        <Cross size={20} className="text-gold-500" />
      </div>
      <p className="text-sm text-muted">Loading…</p>
    </div>
  );
}
