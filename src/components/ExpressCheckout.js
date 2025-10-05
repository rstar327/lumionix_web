"use client";

import { useState, useEffect } from "react";
import { useStripe, useElements, PaymentRequestButtonElement } from "@stripe/react-stripe-js";
import { toast } from "react-hot-toast";
import Image from "next/image";

// Debug component to show payment method status
const PaymentMethodDebug = ({ stripe, paymentRequest }) => {
  const [debugInfo, setDebugInfo] = useState({
    stripeLoaded: false,
    paymentRequestCreated: false,
    linkAvailable: false,
    applePayAvailable: false,
    googlePayAvailable: false,
    environment: 'unknown',
    hasStripeKey: false,
    browser: 'unknown',
    isHttps: false,
    domainVerified: false,
    applePaySupported: false,
    googlePaySupported: false,
    googlePayRequirements: {
      https: false,
      chromeOrSafari: false,
      domainVerified: false,
      userAgentSupported: false,
    }
  });

  useEffect(() => {
    if (stripe) {
      setDebugInfo(prev => ({ ...prev, stripeLoaded: true }));
      
      // Check environment
      const hasKey = !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
      const isTest = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith('pk_test');
      const isLive = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith('pk_live');
      
      // Check browser and HTTPS
      const isHttps = typeof window !== 'undefined' && (window.location.protocol === 'https:' || window.location.hostname === 'localhost');
      const userAgent = typeof window !== 'undefined' ? window.navigator.userAgent : '';
      const isChrome = userAgent.includes('Chrome') && !userAgent.includes('Edg');
      const isSafari = userAgent.includes('Safari') && !userAgent.includes('Chrome');
      const isEdge = userAgent.includes('Edg');
      
      let browser = 'unknown';
      if (isChrome) browser = 'Chrome';
      else if (isSafari) browser = 'Safari';
      else if (isEdge) browser = 'Edge';
      
      // For ngrok URLs, we should consider them as HTTPS
      const isNgrok = typeof window !== 'undefined' && window.location.hostname.includes('ngrok');
      
      // Check domain verification status
      const domainVerified = !isNgrok && (isHttps || window.location.hostname === 'localhost');
      
      // Apple Pay specific checks
      const applePaySupported = isSafari && (isHttps || isNgrok) && domainVerified;
      
      // Google Pay specific checks according to Stripe docs
      const googlePayRequirements = {
        https: isHttps || isNgrok,
        chromeOrSafari: isChrome || isSafari,
        domainVerified: domainVerified,
        userAgentSupported: isChrome || isSafari,
      };
      
      const googlePaySupported = googlePayRequirements.https && 
                                googlePayRequirements.chromeOrSafari && 
                                googlePayRequirements.userAgentSupported;
      
      setDebugInfo(prev => ({
        ...prev,
        hasStripeKey: hasKey,
        environment: isTest ? 'test' : isLive ? 'live' : 'unknown',
        browser,
        isHttps: isHttps || isNgrok,
        paymentRequestCreated: !!paymentRequest,
        domainVerified,
        applePaySupported,
        googlePaySupported,
        googlePayRequirements,
      }));

      // Check payment methods using PaymentRequest API
      if (paymentRequest) {
        paymentRequest.canMakePayment().then((result) => {
          setDebugInfo(prev => ({
            ...prev,
            linkAvailable: result?.link || false,
            applePayAvailable: result?.applePay || false,
            googlePayAvailable: result?.googlePay || false,
          }));
        }).catch((error) => {
          console.log("❌ PaymentRequest canMakePayment failed:", error.message);
        });
      }
    }
  }, [stripe, paymentRequest]);

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="mb-4 p-4 bg-gray-800 rounded-lg text-xs">
      <h4 className="font-semibold mb-2">🔍 Payment Method Debug Info:</h4>
      <div className="space-y-1">
        <div>Stripe Loaded: {debugInfo.stripeLoaded ? '✅' : '❌'}</div>
        <div>Stripe Key: {debugInfo.hasStripeKey ? '✅' : '❌'}</div>
        <div>Environment: {debugInfo.environment}</div>
        <div>Browser: {debugInfo.browser}</div>
        <div>HTTPS: {debugInfo.isHttps ? '✅' : '❌'}</div>
        <div>Domain Verified: {debugInfo.domainVerified ? '✅' : '❌'}</div>
        <div>PaymentRequest Created: {debugInfo.paymentRequestCreated ? '✅' : '❌'}</div>
        
        <div className="border-t border-gray-600 pt-1 mt-1">
          <div className="font-semibold text-yellow-400">Link Pay:</div>
          <div className="ml-2">Available: {debugInfo.linkAvailable ? '✅' : '❌'}</div>
        </div>
        
        <div className="border-t border-gray-600 pt-1">
          <div className="font-semibold text-blue-400">Apple Pay:</div>
          <div className="ml-2">Supported: {debugInfo.applePaySupported ? '✅' : '❌'}</div>
          <div className="ml-2">Available: {debugInfo.applePayAvailable ? '✅' : '❌'}</div>
          {!debugInfo.applePayAvailable && debugInfo.applePaySupported && (
            <div className="ml-2 text-yellow-400 text-xs">⚠️ Needs domain verification</div>
          )}
        </div>
        
        <div className="border-t border-gray-600 pt-1">
          <div className="font-semibold text-green-400">Google Pay:</div>
          <div className="ml-2">Supported: {debugInfo.googlePaySupported ? '✅' : '❌'}</div>
          <div className="ml-2">Available: {debugInfo.googlePayAvailable ? '✅' : '❌'}</div>
          <div className="ml-2 text-xs">
            <div>HTTPS: {debugInfo.googlePayRequirements.https ? '✅' : '❌'}</div>
            <div>Chrome/Safari: {debugInfo.googlePayRequirements.chromeOrSafari ? '✅' : '❌'}</div>
            <div>Domain Verified: {debugInfo.googlePayRequirements.domainVerified ? '✅' : '❌'}</div>
            <div>User Agent: {debugInfo.googlePayRequirements.userAgentSupported ? '✅' : '❌'}</div>
          </div>
          {!debugInfo.googlePayAvailable && debugInfo.googlePaySupported && (
            <div className="ml-2 text-yellow-400 text-xs">⚠️ Needs domain verification</div>
          )}
        </div>
      </div>
    </div>
  );
};

