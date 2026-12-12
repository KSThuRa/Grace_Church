"use client";
import { Save } from "lucide-react";
import { useState } from "react";
import { Avatar, Field, PageHeading, useToast } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [notif, setNotif] = useState({ email: true, sms: false, events: true });
  return (
    <>
      <PageHeading title="My profile" subtitle="Keep your details up to date." />
      <form onSubmit={(e) => { e.preventDefault(); updateUser({ name }); toast("Profile saved"); }} className="grid gap-6 lg:grid-cols-[.6fr_1fr]">
        <div className="card flex flex-col items-center p-8 text-center"><Avatar name={name || "G"} size={96} /><h2 className="mt-4 text-xl font-semibold">{name}</h2><p className="text-sm text-muted">{user?.email}</p><span className="mt-3 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold capitalize text-gold-600">{user?.role}</span></div>
        <div className="card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Full name"><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></Field><Field label="Phone"><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="555-0100" /></Field></div>
          <Field label="About me"><textarea rows={3} className="input resize-none" value={bio} onChange={(e) => setBio(e.target.value)} /></Field>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Notifications</p>
            {([["email", "Weekly email updates"], ["sms", "SMS reminders"], ["events", "New event alerts"]] as const).map(([k, l]) => (
              <label key={k} className="flex cursor-pointer items-center justify-between rounded-xl border border-line p-3 text-sm"><span>{l}</span>
                <span className={`relative h-6 w-11 rounded-full transition ${notif[k] ? "bg-brand-600" : "bg-line"}`}><input type="checkbox" className="sr-only" checked={notif[k]} onChange={() => setNotif({ ...notif, [k]: !notif[k] })} /><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${notif[k] ? "left-[22px]" : "left-0.5"}`} /></span></label>))}
          </div>
          <button className="btn-primary"><Save size={16} /> Save changes</button>
        </div>
      </form>
    </>
  );
}
