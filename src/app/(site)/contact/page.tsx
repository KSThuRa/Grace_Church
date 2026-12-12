"use client";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { Field, Reveal, useToast } from "@/components/ui";
import { church } from "@/lib/data";

export default function Contact() {
  const toast = useToast();
  const [tab, setTab] = useState<"message" | "prayer">("message");
  return (
    <>
      <PageHero eyebrow="Contact" title="We'd love to hear from you" subtitle="Questions, prayer requests, or planning your first visit — reach out anytime." />
      <section className="container-x grid gap-8 py-20 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="space-y-4">
          {[[MapPin, "Address", church.address], [Phone, "Phone", church.phone], [Mail, "Email", church.email], [Clock, "Office hours", "Mon–Fri · 9 AM – 4 PM"]].map(([I, t, d]) => { const Icon = I as typeof Mail; return (
            <div key={t as string} className="card-hover flex items-center gap-4 p-5"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600"><Icon size={20} /></span><div><p className="text-xs font-semibold uppercase tracking-widest text-muted">{t as string}</p><p className="font-medium">{d as string}</p></div></div>); })}
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-white"><div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "32px 32px" }} /><MapPin size={40} className="relative animate-float text-gold-400" /></div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card p-6 shadow-xl sm:p-8">
            <div className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-brand-500/10 p-1">{(["message", "prayer"] as const).map((t) => (<button key={t} onClick={() => setTab(t)} className={`rounded-full py-2 text-sm font-medium capitalize transition ${tab === t ? "bg-brand-700 text-white shadow" : "text-muted"}`}>{t === "message" ? "Send a message" : "Prayer request"}</button>))}</div>
            <form onSubmit={(e) => { e.preventDefault(); toast(tab === "message" ? "Message sent. We'll reply soon!" : "Your prayer request was received 🙏"); (e.target as HTMLFormElement).reset(); }} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2"><Field label="Name"><input required className="input" /></Field><Field label="Email"><input required type="email" className="input" /></Field></div>
              {tab === "message" && <Field label="Subject"><input required className="input" /></Field>}
              <Field label={tab === "message" ? "Message" : "How can we pray for you?"}><textarea required rows={5} className="input resize-none" /></Field>
              <button className="btn-primary"><Send size={16} /> {tab === "message" ? "Send message" : "Submit request"}</button>
            </form>
          </div>
        </Reveal>
      </section>
    </>
  );
}
