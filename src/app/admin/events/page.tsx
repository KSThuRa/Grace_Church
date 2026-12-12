"use client";
import { Calendar, Clock, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, Field, Modal, PageHeading, useToast } from "@/components/ui";
import { events as seed, fmtDate, type ChurchEvent } from "@/lib/data";

const blank: ChurchEvent = { id: 0, title: "", date: "", time: "", location: "", category: "Worship", description: "", spots: 100 };

export default function AdminEvents() {
  const toast = useToast();
  const [list, setList] = useState<ChurchEvent[]>(seed);
  const [edit, setEdit] = useState<ChurchEvent | null>(null);
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    if (edit.id) { setList(list.map((x) => (x.id === edit.id ? edit : x))); toast("Event updated"); }
    else { setList([...list, { ...edit, id: Date.now() }]); toast("Event created"); }
    setEdit(null);
  };
  const set = (k: keyof ChurchEvent, v: string | number) => edit && setEdit({ ...edit, [k]: v });
  return (
    <>
      <PageHeading title="Events" subtitle="Create and manage church events." action={<button className="btn-primary" onClick={() => setEdit({ ...blank })}><Plus size={16} /> New event</button>} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[...list].sort((a, b) => a.date.localeCompare(b.date)).map((e) => (
          <div key={e.id} className="card-hover flex flex-col p-5">
            <div className="flex items-start justify-between"><Badge tone="gold">{e.category}</Badge><div className="flex gap-1">
              <button aria-label="Edit" onClick={() => setEdit(e)} className="rounded-lg p-2 text-muted hover:bg-brand-500/10 hover:text-brand-600"><Pencil size={15} /></button>
              <button aria-label="Delete" onClick={() => { setList(list.filter((x) => x.id !== e.id)); toast("Event deleted"); }} className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500"><Trash2 size={15} /></button></div></div>
            <h3 className="mt-3 text-lg font-semibold">{e.title}</h3>
            <p className="mt-1 flex-1 text-sm text-muted">{e.description}</p>
            <div className="mt-4 space-y-1 text-sm text-muted"><p className="flex items-center gap-2"><Calendar size={14} />{e.date ? fmtDate(e.date) : "—"}</p><p className="flex items-center gap-2"><Clock size={14} />{e.time}</p><p className="flex items-center gap-2"><MapPin size={14} />{e.location}</p></div>
            <p className="mt-3 text-xs font-semibold text-gold-600">Capacity: {e.spots}</p>
          </div>))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Edit event" : "New event"}>
        {edit && (
          <form onSubmit={save} className="space-y-4">
            <Field label="Title"><input required className="input" value={edit.title} onChange={(e) => set("title", e.target.value)} /></Field>
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Date"><input required type="date" className="input" value={edit.date} onChange={(e) => set("date", e.target.value)} /></Field><Field label="Time"><input required className="input" placeholder="6:00 PM" value={edit.time} onChange={(e) => set("time", e.target.value)} /></Field></div>
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Location"><input required className="input" value={edit.location} onChange={(e) => set("location", e.target.value)} /></Field>
              <Field label="Category"><select className="input" value={edit.category} onChange={(e) => set("category", e.target.value)}>{["Worship", "Outreach", "Youth", "Fellowship"].map((c) => <option key={c}>{c}</option>)}</select></Field></div>
            <Field label="Capacity"><input type="number" min={1} className="input" value={edit.spots} onChange={(e) => set("spots", Number(e.target.value))} /></Field>
            <Field label="Description"><textarea rows={3} className="input resize-none" value={edit.description} onChange={(e) => set("description", e.target.value)} /></Field>
            <div className="flex justify-end gap-2"><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn-primary">Save</button></div>
          </form>)}
      </Modal>
    </>
  );
}