const ExpressCheckout = ({ 
  cart, 
  shippingCost, 
  onSuccess, 
  onError,
  onShippingAddressChange,
  className = "" 
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentRequest, setPaymentRequest] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);

  // Calculate total amount
  const getTotalAmount = () => {
    if (!cart) return 0;
    const subtotal = cart.total || 0;
    const discount = cart.discount_total || 0;
    return Math.max(0, subtotal - discount + shippingCost);
  };

  // Initialize PaymentRequest with Google Pay specific configuration
  useEffect(() => {
    if (stripe) {
      console.log("🔍 Initializing PaymentRequest with Google Pay support...");
      
      const pr = stripe.paymentRequest({
        country: "US",
        currency: "usd",
        total: {
          label: "LUMIONIX Order",
          amount: Math.round(getTotalAmount() * 100),
        },
        requestPayerName: true,
        requestPayerEmail: true,
        requestPayerPhone: true,
        requestShipping: true,
        shippingOptions: [
          {
            id: "standard",
            label: "Standard Shipping",
            detail: "5-7 business days",
            amount: Math.round(shippingCost * 100),
          },
        ],
        // Google Pay specific configuration
        disableWallets: [], // Don't disable any wallets
      });

      // Check if payment methods are available
      pr.canMakePayment().then((result) => {
        console.log("🔍 PaymentRequest canMakePayment result:", result);
        
        if (result) {
          console.log("✅ Payment methods available:", {
            link: result.link,
            applePay: result.applePay,
            googlePay: result.googlePay,
          });
          
          // Set up event listeners
          pr.on('paymentmethod', async (event) => {
            console.log("💳 Payment method received:", event);
            await handlePaymentMethod(event);
          });

          pr.on('cancel', () => {
            console.log("❌ Payment cancelled by user");
            setIsProcessing(false);
          });

          pr.on('shippingaddresschange', (event) => {
            console.log("📍 Shipping address changed:", event);
            if (onShippingAddressChange && event.shippingAddress) {
              onShippingAddressChange({
                country: event.shippingAddress.country,
                firstName: event.shippingAddress.recipient?.split(' ')[0] || '',
                lastName: event.shippingAddress.recipient?.split(' ').slice(1).join(' ') || '',
                address: event.shippingAddress.addressLine[0] || '',
                city: event.shippingAddress.city || '',
                state: event.shippingAddress.region || '',
                postalCode: event.shippingAddress.postalCode || '',
                phone: event.payerPhone || '',
              });
            }
            event.updateWith({ status: 'success' });
          });

          setPaymentRequest(pr);
        } else {
          console.log("❌ No payment methods available");
        }
      }).catch((error) => {
        console.error("❌ PaymentRequest canMakePayment failed:", error);
      });
    }
  }, [stripe, cart, shippingCost, onShippingAddressChange]);

  // Handle payment method with Google Pay specific handling
  const handlePaymentMethod = async (event) => {
    try {
      setIsProcessing(true);
      console.log("💳 Processing payment method...", {
        type: event.paymentMethod.type,
        card: event.paymentMethod.card?.wallet,
      });

      const totalAmount = getTotalAmount();
      console.log("🔄 Creating PaymentIntent...");
      
      // Check if we have the required environment variables
      if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
        throw new Error("Stripe is not properly configured. Please contact support.");
      }
      
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(totalAmount * 100),
          currency: "usd",
          cart,
          shippingCost,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Unknown error" }));
        console.error("❌ PaymentIntent creation failed:", errorData);
        throw new Error(errorData.error || `Failed to create payment intent: ${response.status} ${response.statusText}`);
      }

      const responseData = await response.json();
      const { clientSecret: secret } = responseData;
      setClientSecret(secret);
      console.log("✅ PaymentIntent created successfully");

      // Confirm the payment with Google Pay specific handling
      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        clientSecret: secret,
        confirmParams: {
          payment_method: event.paymentMethod.id,
          shipping: event.shippingAddress ? {
            name: event.shippingAddress.recipient,
            phone: event.payerPhone,
            address: {
              line1: event.shippingAddress.addressLine[0],
              city: event.shippingAddress.city,
              state: event.shippingAddress.region,
              postal_code: event.shippingAddress.postalCode,
              country: event.shippingAddress.country,
            },
          } : undefined,
        },
      });

      if (confirmError) {
        throw confirmError;
      }

      // Payment successful
      if (paymentIntent.status === "succeeded") {
        console.log("✅ Payment successful:", {
          id: paymentIntent.id,
          amount: paymentIntent.amount,
          payment_method: paymentIntent.payment_method,
        });
        toast.success("Payment successful!");
        onSuccess?.(paymentIntent);
      } else {
        throw new Error("Payment failed");
      }

    } catch (error) {
      console.error("❌ Payment error:", error);
      
      // Google Pay specific error handling
      if (error.code === 'payment_intent_authentication_failure') {
        toast.error("Payment authentication failed. Please try again.");
      } else if (error.code === 'payment_intent_payment_failed') {
        toast.error("Payment failed. Please check your payment method and try again.");
      } else {
      toast.error(error.message || "Payment failed. Please try again.");
      }
      
      onError?.(error);
    } finally {
      setIsProcessing(false);
    }
  };

  // If no payment methods are available, show helpful message
  if (!paymentRequest) {
    return (
      <div className={`space-y-4 ${className}`}>
        <PaymentMethodDebug stripe={stripe} paymentRequest={paymentRequest} />
        <div className="text-center text-gray-400 text-sm">
          <p>No express checkout methods available on this device.</p>
          <p className="text-xs mt-1">
            For Google Pay: Use Chrome/Safari with HTTPS and domain verification.
          </p>
        </div>
      </div>
    );
  }

  const options = {
    paymentRequest,
    style: {
      paymentRequestButton: {
        type: "default",
        theme: "dark",
        height: "48px",
      },
    },
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Debug component for development */}
      <PaymentMethodDebug stripe={stripe} paymentRequest={paymentRequest} />
      
      <div className="text-center">
        <h6 className="text-sm font-medium mb-0">Express checkout</h6>
      </div>
      
      {/* Payment Request Button */}
      <div className="relative w-full">
        <PaymentRequestButtonElement options={options} />
        
        {isProcessing && (
          <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
            <div className="flex items-center space-x-2 text-white">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span className="text-sm">Processing...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpressCheckout; 