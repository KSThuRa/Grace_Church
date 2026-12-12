"use client";
import { HandHeart, Send } from "lucide-react";
import { useState } from "react";
import { Avatar, Badge, PageHeading, useToast } from "@/components/ui";
import { prayers as seed } from "@/lib/data";
import { useAuth } from "@/lib/auth";

export default function PrayerWall() {
  const { user } = useAuth();
  const toast = useToast();
  const [list, setList] = useState(seed.map((p) => ({ ...p, count: 3 + p.id * 2, prayed: false })));
  const [text, setText] = useState("");
  return (
    <>
      <PageHeading title="Prayer wall" subtitle="Share a request and pray for one another." />
      <form onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setList([{ id: Date.now(), name: user?.name ?? "Member", request: text, date: new Date().toISOString().slice(0, 10), status: "Open", count: 0, prayed: false }, ...list]); setText(""); toast("Prayer request shared 🙏"); }} className="card mb-6 flex flex-col gap-3 p-5 sm:flex-row">
        <input className="input" placeholder="How can we pray for you?" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn-primary shrink-0"><Send size={16} /> Share</button>
      </form>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <div key={p.id} className="card-hover p-5">
            <div className="flex items-center justify-between"><div className="flex items-center gap-3"><Avatar name={p.name} /><p className="text-sm font-semibold">{p.name}</p></div><Badge tone={p.status === "Answered" ? "green" : "blue"}>{p.status}</Badge></div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{p.request}</p>
            <button onClick={() => setList(list.map((x) => x.id === p.id ? { ...x, prayed: !x.prayed, count: x.count + (x.prayed ? -1 : 1) } : x))} className={`mt-4 ${p.prayed ? "btn-gold" : "btn-ghost"} !py-1.5 text-xs`}><HandHeart size={14} /> {p.prayed ? "I prayed" : "I'll pray"} · {p.count}</button>
          </div>
        ))}
      </div>
    </>
  );
}
