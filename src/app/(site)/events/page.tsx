"use client";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { Badge, Reveal, useToast } from "@/components/ui";
import { events } from "@/lib/data";

export default function Events() {
  const toast = useToast();
  const [cat, setCat] = useState("All");
  const [rsvp, setRsvp] = useState<number[]>([]);
  const cats = ["All", ...Array.from(new Set(events.map((e) => e.category)))];
  const list = events.filter((e) => cat === "All" || e.category === cat).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHero eyebrow="Events" title="Gather, celebrate, serve" subtitle="There is always something happening at Grace. Find your next step." />
      <section className="container-x py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-2">{cats.map((c) => (<button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2 text-sm font-medium transition ${cat === c ? "bg-brand-700 text-white shadow-lg shadow-brand-700/25" : "border border-line bg-card text-muted hover:text-fg"}`}>{c}</button>))}</div>
        <div className="grid gap-6 md:grid-cols-2">
          {list.map((e, i) => {
            const d = new Date(e.date + "T12:00:00");
            const going = rsvp.includes(e.id);
            return (
              <Reveal key={e.id} delay={(i % 2) * 0.08}>
                <article className="card-hover flex h-full flex-col gap-5 p-6 sm:flex-row">
                  <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 text-white">
                    <span className="text-xs uppercase tracking-widest text-gold-300">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                    <span className="font-display text-4xl font-semibold leading-none">{d.getDate()}</span>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Badge tone="gold">{e.category}</Badge>
                    <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{e.description}</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted"><span className="flex items-center gap-1.5"><Clock size={14} />{e.time}</span><span className="flex items-center gap-1.5"><MapPin size={14} />{e.location}</span></div>
                    <button onClick={() => { setRsvp(going ? rsvp.filter((x) => x !== e.id) : [...rsvp, e.id]); toast(going ? "RSVP cancelled" : `You're in for “${e.title}”!`); }} className={`mt-4 w-fit ${going ? "btn-ghost" : "btn-primary"}`}><Calendar size={15} />{going ? "Going ✓" : "RSVP"}</button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
