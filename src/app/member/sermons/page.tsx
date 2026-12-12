"use client";
import { Bookmark, Play } from "lucide-react";
import { useState } from "react";
import { PageHeading, useToast } from "@/components/ui";
import { fmtDate, sermons } from "@/lib/data";

export default function MemberSermons() {
  const toast = useToast();
  const [saved, setSaved] = useState<number[]>([]);
  return (
    <>
      <PageHeading title="Sermon library" subtitle="Watch, save and revisit messages." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {sermons.map((s) => (
          <div key={s.id} className="card-hover overflow-hidden">
            <div className="relative flex aspect-video items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${s.hue} 70% 28%), hsl(${s.hue + 40} 75% 55%))` }}>
              <button onClick={() => toast(`Playing “${s.title}”`)} aria-label="Play" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-xl transition hover:scale-110"><Play size={18} className="ml-0.5" /></button>
            </div>
            <div className="flex items-start justify-between gap-2 p-4">
              <div><h3 className="font-semibold">{s.title}</h3><p className="text-xs text-muted">{s.speaker} · {fmtDate(s.date)}</p></div>
              <button onClick={() => { setSaved(saved.includes(s.id) ? saved.filter((x) => x !== s.id) : [...saved, s.id]); toast(saved.includes(s.id) ? "Removed from saved" : "Saved for later"); }} aria-label="Save" className={`rounded-full p-2 transition ${saved.includes(s.id) ? "bg-gold-400/20 text-gold-600" : "text-muted hover:bg-brand-500/10"}`}><Bookmark size={16} fill={saved.includes(s.id) ? "currentColor" : "none"} /></button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
