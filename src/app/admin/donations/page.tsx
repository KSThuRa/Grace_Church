"use client";
import { Download } from "lucide-react";
import { Badge, PageHeading, Reveal, StatCard, useToast } from "@/components/ui";
import { donations, fmtDate, money } from "@/lib/data";
import { DollarSign, Repeat, TrendingUp } from "lucide-react";

export default function AdminDonations() {
  const toast = useToast();
  const total = donations.reduce((s, d) => s + d.amount, 0);
  const byFund = Object.entries(donations.reduce<Record<string, number>>((a, d) => ({ ...a, [d.fund]: (a[d.fund] ?? 0) + d.amount }), {}));
  const exportCsv = () => {
    const csv = ["Donor,Amount,Fund,Date,Method", ...donations.map((d) => `${d.donor},${d.amount},${d.fund},${d.date},${d.method}`)].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "donations.csv"; a.click(); toast("CSV exported");
  };
  return (
    <>
      <PageHeading title="Donations" subtitle="Track giving across all funds." action={<button className="btn-ghost" onClick={exportCsv}><Download size={16} /> Export CSV</button>} />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total received" value={money(total)} icon={<DollarSign size={20} />} />
        <StatCard label="Average gift" value={money(Math.round(total / donations.length))} icon={<TrendingUp size={20} />} delay={0.05} />
        <StatCard label="Gifts" value={donations.length} icon={<Repeat size={20} />} delay={0.1} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Reveal><div className="card overflow-x-auto"><table className="w-full min-w-[520px] text-sm">
          <thead className="bg-brand-500/5 text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-4">Donor</th><th className="p-4">Fund</th><th className="p-4">Date</th><th className="p-4">Method</th><th className="p-4 text-right">Amount</th></tr></thead>
          <tbody>{donations.map((d) => (<tr key={d.id} className="border-t border-line hover:bg-brand-500/5"><td className="p-4 font-semibold">{d.donor}</td><td className="p-4"><Badge tone="gold">{d.fund}</Badge></td><td className="p-4 text-muted">{fmtDate(d.date)}</td><td className="p-4 text-muted">{d.method}</td><td className="p-4 text-right font-semibold">{money(d.amount)}</td></tr>))}</tbody></table></div></Reveal>
        <Reveal delay={0.1}><div className="card p-6"><h2 className="text-xl font-semibold">By fund</h2>
          <div className="mt-5 space-y-4">{byFund.map(([f, v]) => (<div key={f}><div className="mb-1 flex justify-between text-sm"><span>{f}</span><span className="font-semibold">{money(v)}</span></div><div className="h-2 overflow-hidden rounded-full bg-brand-500/10"><div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-gold-500" style={{ width: `${(v / total) * 100}%` }} /></div></div>))}</div></div></Reveal>
      </div>
    </>
  );
}
