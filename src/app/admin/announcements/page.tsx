"use client";
import { Megaphone, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, Field, PageHeading, useToast } from "@/components/ui";
import { announcements as seed, fmtDate, type Announcement } from "@/lib/data";

export default function AdminAnnouncements() {
  const toast = useToast();
  const [list, setList] = useState<Announcement[]>(seed);
  const [f, setF] = useState<{ title: string; body: string; audience: Announcement["audience"] }>({ title: "", body: "", audience: "Everyone" });
  return (
    <>
      <PageHeading title="Announcements" subtitle="Share news with your church family." />
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <form onSubmit={(e) => { e.preventDefault(); setList([{ id: Date.now(), ...f, date: new Date().toISOString().slice(0, 10) }, ...list]); setF({ title: "", body: "", audience: "Everyone" }); toast("Announcement posted"); }} className="card h-fit space-y-4 p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><Megaphone size={18} className="text-gold-500" /> Compose</h2>
          <Field label="Title"><input required className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
          <Field label="Audience"><select className="input" value={f.audience} onChange={(e) => setF({ ...f, audience: e.target.value as Announcement["audience"] })}>{["Everyone", "Members", "Leaders"].map((a) => <option key={a}>{a}</option>)}</select></Field>
          <Field label="Message"><textarea required rows={5} className="input resize-none" value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} /></Field>
          <button className="btn-primary"><Send size={16} /> Publish</button>
        </form>
        <div className="space-y-4">{list.map((a) => (
          <div key={a.id} className="card-hover p-5">
            <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{a.title}</h3><p className="text-xs text-muted">{fmtDate(a.date)}</p></div><div className="flex items-center gap-2"><Badge tone="gold">{a.audience}</Badge><button aria-label="Delete" onClick={() => { setList(list.filter((x) => x.id !== a.id)); toast("Announcement deleted"); }} className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500"><Trash2 size={15} /></button></div></div>
            <p className="mt-2 text-sm text-muted">{a.body}</p>
          </div>))}</div>
      </div>
    </>
  );
}
