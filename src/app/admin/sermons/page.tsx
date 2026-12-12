"use client";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Field, Modal, PageHeading, useToast } from "@/components/ui";
import { fmtDate, sermons as seed, type Sermon } from "@/lib/data";

export default function AdminSermons() {
  const toast = useToast();
  const [list, setList] = useState<Sermon[]>(seed);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ title: "", speaker: "", series: "", verse: "", date: "", duration: "40 min" });
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    setList([{ id: Date.now(), ...f, hue: Math.floor(Math.random() * 360) }, ...list]);
    setF({ title: "", speaker: "", series: "", verse: "", date: "", duration: "40 min" });
    setOpen(false); toast("Sermon published");
  };
  return (
    <>
      <PageHeading title="Sermons" subtitle="Publish and manage your message library." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Add sermon</button>} />
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-brand-500/5 text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-4">Title</th><th className="p-4">Speaker</th><th className="p-4">Series</th><th className="p-4">Date</th><th className="p-4 text-right">Actions</th></tr></thead>
          <tbody>{list.map((s) => (
            <tr key={s.id} className="border-t border-line transition hover:bg-brand-500/5">
              <td className="p-4"><div className="flex items-center gap-3"><span className="h-10 w-14 shrink-0 rounded-lg" style={{ background: `linear-gradient(135deg, hsl(${s.hue} 70% 30%), hsl(${s.hue + 40} 70% 55%))` }} /><div><p className="font-semibold">{s.title}</p><p className="text-xs text-muted">{s.verse}</p></div></div></td>
              <td className="p-4">{s.speaker}</td><td className="p-4 text-muted">{s.series}</td><td className="p-4 text-muted">{s.date ? fmtDate(s.date) : "—"}</td>
              <td className="p-4 text-right"><button aria-label="Delete" onClick={() => { setList(list.filter((x) => x.id !== s.id)); toast("Sermon removed"); }} className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500"><Trash2 size={16} /></button></td>
            </tr>))}</tbody>
        </table>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Add sermon">
        <form onSubmit={add} className="space-y-4">
          <Field label="Title"><input required className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Speaker"><input required className="input" value={f.speaker} onChange={(e) => setF({ ...f, speaker: e.target.value })} /></Field><Field label="Series"><input required className="input" value={f.series} onChange={(e) => setF({ ...f, series: e.target.value })} /></Field></div>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Scripture"><input className="input" placeholder="John 3:16" value={f.verse} onChange={(e) => setF({ ...f, verse: e.target.value })} /></Field><Field label="Date"><input required type="date" className="input" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field></div>
          <div className="flex justify-end gap-2"><button type="button" className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary">Publish</button></div>
        </form>
      </Modal>
    </>
  );
}
