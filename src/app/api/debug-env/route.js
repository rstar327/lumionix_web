import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    hasStripeSecretKey: !!process.env.STRIPE_SECRET_KEY,
    hasStripePublishableKey: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    stripeSecretKeyPrefix: process.env.STRIPE_SECRET_KEY?.substring(0, 7) || "none",
    stripePublishableKeyPrefix: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.substring(0, 7) || "none",
    allEnvVars: Object.keys(process.env).filter(key => 
      key.includes('STRIPE') || 
      key.includes('NEXT_PUBLIC') || 
      key === 'NODE_ENV'
    ).reduce((obj, key) => {
      obj[key] = key.includes('KEY') ? 
        (process.env[key] ? `${process.env[key].substring(0, 7)}...` : 'not set') : 
        process.env[key];
      return obj;
    }, {})
  });
} 