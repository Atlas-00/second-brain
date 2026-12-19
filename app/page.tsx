import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex m-2 flex-col gap-4">
      <header className="flex border rounded-xl p-2 justify-between items-center">
        <h1 className="text-2xl font-semibold">Second Brain</h1>
        <nav className="flex gap-6 ">
          <Button>
            <Link href="/auth/login">Se connecter</Link>
          </Button>
          <Button>
            <Link href="/auth/sign-up">Créer un compte</Link>
          </Button>
        </nav>
      </header>
    </main>
  );
}
