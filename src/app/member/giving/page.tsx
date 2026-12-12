"use client";
import { Download, Heart } from "lucide-react";
import { useState } from "react";
import { Badge, Field, PageHeading, useToast } from "@/components/ui";
import { fmtDate, money } from "@/lib/data";

const seed = [
  { id: 1, date: "2026-12-07", fund: "Tithe", amount: 250 }, { id: 2, date: "2026-11-30", fund: "Missions", amount: 100 },
  { id: 3, date: "2026-11-23", fund: "Tithe", amount: 250 }, { id: 4, date: "2026-11-02", fund: "Building", amount: 500 },
];

export default function MyGiving() {
  const toast = useToast();
  const [rows, setRows] = useState(seed);
  const [amount, setAmount] = useState(50);
  const [fund, setFund] = useState("Tithe");
  const total = rows.reduce((s, r) => s + r.amount, 0);
  return (
    <>
      <PageHeading title="My giving" subtitle="Thank you for your generosity." action={<button className="btn-ghost" onClick={() => toast("Statement downloaded (demo)")}><Download size={16} /> Statement</button>} />
      <div className="grid gap-6 lg:grid-cols-[1fr_.7fr]">
        <div className="card overflow-hidden">
          <div className="border-b border-line p-5"><p className="text-sm text-muted">Total given recently</p><p className="font-display text-4xl font-semibold text-gradient">{money(total)}</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[420px] text-sm"><thead className="bg-brand-500/5 text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-4">Date</th><th className="p-4">Fund</th><th className="p-4 text-right">Amount</th></tr></thead>
            <tbody>{rows.map((r) => (<tr key={r.id} className="border-t border-line transition hover:bg-brand-500/5"><td className="p-4">{fmtDate(r.date)}</td><td className="p-4"><Badge tone="gold">{r.fund}</Badge></td><td className="p-4 text-right font-semibold">{money(r.amount)}</td></tr>))}</tbody></table></div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setRows([{ id: Date.now(), date: new Date().toISOString().slice(0, 10), fund, amount }, ...rows]); toast(`Thank you for your ${money(amount)} gift!`); }} className="card space-y-4 p-5">
          <h2 className="text-xl font-semibold">Give now</h2>
          <Field label="Amount ($)"><input type="number" min={1} className="input" value={amount} onChange={(e) => setAmount(Number(e.target.value))} /></Field>
          <Field label="Fund"><select className="input" value={fund} onChange={(e) => setFund(e.target.value)}>{["Tithe", "Offering", "Missions", "Building", "Benevolence"].map((f) => <option key={f}>{f}</option>)}</select></Field>
          <button className="btn-gold w-full"><Heart size={16} /> Give {money(amount || 0)}</button>
        </form>
      </div>
    </>
  );
}
