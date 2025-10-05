"use client";

import { useEffect, useState, useRef } from "react";
import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import PolicyModal from "@/components/PolicyModal";
import ExpressCheckout from "@/components/ExpressCheckout";
import ManualPaymentForm from "@/components/ManualPaymentForm";

import Link from "next/link";
import { toast } from "react-hot-toast";
import "./style.css";
import PageWrapper from "../../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";

const PRODUCT_IMAGES = {
  "KOMET-TR": "/assets/products/komet/cart/Cart_Trigger_1.webp",
  "KOMET-RC": "/assets/products/komet/cart/Cart_Receiver_1.webp",
  Basic: "/assets/products/komet/cart/Cart_Bundle_Basic.webp",
  Essential: "/assets/products/komet/cart/Cart_Bundle_Essential.webp",
  Ultimate: "/assets/products/komet/cart/Cart_Bundle_Ultimate.webp",
};

const getProductImage = (variant_title) => {
  if (PRODUCT_IMAGES[variant_title]) return PRODUCT_IMAGES[variant_title];
  // fallback
  return "/assets/products/komet/cart/Cart_Bundle_Basic.webp";
};

// Initialize Stripe
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

// Debug Stripe loading
if (typeof window !== "undefined") {
  console.log("🔑 Stripe Key Check:", {
    hasKey: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    keyPrefix: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.substring(0, 7),
    isTest:
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith("pk_test"),
    isLive:
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith("pk_live"),
  });
}

