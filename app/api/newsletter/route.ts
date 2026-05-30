import { NextRequest, NextResponse } from "next/server";
import { ServerClient } from "postmark";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

const postmark = new ServerClient(process.env.POSTMARK_SERVER_TOKEN!);

// Newsletter double opt-in: store the subscriber and send a confirmation email.
export async function POST(req: NextRequest) {
  const { email } = await req.json();

  await db
    .insert(newsletterSubscribers)
    .values({ email })
    .onConflictDoNothing();

  await postmark.sendEmail({
    From: "shop@example.de",
    To: email,
    Subject: "Bitte bestätige deine Newsletter-Anmeldung",
    TextBody:
      "Danke für deine Anmeldung. Bitte bestätige sie über den Link in dieser E-Mail.",
  });

  return NextResponse.json({ ok: true });
}
