import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "../app/auth/confirm/route";

// ─────────────────────────────────────────────────────────────
// 1. Mocks hoistés : tout ce que les factories vi.mock référencent
//    doit vivre ici (vi.mock est remonté avant les déclarations).
// ─────────────────────────────────────────────────────────────
const { RedirectSentinelle, verifyOtp, createClient, redirect } = vi.hoisted(
  () => {
    class RedirectSentinelle extends Error {
      url: string;
      constructor(url: string) {
        super("NEXT_REDIRECT");
        this.url = url;
      }
    }

    const verifyOtp = vi.fn();
    // L'objet rendu par createClient pointe vers LE verifyOtp qu'on inspecte
    const createClient = vi.fn(async () => ({ auth: { verifyOtp } }));
    // redirect jette, comme le vrai : sinon la route continue après l'appel
    const redirect = vi.fn((url: string) => {
      throw new RedirectSentinelle(url);
    });

    return { RedirectSentinelle, verifyOtp, createClient, redirect };
  },
);

// ─────────────────────────────────────────────────────────────
// 2. Substitutions des modules externes
// ─────────────────────────────────────────────────────────────
vi.mock("next/navigation", () => ({ redirect }));

vi.mock("@/lib/supabase/server", () => ({ createClient }));

// ─────────────────────────────────────────────────────────────
// 3. Helper : appelle GET et renvoie la cible du redirect
// ─────────────────────────────────────────────────────────────
async function getRedirectUrl(query: string): Promise<string> {
  const request = new NextRequest(`https://localhost/auth/confirm${query}`);
  try {
    await GET(request);
    throw new Error("GET n'a pas redirigé");
  } catch (e) {
    if (e instanceof RedirectSentinelle) return e.url;
    throw e;
  }
}

beforeEach(() => {
  vi.clearAllMocks();
  verifyOtp.mockResolvedValue({ error: null });
});

describe("GET /auth/confirm", () => {
  // ── Le harnais ────────────────────────────────────────────
  it("la sentinelle se propage", () => {
    expect(() => {
      throw new RedirectSentinelle("/x");
    }).toThrow(RedirectSentinelle);
  });

  // ── Paramètres manquants ──────────────────────────────────
  it("redirige vers /auth/error si token_hash et type sont absents", async () => {
    const url = await getRedirectUrl("?next=/habits");
    expect(url).toBe("/auth/error?error=No token hash or type");
    expect(createClient).not.toHaveBeenCalled();
  });

  it("redirige vers /auth/error si seul token_hash est présent", async () => {
    const url = await getRedirectUrl("?token_hash=abc");
    expect(url).toBe("/auth/error?error=No token hash or type");
  });

  it("redirige vers /auth/error si seul type est présent", async () => {
    const url = await getRedirectUrl("?type=signup");
    expect(url).toBe("/auth/error?error=No token hash or type");
  });

  it("n'appelle pas verifyOtp quand les params manquent", async () => {
    await getRedirectUrl("?next=/habits");
    expect(verifyOtp).not.toHaveBeenCalled();
  });

  // ── Échec de vérification côté Supabase ───────────────────
  it("redirige vers la page d'erreur avec le message Supabase", async () => {
    verifyOtp.mockResolvedValueOnce({ error: { message: "expired" } });
    const url = await getRedirectUrl("?token_hash=abc&type=signup");
    expect(url).toBe("/auth/error?error=expired");
  });

  it("transmet le message d'erreur tel quel", async () => {
    verifyOtp.mockResolvedValueOnce({
      error: { message: "invalid flow state" },
    });
    const url = await getRedirectUrl("?token_hash=abc&type=signup");
    expect(url).toBe("/auth/error?error=invalid flow state");
  });

  it("appelle verifyOtp avec les bons arguments", async () => {
    await getRedirectUrl("?token_hash=abc&type=signup");
    expect(createClient).toHaveBeenCalledTimes(1);
    expect(verifyOtp).toHaveBeenCalledWith({
      type: "signup",
      token_hash: "abc",
    });
  });

  // ── Succès : redirection vers next ────────────────────────
  it("redirige vers next si le chemin est interne", async () => {
    const url = await getRedirectUrl(
      "?token_hash=abc&type=signup&next=/habits",
    );
    expect(url).toBe("/habits");
  });

  it("redirige vers / si next est absent", async () => {
    const url = await getRedirectUrl("?token_hash=abc&type=signup");
    expect(url).toBe("/");
  });

  it("tolère un next avec query string et fragment", async () => {
    const url = await getRedirectUrl(
      "?token_hash=abc&type=signup&next=" +
        encodeURIComponent("/habits?sort=name#top"),
    );
    expect(url).toBe("/habits?sort=name#top");
  });

  // ── Table de sécurisation de next ─────────────────────────
  // param === null  -> paramètre absent de l'URL
  // param === ""    -> paramètre présent mais vide (?next=)
  const nextTable: Array<{
    label: string;
    param: string | null;
    expected: string;
  }> = [
    { label: "chemin interne", param: "/habits", expected: "/habits" },
    { label: "protocole-relatif //", param: "//autre-site.com", expected: "/" },
    {
      label: "URL absolue https",
      param: "https://autre-site.com",
      expected: "/",
    },
    { label: "backslash", param: "/\\autre-site.com", expected: "/" },
    { label: "chaîne vide", param: "", expected: "/" },
    { label: "absent", param: null, expected: "/" },
  ];

  it.each(nextTable)("next=$label → $expected", async ({ param, expected }) => {
    const base = "?token_hash=abc&type=signup";
    const query =
      param === null ? base : `${base}&next=${encodeURIComponent(param)}`;
    const url = await getRedirectUrl(query);
    expect(url).toBe(expected);
  });
});