const Page = () => {
  const [discountCode, setDiscountCode] = useState("");
  const [shippingCost, setShippingCost] = useState(10);
  const [shippingCostLocal, setShippingCostLocal] = useState(10);
  const [isPageReady, setIsPageReady] = useState(false); // Add loading state
  const [isMobileOrderSummaryExpanded, setIsMobileOrderSummaryExpanded] = useState(false);
  const [shippingAddress, setShippingAddress] = useState(null);
  const {
    cart,
    getCartTotal,
    getOriginalCartTotal,
    isLoading: isCartLoading,
    clearCart,
    applyCouponCode,
    removeCouponCode,
    couponCodeLoading,
  } = useCart();
  const cartItems = cart?.items || [];
  const selectedShippingMethodRef = useRef("standard");
  const standardShippingCostRef = useRef(10);
  const [activePolicy, setActivePolicy] = useState(null);

  // Define shipping zones and their costs
  const shippingZones = {
    standard: {
      US: 10,
      CA: 15,
      AU: 22,
      NZ: 22,
      default: 25
    }
  };

  // Update shipping costs when country changes
  useEffect(() => {
    const getShippingCost = () => {
      const country = shippingAddress?.country || 'US';
      console.log(`[getShippingCost] Country: ${country}`);

      const standardCost = shippingZones.standard[country] || shippingZones.standard.default;

      console.log(`[getShippingCost] Standard: ${standardCost}`);

      standardShippingCostRef.current = standardCost;
      setShippingCost(standardCost);
      setShippingCostLocal(standardCost);

      console.log(`[getShippingCost] Selected Cost: ${standardCost}`);
      console.log(`[getShippingCost] Shipping zones:`, shippingZones.standard);
      return standardCost;
    };

    if (shippingAddress) {
      getShippingCost();
    }
  }, [shippingAddress?.country]);

  const policyContent = {
    refund: {
      title: "Refund Policy",
      content: (
        <div className="space-y-4">
          <p>
            We offer a 30-day money-back guarantee on all products. If
            you&apos;re not satisfied with your purchase, you can return it
            within 30 days of delivery for a full refund.
          </p>
          <p>To initiate a return:</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Contact our customer support team</li>
            <li>Provide your order number and reason for return</li>
            <li>Ship the product back to us in its original condition</li>
            <li>
              Once received, we&apos;ll process your refund within 5-7 business
              days
            </li>
          </ol>
        </div>
      ),
    },
    shipping: {
      title: "Shipping Policy",
      content: (
        <div className="space-y-4">
          <p>We offer standard shipping:</p>
          <div className="space-y-2">
            <p className="font-semibold">
              Standard Shipping (5-7 business days) - Varies by country
            </p>
          </div>
          <p>
            All orders are processed within 1-2 business days. You will receive
            a tracking number once your order ships.
          </p>
          <p>
            International shipping may be subject to customs fees and import
            duties, which are the responsibility of the customer.
          </p>
        </div>
      ),
    },
    privacy: {
      title: "Privacy Policy",
      content: (
        <div className="space-y-4">
          <p>
            We are committed to protecting your privacy. Your personal
            information is used only for order processing and will not be shared
            with third parties without your consent.
          </p>
          <p>We collect:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Contact information for order processing</li>
            <li>Payment information (processed securely through Stripe)</li>
            <li>Shipping information for order delivery</li>
          </ul>
          <p>
            You have the right to access, correct, or delete your personal
            information at any time.
          </p>
        </div>
      ),
    },
    contact: {
      title: "Contact Information",
      content: (
        <div className="space-y-4">
          <p>For any questions or concerns, please contact us:</p>
          <div className="space-y-2">
            <p>Email: hello@lumionix.com</p>
            <p>Business Hours: Monday - Friday, 9:00 AM - 5:00 PM EST</p>
          </div>
          <p>
            We typically respond to all inquiries within 24 hours during
            business days.
          </p>
        </div>
      ),
    },
  };

  // Set page as ready after a short delay to prevent immediate API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if Stripe is configured before setting page as ready
      if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
        console.error("❌ Stripe is not configured - checkout will not work");
        toast.error(
          "Payment system is not configured. Please contact support."
        );
        return;
      }
      setIsPageReady(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleShippingCostChange = (newCost, method) => {
    console.log(
      `[handleShippingCostChange] New Cost: ${newCost}, Method: ${method}`
    );
    setShippingCost(newCost);
    selectedShippingMethodRef.current = method;
  };

  const getCableName = (item) => {
    // First check if we have the cable_name in metadata
    if (item.metadata?.cable_name) {
      return item.metadata.cable_name;
    }

    // Fallback to determining the name based on type
    const cableType = item.metadata?.type || "";
    console.log("Cable type for name:", cableType);

    // Map cable types to their proper display names (same as CartSidebar)
    const nameMap = {
      "USB-Type-C": "USB Type-C to Type-C",
      "USB-Mini-B-5": "USB Type-C to Mini-B (5 Pin)",
      "USB-Mini-B-8": "USB Type-C to Mini-B (8 Pin)",
      "USB-Micro-B": "USB Type-C to Micro-B",
      "USB3.0-Micro-B": "USB Type-C to 3.0 Micro-B",
    };

    return nameMap[cableType] || `USB Cable (${cableType})`;
  };

  const getCableImage = (item) => {
    // Get cable type from metadata
    const cableType = item.metadata?.type || "";
    console.log("Cable type for image:", cableType);

    // Map cable types to their correct image paths (same as CartSidebar)
    const imageMap = {
      "USB-Type-C": "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp",
      "USB-Mini-B-5":
        "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_5-Pin.webp",
      "USB-Mini-B-8":
        "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_8-Pin.webp",
      "USB-Micro-B": "/assets/products/komet/cart/Cart_Cable_USB_Micro-B.webp",
      "USB3.0-Micro-B":
        "/assets/products/komet/cart/Cart_Cable_USB3.0_Micro-B.webp",
    };

    return (
      imageMap[cableType] ||
      "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp"
    );
  };

  const handleApplyCoupon = async () => {
    if (!discountCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    const success = await applyCouponCode(discountCode);
    if (success) {
      setDiscountCode("");
    }
  };

  const handleRemoveCoupon = () => {
    removeCouponCode();
  };

  // Handle Express Checkout success
  const handleExpressCheckoutSuccess = async (paymentIntent) => {
    console.log("✅ Express checkout successful:", paymentIntent);

    // Create order in database
    try {
      const orderResponse = await fetch("/api/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart: cart,
          total_amount: getCartTotal() + shippingCost,
          // user_id will be null for guest users (handled by API)
          shipping_address: {
            firstName: paymentIntent.shipping?.name?.split(" ")[0] || "",
            lastName:
              paymentIntent.shipping?.name?.split(" ").slice(1).join(" ") || "",
            address: paymentIntent.shipping?.address?.line1 || "",
            city: paymentIntent.shipping?.address?.city || "",
            state: paymentIntent.shipping?.address?.state || "",
            postalCode: paymentIntent.shipping?.address?.postal_code || "",
            country: paymentIntent.shipping?.address?.country || "",
            phone: paymentIntent.shipping?.phone || "",
          },
          billing_address: {
            firstName: paymentIntent.shipping?.name?.split(" ")[0] || "",
            lastName:
              paymentIntent.shipping?.name?.split(" ").slice(1).join(" ") || "",
            address: paymentIntent.shipping?.address?.line1 || "",
            city: paymentIntent.shipping?.address?.city || "",
            state: paymentIntent.shipping?.address?.state || "",
            postalCode: paymentIntent.shipping?.address?.postal_code || "",
            country: paymentIntent.shipping?.address?.country || "",
            phone: paymentIntent.shipping?.phone || "",
          },
          customer_email: paymentIntent.receipt_email || "",
          customer_name: paymentIntent.shipping?.name || "",
          customer_phone: paymentIntent.shipping?.phone || "",
          stripe_payment_intent: paymentIntent.id,
          status: "processing",
          payment_status: "paid",
        }),
      });

      if (!orderResponse.ok) {
        const errorText = await orderResponse.text();
        console.error("Failed to create order:", errorText);
        // Don't throw error here, just log it
      } else {
        console.log("✅ Order created successfully");
      }
    } catch (orderError) {
      console.error("❌ Order creation error:", orderError);
      // Don't throw error here, just log it
    }

    toast.success("Payment successful! Redirecting to success page...");

    // Clear cart and redirect
    setTimeout(() => {
      clearCart();
      // Generate short reference ID from payment intent
      const shortRef = paymentIntent.id.substring(3, 11).toUpperCase();
      console.log('🔗 Generated short reference:', shortRef, 'from payment intent:', paymentIntent.id);
      window.location.href = `/checkout/success?o_id=${shortRef}`;
    }, 1500);
  };

  // Handle Express Checkout error
  const handleExpressCheckoutError = (error) => {
    console.error("❌ Express checkout error:", error);
    // Don't show toast for JSON parsing errors or network issues
    if (
      !error.message.includes("Unexpected token") &&
      !error.message.includes("<!DOCTYPE") &&
      !error.message.includes("Failed to fetch") &&
      !error.message.includes("NetworkError")
    ) {
      toast.error(error.message || "Payment failed. Please try again.");
    } else {
      console.log("🔇 Suppressed error toast for:", error.message);
    }
  };

  if (isCartLoading || !isPageReady) {
    return (
      <div className="min-h-screen text-white p-8 bg-[#0D1117] border border-red-500">
        <div className="max-w-5xl mx-auto">
          <div className="mt-12 flex flex-col sm:flex-row">
            <div className="flex-[1.3] ">
              <div className="space-y-8">
                <div className="animate-pulse space-y-4">
                  <div className="h-12 bg-[#161B22] rounded"></div>
                  <div className="h-12 bg-[#161B22] rounded"></div>
                  <div className="h-12 bg-[#161B22] rounded"></div>
                </div>
              </div>
            </div>
            <div className="w-px bg-gray-600 mx-8"></div>
            <div className="flex-1 space-y-4 bg-[#0D1117]">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <div className="h-16 w-16 bg-gray-200 rounded"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mt-[100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white shadow rounded-lg p-6 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Your cart is empty
              </h2>
              <p className="text-gray-600 mb-6">
                Please add some items to your cart before checking out.
              </p>
              <Link
                href="/products/komet"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black/95 text-white">
      <div className="mt-14  w-full bg-gray-600" />

      <div className="max-w-5xl mx-auto px-4">
        <div className="mt-20 flex flex-col md:flex-row">
          {/* Left Side - Express Checkout */}
          <div className="flex-[1.3]">
            {/* Express Checkout with its own Elements instance */}
            <Elements stripe={stripePromise}>
              <ExpressCheckout
                cart={cart}
                shippingCost={shippingCost}
                onSuccess={handleExpressCheckoutSuccess}
                onError={handleExpressCheckoutError}
                onShippingAddressChange={setShippingAddress}
                className="mb-8"
              />
            </Elements>

            {/* OR Separator */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[#0D0D0D] text-gray-400">OR</span>
              </div>
            </div>

            {/* Manual Payment Form with its own Elements instance */}
            <Elements stripe={stripePromise}>
              <ManualPaymentForm
                cart={cart}
                shippingCost={shippingCost}
                onSuccess={handleExpressCheckoutSuccess}
                onError={handleExpressCheckoutError}
                onShippingAddressChange={setShippingAddress}
              />
            </Elements>

            {/* Policy Links */}
            <div className="hidden md:flex flex-wrap items-center justify-center gap-2 mt-6 text-sm text-gray-400">
              {[
                { key: "refund", label: "Refund policy" },
                { key: "shipping", label: "Shipping policy" },
                { key: "privacy", label: "Privacy policy" },
                { key: "contact", label: "Contact information" },
              ].map((item, index) => (
                <React.Fragment key={item.key}>
                  {index > 0 && <span className="hidden sm:inline">·</span>}
                  <button
                    onClick={() => setActivePolicy(item.key)}
                    className="hover:text-white text-[#3498DB] hover:underline transition-colors"
                  >
                    {item.label}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <PolicyModal
              isOpen={!!activePolicy}
              onClose={() => setActivePolicy(null)}
              title={activePolicy ? policyContent[activePolicy].title : ""}
              content={
                activePolicy ? policyContent[activePolicy].content : null
              }
            />
          </div>

          {/* Vertical Dividing Line */}
          <div className="w-px bg-gray-600 mx-8"></div>

          {/* Right Side - Cart Summary (Fixed/Non-scrollable) */}
          <div className="flex-1 space-y-4 hidden md:block sticky top-20 h-fit">
            {cartItems
              .filter((item) => item.product_handle !== "camera-cable")
              .map((item) => (
                <div key={item.id} className="bg-[#0D0D0D] rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Image
                        src={
                          item.variant_title === "Trigger"
                            ? "/assets/products/komet/cart/Cart_Trigger_1.webp"
                            : item.variant_title === "Receiver"
                            ? "/assets/products/komet/cart/Cart_Receiver_1.webp"
                            : item.variant_title === "Basic"
                            ? "/assets/products/komet/cart/Cart_Bundle_Basic.webp"
                            : item.variant_title === "Essential"
                            ? "/assets/products/komet/cart/Cart_Bundle_Essential.webp"
                            : item.variant_title === "Ultimate"
                            ? "/assets/products/komet/cart/Cart_Bundle_Ultimate.webp"
                            : `/assets/products/komet/cart/Cart_Bundle-${item.variant_title}.webp`
                        }
                        alt={item.variant_title}
                        width={64}
                        height={64}
                        className="rounded-lg"
                        unoptimized
                      />
                      <div className="absolute -top-2 -right-2 z-20 w-5 h-5 bg-[#3498DB] text-white font-bold rounded-full flex items-center justify-center text-xs border-white shadow-lg">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <span className="font-normal">
                        {item.product_handle === "camera-cable"
                          ? item.metadata?.cable_name || "Camera Cable"
                          : "KOMET Camera Trigger" +
                            " | " +
                            (item.variant_title == "Trigger"
                              ? "KOMET-TR"
                              : item.variant_title == "Receiver"
                              ? "KOMET-RC"
                              : item.variant_title)}
                      </span>
                      <p className="text-sm text-gray-400">
                        {item.metadata?.cables?.length > 0
                          ? `+ ${item.metadata.cables.length} additional cables`
                          : ""}
                      </p>

                      <p className="font-normal mt-1">
                        ${(item.unit_price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            {cartItems
              .filter((item) => item.product_handle === "camera-cable")
              .map((cable) => (
                <div key={cable.id} className="bg-[#0D0D0D] rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative w-16 h-16 rounded-lg bg-[#0D0D0D]">
                      <Image
                        src={getCableImage(cable)}
                        alt={`USB Cable`}
                        fill
                        className="object-contain p-1"
                        unoptimized
                      />
                      <div className="absolute -top-2 -right-2 z-20 w-5 h-5 bg-[#3498DB] text-white font-bold rounded-full flex items-center justify-center text-xs border-white shadow-lg">
                        {cable.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <span className="font-normal">{getCableName(cable)}</span>
                      {/* <p className="text-sm text-gray-400">
                        {cable.metadata?.brand} {cable.metadata?.model}
                      </p> */}
                      <p className="font-normal mt-1">
                        ${cable.unit_price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder={
                  cart?.discount_code
                    ? `Coupon applied: ${cart.discount_code}`
                    : "Discount code or gift card"
                }
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                className={`flex-1 p-3 w-[90%] rounded bg-[#0D0D0D] border  focus:border-[#3498DB] focus:outline-none focus:ring-0 transition-colors       ${
                  cart?.discount_code ? "border-green-500" : "border-gray-600"
                } text-white text-sm ${
                  cart?.discount_code ? "opacity-50" : ""
                } focus:border-[#3498DB] transition-colors`}
                disabled={couponCodeLoading || cart?.discount_code}
              />
              {cart?.discount_code ? (
                <button
                  onClick={handleRemoveCoupon}
                  className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                >
                  Remove
                </button>
              ) : (
                <button
                  onClick={handleApplyCoupon}
                  disabled={couponCodeLoading}
                  className="px-6 py-2 bg-[#3498DB] text-white rounded hover:bg-[#2980B9] transition-colors disabled:opacity-50"
                >
                  {couponCodeLoading ? "Applying..." : "Apply"}
                </button>
              )}
            </div>
            <div className="bg-[#0D0D0D] rounded-lg p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${getOriginalCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <div className="flex items-center">
                  <span>Shipping</span>
                  <button className="ml-1 text-gray-400 hover:text-white">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </button>
                </div>
                <span>${shippingCost.toFixed(2)}</span>
              </div>
              {cart?.discount_total > 0 && (
                <div className="flex justify-between text-sm text-green-400">
                  <span>
                    Discount{" "}
                    {cart.discount_type === "Percentage"
                      ? `(${cart.discount_value}%)`
                      : ""}
                    {/* <span className="ml-1 text-xs text-gray-400">
                      {cart.discount_code}
                    </span> */}
                  </span>
                  <span>-${cart.discount_total.toFixed(2)}</span>
                </div>
              )}
              <div className="pt-3 border-t border-gray-700">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Total</p>
                    <p className="text-xs text-gray-400">
                      (all taxes & import duties included)
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="ml-1 font-semibold">
                      ${(getCartTotal() + shippingCost).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Order Summary - Only visible on mobile */}
      <div className="md:hidden mb-6">
        <div className="p-4">
          {/* Order Summary Header with Show/Hide Toggle */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white mb-4">Order summary</h3>

              <button
                onClick={() => setIsMobileOrderSummaryExpanded(!isMobileOrderSummaryExpanded)}
                className="flex items-center gap-1 text-[#3498DB] hover:text-white transition-colors"
              >
                <span className="text-sm font-medium">
                  {isMobileOrderSummaryExpanded ? "Hide" : "Show"}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isMobileOrderSummaryExpanded ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Product Items - Collapsible */}
          <AnimatePresence initial={false}>
            {isMobileOrderSummaryExpanded && (
              <motion.div 
                className="space-y-4 mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ 
                  duration: 0.3, 
                  ease: [0.4, 0, 0.2, 1]
                }}
              >
            {cartItems
              .filter((item) => item.product_handle !== "camera-cable")
              .map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-3"
                >
                  <div className="relative">
                    <Image
                      src={
                        item.variant_title === "Trigger"
                          ? "/assets/products/komet/cart/Cart_Trigger_1.webp"
                          : item.variant_title === "Receiver"
                          ? "/assets/products/komet/cart/Cart_Receiver_1.webp"
                          : item.variant_title === "Basic"
                          ? "/assets/products/komet/cart/Cart_Bundle_Basic.webp"
                          : item.variant_title === "Essential"
                          ? "/assets/products/komet/cart/Cart_Bundle_Essential.webp"
                          : item.variant_title === "Ultimate"
                          ? "/assets/products/komet/cart/Cart_Bundle_Ultimate.webp"
                          : `/assets/products/komet/cart/Cart_Bundle-${item.variant_title}.webp`
                      }
                      alt={item.variant_title}
                      width={64}
                      height={64}
                      className="rounded-lg"
                      unoptimized
                    />
                    <div className="absolute -top-2 -right-2 z-20 w-5 h-5 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center text-xs border-white shadow-lg">
                      {item.quantity}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className=" text-sm font-medium text-white">
                      {item.product_handle === "camera-cable"
                        ? item.metadata?.cable_name || "Camera Cable"
                        : "KOMET Camera Trigger" +
                          " | " +
                          (item.variant_title == "Trigger"
                            ? "KOMET-TR"
                            : item.variant_title == "Receiver"
                            ? "KOMET-RC"
                            : item.variant_title)}
                    </h5>
                    <p className="text-sm text-gray-400">
                      {item.metadata?.cables?.length > 0
                        ? `+ ${item.metadata.cables.length} additional cables`
                        : ""}
                    </p>
                    <p className="font-medium mt-1 text-white">
                      ${(item.unit_price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            {cartItems
              .filter((item) => item.product_handle === "camera-cable")
              .map((cable) => (
                <div
                  key={cable.id}
                  className="flex items-center space-x-3"
                >
                  <div className="relative w-16 h-16 rounded-lg bg-[#0D0D0D]">
                    <Image
                      src={getCableImage(cable)}
                      alt={`USB Cable`}
                      fill
                      className="object-contain p-1"
                      unoptimized
                    />
                    <div className="absolute -top-2 -right-2 z-20 w-5 h-5 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center text-xs border-white shadow-lg">
                      {cable.quantity}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-normal md:font-medium  text-sm text-white">
                      {getCableName(cable)}
                    </h5>
                    <p className="text-sm text-gray-400">
                      {cable.metadata?.brand} {cable.metadata?.model}
                    </p>
                    <p className="font-semibold mt-1 text-white">
                      ${cable.unit_price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Discount Code Section */}
          <div className="mb-6">
            <div className="flex justify-between space-x-2">
              <input
                type="text"
                placeholder={
                  cart?.discount_code
                    ? `Coupon applied: ${cart.discount_code}`
                    : "Discount code or gift card"
                }
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                className={`w-full py-3 px-2 rounded bg-[#0D0D0D] border focus:border-[#3498DB] focus:outline-none focus:ring-0 transition-colors text-white text-sm ${
                  cart?.discount_code ? "border-green-500 opacity-50" : "border-gray-600"
                }`}
                disabled={couponCodeLoading || cart?.discount_code}
              />
              {cart?.discount_code ? (
                <button
                  onClick={handleRemoveCoupon}
                  className="px-4 py-3 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm"
                >
                  Remove
                </button>
              ) : (
                <button
                  onClick={handleApplyCoupon}
                  disabled={couponCodeLoading}
                  className="px-4 py-3 bg-primary text-white rounded hover:bg-primary/90 transition-colors disabled:opacity-50 text-sm "
                >
                  {couponCodeLoading ? "Applying..." : "Apply"}
                </button>
              )}
            </div>
          </div>

          {/* Order Summary Totals */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-white">Subtotal</span>
              <span className="text-white">${getOriginalCartTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center">
                <span className="text-white">Shipping</span>
                <button className="ml-1 text-gray-400 hover:text-white">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>
              </div>
              <span className="text-white">${shippingCost.toFixed(2)}</span>
            </div>
            {cart?.discount_total > 0 && (
              <div className="flex justify-between text-green-400">
                <span>
                  Discount{" "}
                  {cart.discount_type === "Percentage"
                    ? `(${cart.discount_value}%)`
                    : ""}
                  <span className="ml-1 text-xs text-gray-400">
                    {cart.discount_code}
                  </span>
                </span>
                <span>-${cart.discount_total.toFixed(2)}</span>
              </div>
            )}
            <div className="pt-3 border-t border-gray-600">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg text-white">Total</span>
                <span className="font-semibold text-lg text-white">
                  ${(getCartTotal() + shippingCost).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Links */}
      <div className="md:hidden flex flex-wrap items-center justify-center gap-2 mt-6 text-sm text-gray-400">
        {[
          { key: "refund", label: "Refund policy" },
          { key: "shipping", label: "Shipping policy" },
          { key: "privacy", label: "Privacy policy" },
          { key: "contact", label: "Contact information" },
        ].map((item, index) => (
          <React.Fragment key={item.key}>
            {index > 0 && <span className="hidden sm:inline">·</span>}
            <button
              onClick={() => setActivePolicy(item.key)}
              className="hover:text-white text-[#3498DB] hover:underline transition-colors"
            >
              {item.label}
            </button>
          </React.Fragment>
        ))}
      </div>

      <PolicyModal
        isOpen={!!activePolicy}
        onClose={() => setActivePolicy(null)}
        title={activePolicy ? policyContent[activePolicy].title : ""}
        content={activePolicy ? policyContent[activePolicy].content : null}
      />
    </div>
  );
};

export default function CheckoutPageWrapper(props) {
  return (
    <PageWrapper>
      <Page {...props} />
    </PageWrapper>
  );
}
