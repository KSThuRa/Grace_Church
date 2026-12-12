"use client";
import { Save } from "lucide-react";
import { useState } from "react";
import { Field, PageHeading, useToast } from "@/components/ui";
import { church } from "@/lib/data";

export default function AdminSettings() {
  const toast = useToast();
  const [f, setF] = useState({ name: church.name, email: church.email, phone: church.phone, address: church.address });
  const [opts, setOpts] = useState({ online: true, registrations: true, giving: true });
  return (
    <>
      <PageHeading title="Settings" subtitle="Church profile and site options." />
      <form onSubmit={(e) => { e.preventDefault(); toast("Settings saved"); }} className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-4 p-6"><h2 className="text-xl font-semibold">Church profile</h2>
          {(["name", "email", "phone", "address"] as const).map((k) => (<Field key={k} label={k}><input className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></Field>))}</div>
        <div className="card h-fit space-y-3 p-6"><h2 className="text-xl font-semibold">Site options</h2>
          {([["online", "Show online giving"], ["registrations", "Allow new member sign-ups"], ["giving", "Email giving receipts"]] as const).map(([k, l]) => (
            <label key={k} className="flex cursor-pointer items-center justify-between rounded-xl border border-line p-3 text-sm"><span>{l}</span>
              <span className={`relative h-6 w-11 rounded-full transition ${opts[k] ? "bg-brand-600" : "bg-line"}`}><input type="checkbox" className="sr-only" checked={opts[k]} onChange={() => setOpts({ ...opts, [k]: !opts[k] })} /><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${opts[k] ? "left-[22px]" : "left-0.5"}`} /></span></label>))}
          <button className="btn-primary mt-2"><Save size={16} /> Save settings</button></div>
      </form>
    </>
  );
}
