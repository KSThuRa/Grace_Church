"use client";
import { CheckCircle2, Heart, Lock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { Field, Reveal } from "@/components/ui";

export default function Give() {
  const [amount, setAmount] = useState(100);
  const [freq, setFreq] = useState("One-time");
  const [fund, setFund] = useState("Tithe");
  const [done, setDone] = useState(false);
  return (
    <>
      <PageHero eyebrow="Give" title="Generosity changes lives" subtitle="“Each of you should give what you have decided in your heart to give.” — 2 Corinthians 9:7" />
      <section className="container-x grid gap-8 py-20 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="text-3xl font-semibold">Where your gift goes</h2>
          <div className="mt-6 space-y-4">
            {[["Local ministry", "Kids, youth and family programs that shape the next generation."], ["Missions & outreach", "Food pantry, community care and global partners."], ["Building & care", "Maintaining a safe, welcoming home for our church family."]].map(([t, d]) => (
              <div key={t} className="card-hover flex gap-4 p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-600"><Heart size={20} /></span><div><h3 className="font-semibold">{t}</h3><p className="text-sm text-muted">{d}</p></div></div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card p-6 shadow-xl sm:p-8">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                  <CheckCircle2 size={64} className="mx-auto text-emerald-500" /><h3 className="mt-4 text-2xl font-semibold">Thank you!</h3>
                  <p className="mt-2 text-muted">Your {freq.toLowerCase()} gift of ${amount} to {fund} was received (demo).</p>
                  <button onClick={() => setDone(false)} className="btn-ghost mt-6">Give again</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-5" exit={{ opacity: 0 }}>
                  <div className="grid grid-cols-3 gap-1 rounded-full bg-brand-500/10 p-1">{["One-time", "Weekly", "Monthly"].map((f) => (<button type="button" key={f} onClick={() => setFreq(f)} className={`rounded-full py-2 text-sm font-medium transition ${freq === f ? "bg-brand-700 text-white shadow" : "text-muted"}`}>{f}</button>))}</div>
                  <div className="grid grid-cols-4 gap-2">{[25, 50, 100, 250].map((a) => (<button type="button" key={a} onClick={() => setAmount(a)} className={`rounded-xl border py-3 font-semibold transition ${amount === a ? "border-gold-500 bg-gold-400/15 text-gold-600" : "border-line hover:border-brand-400"}`}>${a}</button>))}</div>
                  <Field label="Custom amount"><input type="number" min={1} className="input" value={amount} onChange={(e) => setAmount(Number(e.target.value))} /></Field>
                  <Field label="Fund"><select className="input" value={fund} onChange={(e) => setFund(e.target.value)}>{["Tithe", "Offering", "Missions", "Building", "Benevolence"].map((f) => <option key={f}>{f}</option>)}</select></Field>
                  <div className="grid gap-4 sm:grid-cols-2"><Field label="Name"><input required className="input" placeholder="Full name" /></Field><Field label="Email"><input required type="email" className="input" placeholder="you@email.com" /></Field></div>
                  <button className="btn-gold w-full py-3.5 text-base"><Heart size={18} /> Give ${amount || 0}</button>
                  <p className="flex items-center justify-center gap-1.5 text-xs text-muted"><Lock size={12} /> Demo form — connect Stripe or your payment provider.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>
    </>
  );
}
