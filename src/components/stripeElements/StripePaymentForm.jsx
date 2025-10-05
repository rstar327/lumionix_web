"use client";

import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

import { sdk } from "@/lib/medusa";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/utils/trackEvent";

export default function StripePaymentForm({
  formData,
  selectedShippingMethod,
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const { cart, clientSecret, loadOrCreateCart } = useCart();
  const router = useRouter();

  const isFormValid = () => {
    const { apartment, ...requiredFields } = formData;
    return Object.values(requiredFields).every((value) => value.trim() !== "");
  };

  const handlePay = async () => {
    if (!isFormValid) {
      toast.error("Please fill all required data");
      return;
    }

    if (
      !stripe ||
      !elements ||
      !clientSecret ||
      !cart?.id ||
      !selectedShippingMethod
    )
      return;
    if (cart.payment_collection.payment_sessions.lenght === 0) {
      throw new Error("Payment_sessions missing");
    }

    setLoading(true);

    try {
      // 1. Update shipping address and email
      const { cart: updatedCartWithAddress } = await sdk.store.cart.update(
        cart.id,
        {
          shipping_address: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            address_1: formData.address,
            address_2: formData.apartment || undefined,
            postal_code: formData.postal,
            city: formData.city,
            country_code: formData.country,
            phone: formData.phone,
          },
          email: formData.email,
        }
      );

      // 2. Add shipping method

      const cartToComplete = await sdk.store.cart.update(cart.id, {});
      trackEvent("purchase");
      // 3. Complete the cart to place the order (important: must be done before collecting payment)

      // 4. Confirm Stripe payment
      const result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/confirmation`,
        },
        redirect: "if_required",
      });

      if (result.error) {
        alert(result.error.message);
        setLoading(false);
        return;
      }

      if (result.paymentIntent?.status === "succeeded") {
        const { type, data } = await sdk.store.cart.complete(cart.id);

        if (type !== "order") {
          alert("Order creation failed: " + data.error?.message);
          setLoading(false);
          return;
        }

        // Clean up and redirect
        localStorage.removeItem("cart_id");
        await loadOrCreateCart();
        router.push("/checkout/success");
      }
    } catch (error) {
      console.error("❌ Payment or checkout error:", error);
      alert("An error occurred during payment processing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 mt-6">
      {/* <SkeletonLoader /> */}
      <PaymentElement />
      <button
        onClick={handlePay}
        disabled={!stripe || !clientSecret || loading || !isFormValid()}
        className={`bg-primary text-white px-6 py-3 rounded-md font-semibold w-full transition-all duration-300 ${
          !isFormValid() ? "grayscale opacity-60 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
}
