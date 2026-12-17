import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Second Brain</h1>
      <div className="flex gap-4">
        <Link href="/auth/login">Se connecter</Link>
        <Link href="/auth/sign-up">Créer un compte</Link>
      </div>
    </main>
  );
}
