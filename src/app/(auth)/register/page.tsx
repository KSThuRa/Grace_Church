"use client";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthShell from "@/components/AuthShell";
import { Field } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", pw: "" });
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.pw.length < 6) return setErr("Password must be at least 6 characters.");
    const r = register(f.name.trim(), f.email.trim(), f.pw);
    if (r) return setErr(r);
    router.push("/member");
  };
  return (
    <AuthShell title="Join our family" subtitle="Create a free member account in less than a minute.">
      <form onSubmit={submit} className="space-y-5">
        <Field label="Full name"><input required className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
        <Field label="Email"><input required type="email" className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
        <Field label="Password"><input required type="password" className="input" value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} placeholder="At least 6 characters" /></Field>
        {err && <p className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm text-red-600">{err}</p>}
        <button className="btn-primary w-full py-3"><UserPlus size={16} /> Create account</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already a member? <Link href="/login" className="font-semibold text-brand-600 hover:underline">Sign in</Link></p>
    </AuthShell>
  );
}
