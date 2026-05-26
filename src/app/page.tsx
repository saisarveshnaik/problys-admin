import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="rounded-3xl border border-border/70 bg-card/95 p-10 text-center shadow-elevated backdrop-blur">
        <h1 className="text-3xl font-semibold tracking-tight">Problys Frontend</h1>
        <p className="mt-3 text-sm text-muted-foreground">Open the operational admin panel.</p>
        <Link
          href="/admin"
          className="mt-7 inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground shadow-card transition-all duration-200 hover:brightness-110 hover:shadow-elevated"
        >
          Go to Admin
        </Link>
      </div>
    </main>
  );
}
