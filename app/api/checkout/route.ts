import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/db";
import { orders, users } from "@/db/schema";
import { eq } from "drizzle-orm";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// Create a Stripe PaymentIntent for an order and persist it locally.
export async function POST(req: NextRequest) {
  const { email, amountCents } = await req.json();

  const intent = await stripe.paymentIntents.create({
    amount: amountCents,
    currency: "eur",
    receipt_email: email,
    automatic_payment_methods: { enabled: true },
  });

  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (user) {
    await db.insert(orders).values({
      userId: user.id,
      stripePaymentIntent: intent.id,
      amountCents,
    });
  }

  return NextResponse.json({ clientSecret: intent.client_secret });
}
