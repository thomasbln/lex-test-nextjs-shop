import { NextRequest, NextResponse } from "next/server";
import { ServerClient } from "postmark";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

const postmark = new ServerClient(process.env.POSTMARK_SERVER_TOKEN!);

// Contact form: persist the message and notify the shop owner via Postmark.
export async function POST(req: NextRequest) {
  const { email, message } = await req.json();

  await db.insert(contactMessages).values({ email, message });

  await postmark.sendEmail({
    From: "shop@example.de",
    To: "support@example.de",
    ReplyTo: email,
    Subject: "Neue Kontaktanfrage",
    TextBody: message,
  });

  return NextResponse.json({ ok: true });
}
