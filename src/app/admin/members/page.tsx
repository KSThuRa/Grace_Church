"use client";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Avatar, Badge, Empty, Field, Modal, PageHeading, useToast } from "@/components/ui";
import { fmtDate, members as seed, type Member } from "@/lib/data";

const blank: Member = { id: 0, name: "", email: "", phone: "", role: "Member", status: "Active", joined: new Date().toISOString().slice(0, 10) };

export default function AdminMembers() {
  const toast = useToast();
  const [list, setList] = useState<Member[]>(seed);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("All");
  const [edit, setEdit] = useState<Member | null>(null);
  const rows = useMemo(() => list.filter((m) => (role === "All" || m.role === role) && (m.name + m.email).toLowerCase().includes(q.toLowerCase())), [list, q, role]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    if (edit.id) { setList(list.map((m) => (m.id === edit.id ? edit : m))); toast("Member updated"); }
    else { setList([{ ...edit, id: Date.now() }, ...list]); toast("Member added"); }
    setEdit(null);
  };

  return (
    <>
      <PageHeading title="Members" subtitle={`${list.length} people in your church database`} action={<button className="btn-primary" onClick={() => setEdit({ ...blank })}><Plus size={16} /> Add member</button>} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input className="input pl-11" placeholder="Search name or email…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input sm:w-44" value={role} onChange={(e) => setRole(e.target.value)}>{["All", "Member", "Volunteer", "Leader", "Visitor"].map((r) => <option key={r}>{r}</option>)}</select>
      </div>
      {rows.length === 0 ? <Empty text="No members found." /> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-brand-500/5 text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-4">Member</th><th className="p-4">Role</th><th className="p-4">Status</th><th className="p-4">Joined</th><th className="p-4 text-right">Actions</th></tr></thead>
            <tbody>{rows.map((m) => (
              <tr key={m.id} className="border-t border-line transition hover:bg-brand-500/5">
                <td className="p-4"><div className="flex items-center gap-3"><Avatar name={m.name} /><div><p className="font-semibold">{m.name}</p><p className="text-xs text-muted">{m.email}</p></div></div></td>
                <td className="p-4"><Badge tone="gold">{m.role}</Badge></td>
                <td className="p-4"><Badge tone={m.status === "Active" ? "green" : "gray"}>{m.status}</Badge></td>
                <td className="p-4 text-muted">{fmtDate(m.joined)}</td>
                <td className="p-4"><div className="flex justify-end gap-1">
                  <button aria-label="Edit" onClick={() => setEdit(m)} className="rounded-lg p-2 text-muted transition hover:bg-brand-500/10 hover:text-brand-600"><Pencil size={16} /></button>
                  <button aria-label="Delete" onClick={() => { setList(list.filter((x) => x.id !== m.id)); toast("Member removed"); }} className="rounded-lg p-2 text-muted transition hover:bg-red-500/10 hover:text-red-500"><Trash2 size={16} /></button></div></td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Edit member" : "Add member"}>
        {edit && (
          <form onSubmit={save} className="space-y-4">
            <Field label="Full name"><input required className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field>
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Email"><input required type="email" className="input" value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} /></Field><Field label="Phone"><input className="input" value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} /></Field></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Role"><select className="input" value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value as Member["role"] })}>{["Member", "Volunteer", "Leader", "Visitor"].map((r) => <option key={r}>{r}</option>)}</select></Field>
              <Field label="Status"><select className="input" value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value as Member["status"] })}>{["Active", "Inactive"].map((r) => <option key={r}>{r}</option>)}</select></Field>
            </div>
            <div className="flex justify-end gap-2 pt-2"><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn-primary">Save</button></div>
          </form>)}
      </Modal>
    </>
  );
}
