import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "@/components/logout-button";

async function UserInfo() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/auth/login");

  return (
    <>
      <p>{data.user.email}</p>
      <LogoutButton />
    </>
  );
}

export default function ProtectedPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">Bienvenue</h1>
      <Suspense fallback={<p>Chargement...</p>}>
        <UserInfo />
      </Suspense>
    </main>
  );
}
