"use client";
import { Users } from "lucide-react";
import { useState } from "react";
import { PageHeading, useToast } from "@/components/ui";
import { groups } from "@/lib/data";

export default function Groups() {
  const toast = useToast();
  const [joined, setJoined] = useState<number[]>([2, 4]);
  return (
    <>
      <PageHeading title="Small groups" subtitle="Find community and grow in faith together." />
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => { const j = joined.includes(g.id); return (
          <div key={g.id} className="card-hover flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600"><Users size={20} /></span><div><h3 className="font-semibold">{g.name}</h3><p className="text-sm text-muted">{g.day}</p><p className="text-xs text-gold-600">{g.members + (j ? 1 : 0)} members · {g.leader}</p></div></div>
            <button onClick={() => { setJoined(j ? joined.filter((x) => x !== g.id) : [...joined, g.id]); toast(j ? `Left ${g.name}` : `Welcome to ${g.name}!`); }} className={j ? "btn-ghost" : "btn-primary"}>{j ? "Joined ✓" : "Join"}</button>
          </div>); })}
      </div>
    </>
  );
}
