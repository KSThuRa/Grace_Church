import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-gradient font-display text-8xl font-bold">404</p>
      <h1 className="mt-4 text-3xl font-semibold">This page wandered off</h1>
      <p className="mt-2 max-w-md text-muted">&ldquo;What man of you, having a hundred sheep, if he has lost one of them, does not go after it?&rdquo; Let&apos;s get you back home.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}
