"use client";
import { useState } from "react";
import { Avatar, Badge, PageHeading, useToast } from "@/components/ui";
import { fmtDate, prayers as seed, type Prayer } from "@/lib/data";

const tone = { Open: "blue", Praying: "gold", Answered: "green" } as const;

export default function AdminPrayers() {
  const toast = useToast();
  const [list, setList] = useState<Prayer[]>(seed);
  const [filter, setFilter] = useState("All");
  const setStatus = (id: number, status: Prayer["status"]) => { setList(list.map((p) => (p.id === id ? { ...p, status } : p))); toast(`Marked as ${status.toLowerCase()}`); };
  return (
    <>
      <PageHeading title="Prayer requests" subtitle="Care for your congregation in prayer." />
      <div className="mb-5 flex flex-wrap gap-2">{["All", "Open", "Praying", "Answered"].map((s) => (<button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === s ? "bg-brand-700 text-white" : "border border-line bg-card text-muted hover:text-fg"}`}>{s}</button>))}</div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.filter((p) => filter === "All" || p.status === filter).map((p) => (
          <div key={p.id} className="card-hover p-5">
            <div className="flex items-center justify-between"><div className="flex items-center gap-3"><Avatar name={p.name} /><div><p className="text-sm font-semibold">{p.name}</p><p className="text-xs text-muted">{fmtDate(p.date)}</p></div></div><Badge tone={tone[p.status]}>{p.status}</Badge></div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{p.request}</p>
            <div className="mt-4 flex gap-2">{(["Open", "Praying", "Answered"] as const).filter((s) => s !== p.status).map((s) => (<button key={s} onClick={() => setStatus(p.id, s)} className="btn-ghost !px-3 !py-1.5 text-xs">Mark {s.toLowerCase()}</button>))}</div>
          </div>))}
      </div>
    </>
  );
}
