"use client";
import { Baby, Globe, HandHeart, Music, Users, Zap } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal, useToast } from "@/components/ui";
import { groups, ministries } from "@/lib/data";

const icons: Record<string, typeof Users> = { Baby, Zap, Music, Globe, Users, HandHeart };

export default function Ministries() {
  const toast = useToast();
  return (
    <>
      <PageHero eyebrow="Ministries" title="Find your place to serve and grow" subtitle="From nursery to seniors, there is a community waiting for you." />
      <section className="container-x py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m, i) => { const Icon = icons[m.icon] ?? Users; return (
            <Reveal key={m.name} delay={(i % 3) * 0.08}>
              <div className="card-hover group h-full p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-gold-400 transition group-hover:rotate-6"><Icon size={24} /></span>
                <h3 className="mt-5 text-2xl font-semibold">{m.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{m.desc}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold-600">Led by {m.leader}</p>
                <button onClick={() => toast(`Thanks! ${m.leader} will reach out.`)} className="btn-ghost mt-5">I&apos;m interested</button>
              </div>
            </Reveal>); })}
        </div>
      </section>
      <section className="bg-brand-500/5 py-20">
        <div className="container-x">
          <Reveal className="mb-10 text-center"><span className="eyebrow">Small groups</span><h2 className="mt-4 text-4xl font-semibold">Do life together</h2></Reveal>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {groups.map((g) => (<Reveal key={g.id}><div className="card-hover p-5"><h3 className="text-lg font-semibold">{g.name}</h3><p className="text-sm text-muted">{g.day}</p><p className="mt-2 text-xs text-gold-600">{g.members} members · Leader: {g.leader}</p></div></Reveal>))}
          </div>
        </div>
      </section>
    </>
  );
}
