export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    return Response.json(
      { ok: false, error: "Supabase is not configured" },
      { status: 503 },
    );
  }

  const response = await fetch(`${url}/auth/v1/health`, {
    headers: { apikey: publishableKey },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    return Response.json(
      { ok: false, error: "Supabase API unavailable" },
      { status: 503 },
    );
  }

  return Response.json({ ok: true, service: "supabase" });
}
