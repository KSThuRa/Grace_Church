"use client";
import { BookOpen, Heart, Users, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Avatar, Reveal } from "@/components/ui";
import { team } from "@/lib/data";

const beliefs = [
  { icon: BookOpen, t: "The Bible", d: "We believe the Scriptures are God's inspired, trustworthy Word and our guide for life." },
  { icon: Heart, t: "Salvation by grace", d: "We are saved by grace through faith in Jesus Christ — His death and resurrection." },
  { icon: Sparkles, t: "The Holy Spirit", d: "The Spirit transforms, empowers and equips every believer to live on mission." },
  { icon: Users, t: "The Church", d: "God's family, called to worship, grow together and serve the world in love." },
];
const timeline = [["1994", "Grace begins with 12 people in a living room."], ["2003", "Our first sanctuary is dedicated."], ["2014", "Launched community food pantry & youth center."], ["2022", "Online campus and global missions partnerships begin."], ["Today", "A family of 1,200+ following Jesus together."]];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A family of faith, hope and love" subtitle="Rooted in Scripture and sent into the city — here is the heart behind Grace Community Church." />
      <section className="container-x grid gap-6 py-24 md:grid-cols-2">
        <Reveal><div className="card h-full p-8"><h2 className="text-3xl font-semibold">Our mission</h2><p className="mt-4 leading-relaxed text-muted">To love God with all we are, love people as Jesus does, and make disciples who make disciples in our city and beyond.</p></div></Reveal>
        <Reveal delay={0.1}><div className="card h-full bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white"><h2 className="text-3xl font-semibold">Our vision</h2><p className="mt-4 leading-relaxed text-white/75">A city transformed by the gospel — where every person experiences the grace, truth and community of Jesus Christ.</p></div></Reveal>
      </section>

      <section className="bg-brand-500/5 py-24">
        <div className="container-x">
          <Reveal className="mb-12 text-center"><span className="eyebrow">What we believe</span><h2 className="mt-4 text-4xl font-semibold">Our core beliefs</h2></Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {beliefs.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.08}>
                <div className="card-hover h-full p-6"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-600"><b.icon size={22} /></span><h3 className="mt-4 text-xl font-semibold">{b.t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{b.d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <Reveal className="mb-12 text-center"><span className="eyebrow">Our journey</span><h2 className="mt-4 text-4xl font-semibold">Thirty years of grace</h2></Reveal>
        <div className="relative mx-auto max-w-2xl border-l-2 border-gold-400/40 pl-8">
          {timeline.map(([y, t], i) => (
            <Reveal key={y} delay={i * 0.06} className="relative mb-8">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-surface bg-gold-500" />
              <p className="font-display text-2xl font-semibold text-brand-600">{y}</p><p className="text-muted">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-12">
        <Reveal className="mb-12 text-center"><span className="eyebrow">Leadership</span><h2 className="mt-4 text-4xl font-semibold">Meet our pastors & staff</h2></Reveal>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {team.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}><div className="card-hover p-6 text-center"><div className="mx-auto w-fit"><Avatar name={p.name} size={84} /></div><h3 className="mt-4 text-lg font-semibold">{p.name}</h3><p className="text-sm text-gold-600">{p.title}</p></div></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
