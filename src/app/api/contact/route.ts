import { NextResponse } from "next/server";

/**
 * Contact form proxy → Web3Forms.
 *
 * Web3Forms is chosen because it is free (just an email to get a key), needs no
 * backend database, and works perfectly with Next.js Route Handlers on the
 * Vercel Hobby tier. The ACCESS KEY stays server-side here (never shipped to the
 * browser), and a honeypot field filters bots.
 *
 * Configure WEB3FORMS_ACCESS_KEY in your Vercel environment variables (and in
 * .env.local for dev) — see .env.example.
 */

export const runtime = "nodejs";
// never cache a POST
// export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let payload: {
    name?: string;
    email?: string;
    message?: string;
    honeypot?: string;
  };
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "invalid-json" },
      { status: 400 },
    );
  }

  const { name, email, message, honeypot } = payload;

  // honeypot filled → a bot; pretend success so it looks normal to the bot
  if (honeypot) {
    return NextResponse.json({ success: true });
  }

  if (!name || !email || !message) {
    return NextResponse.json(
      { success: false, error: "missing-fields" },
      { status: 400 },
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey || accessKey === "your-free-web3forms-access-key") {
    return NextResponse.json(
      {
        success: false,
        error: "not-configured",
        message: "Set WEB3FORMS_ACCESS_KEY in your environment.",
      },
      { status: 500 },
    );
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        message,
        subject: `New website message from ${name}`,
        from_name: "Amir Fardi — Website",
        replyto: email,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json(
      { success: false, error: data.message || "web3forms-error" },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "upstream-failure" },
      { status: 502 },
    );
  }
}
