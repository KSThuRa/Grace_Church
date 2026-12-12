import Link from "next/link";
import { Cross } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-gold-400 shadow-lg shadow-brand-700/30 transition-transform group-hover:rotate-6">
        <Cross size={20} strokeWidth={2.5} />
      </span>
      <span className={`font-display text-lg font-semibold leading-none ${light ? "text-white" : ""}`}>
        Grace<span className="block text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-gold-500">Community Church</span>
      </span>
    </Link>
  );
}
