"use client";
import { Eye, EyeOff, LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthShell from "@/components/AuthShell";
import { Field } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = login(email.trim(), pw);
    if (!u) return setErr("Invalid email or password.");
    const next = new URLSearchParams(window.location.search).get("next");
    router.push(next && next.startsWith(`/${u.role}`) ? next : u.role === "admin" ? "/admin" : "/member");
  };
  const demo = (e: string, p: string) => { setEmail(e); setPw(p); setErr(""); };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your Grace member account.">
      <form onSubmit={submit} className="space-y-5">
        <Field label="Email"><input required type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" /></Field>
        <Field label="Password">
          <div className="relative"><input required type={show ? "text" : "password"} className="input pr-11" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" />
            <button type="button" onClick={() => setShow(!show)} aria-label="Toggle password" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
        </Field>
        {err && <p className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm text-red-600">{err}</p>}
        <button className="btn-primary w-full py-3"><LogIn size={16} /> Sign in</button>
      </form>
      <div className="mt-6 rounded-2xl border border-dashed border-gold-500/40 bg-gold-400/5 p-4 text-sm">
        <p className="font-semibold text-gold-600">Demo accounts</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button onClick={() => demo("member@grace.church", "member123")} className="btn-ghost !px-3 !py-1.5 text-xs">Fill member</button>
          <button onClick={() => demo("admin@grace.church", "admin123")} className="btn-ghost !px-3 !py-1.5 text-xs">Fill admin</button>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-muted">New here? <Link href="/register" className="font-semibold text-brand-600 hover:underline">Create an account</Link></p>
    </AuthShell>
  );
}
