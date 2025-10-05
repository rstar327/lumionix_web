import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { paymentIntentId } = body;

    if (!paymentIntentId) {
      return NextResponse.json(
        { error: "Payment intent ID is required" },
        { status: 400 }
      );
    }

    // Retrieve the payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId, {
      expand: ['payment_method'],
    });

    if (!paymentIntent) {
      return NextResponse.json(
        { error: "Payment intent not found" },
        { status: 404 }
      );
    }

    // Extract payment method details
    const paymentMethodDetails = {
      card: paymentIntent.payment_method?.card ? {
        brand: paymentIntent.payment_method.card.brand,
        last4: paymentIntent.payment_method.card.last4,
        exp_month: paymentIntent.payment_method.card.exp_month,
        exp_year: paymentIntent.payment_method.card.exp_year,
      } : null,
      billing_details: paymentIntent.payment_method?.billing_details || null,
    };

    console.log("✅ Payment details retrieved:", {
      paymentIntentId,
      status: paymentIntent.status,
      amount: paymentIntent.amount,
      cardBrand: paymentMethodDetails.card?.brand,
      cardLast4: paymentMethodDetails.card?.last4,
    });

    return NextResponse.json({
      payment_method_details: paymentMethodDetails,
      status: paymentIntent.status,
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
    });

  } catch (error) {
    console.error("❌ Payment details retrieval error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve payment details" },
      { status: 500 }
    );
  }
} 