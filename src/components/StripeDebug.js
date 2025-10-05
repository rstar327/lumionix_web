"use client";

import { useEffect, useState } from "react";
import { useStripe } from "@stripe/react-stripe-js";

const StripeDebug = () => {
  const stripe = useStripe();
  const [debugInfo, setDebugInfo] = useState({});

  useEffect(() => {
    const gatherDebugInfo = async () => {
      const info = {
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        isSecure: window.location.protocol === 'https:',
        hostname: window.location.hostname,
        stripeLoaded: !!stripe,
        environment: process.env.NODE_ENV,
        // Add Stripe key information
        hasPublishableKey: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
        publishableKeyPrefix: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.substring(0, 7) || "none",
        isTestMode: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith('pk_test'),
        isLiveMode: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith('pk_live'),
      };

      if (stripe) {
        try {
          // Test basic Stripe functionality
          const testPaymentRequest = stripe.paymentRequest({
            country: 'US',
            currency: 'usd',
            total: {
              label: 'Test',
              amount: 1000,
            },
            requestPayerName: true,
            requestPayerEmail: true,
          });

          const canMakePayment = await testPaymentRequest.canMakePayment();
          info.paymentRequestSupported = !!canMakePayment;
          info.paymentMethods = canMakePayment ? Object.keys(canMakePayment) : [];
          info.canMakePaymentResult = canMakePayment;
        } catch (error) {
          info.paymentRequestError = error.message;
        }
      }

      setDebugInfo(info);
      console.log("🔍 Stripe Debug Info:", info);
    };

    gatherDebugInfo();
  }, [stripe]);

  // Show debug info in development and when there are issues
  if (process.env.NODE_ENV !== 'development' && !debugInfo.hasPublishableKey) {
    return null;
  }

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mb-4">
      <h3 className="text-sm font-semibold text-white mb-2">🔍 Stripe Debug Info</h3>
      <div className="text-xs text-gray-300 space-y-1">
        <div><strong>Stripe Loaded:</strong> {debugInfo.stripeLoaded ? '✅' : '❌'}</div>
        <div><strong>HTTPS:</strong> {debugInfo.isSecure ? '✅' : '❌'}</div>
        <div><strong>Hostname:</strong> {debugInfo.hostname}</div>
        <div><strong>Environment:</strong> {debugInfo.environment}</div>
        <div><strong>Publishable Key:</strong> {debugInfo.hasPublishableKey ? '✅' : '❌'}</div>
        <div><strong>Key Prefix:</strong> {debugInfo.publishableKeyPrefix}</div>
        <div><strong>Test Mode:</strong> {debugInfo.isTestMode ? '✅' : '❌'}</div>
        <div><strong>Live Mode:</strong> {debugInfo.isLiveMode ? '✅' : '❌'}</div>
        <div><strong>Payment Request Supported:</strong> {debugInfo.paymentRequestSupported ? '✅' : '❌'}</div>
        {debugInfo.paymentMethods && (
          <div><strong>Available Methods:</strong> {debugInfo.paymentMethods.join(', ') || 'None'}</div>
        )}
        {debugInfo.paymentRequestError && (
          <div><strong>Error:</strong> {debugInfo.paymentRequestError}</div>
        )}
      </div>
      <details className="mt-2">
        <summary className="text-xs text-gray-400 cursor-pointer">Full Debug Data</summary>
        <pre className="text-xs text-gray-400 mt-1 whitespace-pre-wrap">
          {JSON.stringify(debugInfo, null, 2)}
        </pre>
      </details>
    </div>
  );
};

export default StripeDebug; 