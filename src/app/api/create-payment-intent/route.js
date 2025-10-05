import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
    stripeKeyPrefix: process.env.STRIPE_SECRET_KEY?.substring(0, 7) || "none",
    environment: process.env.NODE_ENV
  });
}

export async function POST(req) {
  try {
    // Check if request has a body
    if (!req.body) {
      console.error("❌ No request body provided");
      return NextResponse.json(
        { error: "Request body is required" },
        { status: 400 }
      );
    }

    // Validate Stripe key first - with better error message
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error("❌ STRIPE_SECRET_KEY is not configured");
      return NextResponse.json(
        { 
          error: "Payment service is not configured. Please contact support.",
          details: "Missing STRIPE_SECRET_KEY environment variable"
        },
        { status: 500 }
      );
    }

    // Check if Stripe key is valid format
    if (!process.env.STRIPE_SECRET_KEY.startsWith('sk_test_') && 
        !process.env.STRIPE_SECRET_KEY.startsWith('sk_live_')) {
      console.error("❌ Invalid STRIPE_SECRET_KEY format:", process.env.STRIPE_SECRET_KEY?.substring(0, 10) + "...");
      return NextResponse.json(
        { 
          error: "Invalid payment service configuration. Please contact support.",
          details: "Invalid STRIPE_SECRET_KEY format"
        },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { amount, currency = "usd", cart, shippingCost = 0 } = body;

    console.log("📦 PaymentIntent request:", {
      amount,
      currency,
      cartItems: cart?.items?.length || 0,
      shippingCost,
      hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
      stripeKeyPrefix: process.env.STRIPE_SECRET_KEY?.substring(0, 7),
      environment: process.env.NODE_ENV
    });

    // Validate required fields
    if (!amount || amount <= 0) {
      console.error("❌ Invalid amount:", amount);
      return NextResponse.json(
        { error: "Valid amount is required" },
        { status: 400 }
      );
    }

    if (!cart || !cart.items || cart.items.length === 0) {
      console.error("❌ Empty cart provided");
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Calculate total amount including shipping
    const totalAmount = Math.round(amount + (shippingCost * 100));

    console.log("💰 Creating PaymentIntent for amount:", totalAmount);

    // Create PaymentIntent with automatic payment methods
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        cart_id: cart.id || "unknown",
        user_id: cart.user_id || "guest",
        items_count: cart.items.length,
        shipping_cost: shippingCost,
        discount_code: cart.discount_code || "none",
        discount_total: cart.discount_total || 0,
      },
    });

    console.log("✅ PaymentIntent created:", {
      id: paymentIntent.id,
      amount: totalAmount,
      currency,
      status: paymentIntent.status,
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });

  } catch (error) {
    console.error("❌ PaymentIntent creation error:", error);
    
    // Handle specific Stripe errors
    if (error.type === 'StripeCardError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    } else if (error.type === 'StripeInvalidRequestError') {
      return NextResponse.json(
        { error: "Invalid payment request" },
        { status: 400 }
      );
    } else if (error.type === 'StripeAPIError') {
      return NextResponse.json(
        { error: "Payment service error" },
        { status: 500 }
      );
    } else if (error.type === 'StripeAuthenticationError') {
      console.error("❌ Stripe authentication error - check API key");
      return NextResponse.json(
        { 
          error: "Payment service authentication failed. Please contact support.",
          details: "Invalid or expired Stripe API key"
        },
        { status: 500 }
      );
    }
    
    // Generic error handling
    console.error("❌ Unexpected error:", error.message);
    return NextResponse.json(
      { 
        error: "Failed to create payment intent. Please try again.",
        details: error.message
      },
      { status: 500 }
    );
  }
}