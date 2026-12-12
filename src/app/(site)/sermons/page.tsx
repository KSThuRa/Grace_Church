"use client";
import { Play, Search } from "lucide-react";
import { useMemo, useState } from "react";
import PageHero from "@/components/PageHero";
import { Empty, Reveal, useToast } from "@/components/ui";
import { fmtDate, sermons } from "@/lib/data";

export default function Sermons() {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [series, setSeries] = useState("All");
  const all = ["All", ...Array.from(new Set(sermons.map((s) => s.series)))];
  const list = useMemo(() => sermons.filter((s) => (series === "All" || s.series === series) && (s.title + s.speaker + s.verse).toLowerCase().includes(q.toLowerCase())), [q, series]);
  return (
    <>
      <PageHero eyebrow="Sermons" title="Messages to strengthen your faith" subtitle="Watch, listen and grow — wherever you are." />
      <section className="container-x py-16">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative md:w-80"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input className="input pl-11" placeholder="Search title, speaker, verse…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="flex flex-wrap gap-2">{all.map((s) => (<button key={s} onClick={() => setSeries(s)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${series === s ? "bg-brand-700 text-white shadow-lg shadow-brand-700/25" : "border border-line bg-card text-muted hover:text-fg"}`}>{s}</button>))}</div>
        </div>
        {list.length === 0 ? <Empty text="No sermons match your search." /> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.08}>
                <article className="card-hover group overflow-hidden">
                  <div className="relative flex aspect-video items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${s.hue} 70% 28%), hsl(${s.hue + 40} 75% 55%))` }}>
                    <button onClick={() => toast(`Playing “${s.title}”`)} aria-label={`Play ${s.title}`} className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-xl transition group-hover:scale-110"><Play size={22} className="ml-0.5" /></button>
                    <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">{s.series}</span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2.5 py-0.5 text-xs text-white backdrop-blur">{s.duration}</span>
                  </div>
                  <div className="p-5"><h3 className="text-xl font-semibold">{s.title}</h3><p className="mt-1 text-sm text-muted">{s.speaker}</p><p className="mt-3 text-xs font-semibold uppercase tracking-widest text-gold-600">{s.verse} · {fmtDate(s.date)}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
