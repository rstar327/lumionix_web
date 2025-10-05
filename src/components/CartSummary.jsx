import { useCart } from "@/context/CartContext";
import React, { useState } from "react";
import CartItem from "../components/CartItem";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import SkeletonLoader from "./ui/SkeletonLoader";
import { sdk } from "@/lib/medusa";
import toast from "react-hot-toast";
const CartSummary = ({ selectedShippingMethod }) => {
  const [code, setCode] = useState("");

  const { cart, getCartTotal, applyDiscount, promoCodeLoading } = useCart();
  const cartItems = cart?.items || [];
  const getAllCables = () => {
    const allCables = [];
    cartItems.forEach((item) => {
      const cables = item.metadata?.cables || [];
      cables.forEach((cable) => {
        allCables.push({
          ...cable,
          cartItemId: item.id,
        });
      });
    });

    const groupedCables = allCables.reduce((acc, cable) => {
      const key = cable.type;
      if (!acc[key]) {
        acc[key] = { ...cable, quantity: 1 };
      } else {
        acc[key].quantity += 1;
      }
      return acc;
    }, {});

    return Object.values(groupedCables);
  };

  const applyDiscountCode = async () => {
    const success = await applyDiscount(code);

    if (success) {
      setCode(""); // ✅ Clear input on success
    }
  };

  return (
    <>
      {!cart ? (
        <SkeletonLoader width="100%" height="500px" />
      ) : (
        <div className="bg-zinc-800 shadow rounded-xl flex-col gap-6 p-6 h-fit text-white flex justify-between">
          <h2 className="text-2xl font-semibold text-white">Cart Summary</h2>
          <div className="flex justify-between flex-col ">
            {cartItems
              .filter((item) => item.product_handle !== "camera-cable")
              .map((item, i) => {
                return <CartItem key={i} item={item} />;
              })}
          </div>
          {getAllCables().length > 0 && (
            <div className="p-4 mt-4 border rounded-xl bg-white/5 border-white/10">
              <h3 className="mb-3 text-base font-medium text-white">
                Additional USB Camera Cables
              </h3>
              <div className="space-y-2">
                {getAllCables().map((cable, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-sm text-gray-400"
                  >
                    <span>
                      {cable.quantity} x USB {cable.type}
                    </span>
                    <span className="text-white">
                      ${(cable.quantity * 10).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="flex flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="email" className="text-white ">
                Discount code
              </Label>
              <Input
                id="code"
                type="text"
                className="border border-[#fff] disabled:opacity-50 disabled:cursor-not-allowed"
                name="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={
                  cart?.discount_total > 0 ? "Code applied" : "Your code"
                }
                disabled={cart?.discount_total > 0}
              />
            </div>
            <div className="h-full flex self-end ">
              <Button
                variant="default"
                className={`py-3 font-semibold text-white bg-primary hover:bg-primary/90 ${
                  cart?.discount_total > 0
                    ? "grayscale cursor-not-allowed opacity-70"
                    : ""
                }`}
                onClick={applyDiscountCode}
                value={code}
                disabled={promoCodeLoading || cart?.discount_total > 0}
              >
                {promoCodeLoading ? "Applying..." : "Apply"}
              </Button>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-sm text-white">
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                {!selectedShippingMethod ||
                selectedShippingMethod.amount === undefined ? (
                  <SkeletonLoader height="20px" width="50px" />
                ) : selectedShippingMethod ? (
                  `$${selectedShippingMethod.amount}`
                ) : (
                  "—"
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cart.subtotal}</span>
            </div>
            {cart.discount_total ? (
              <div className="flex justify-between">
                <span>Discount</span>
                <span>- ${cart.discount_total}</span>
              </div>
            ) : null}

            <div className="flex justify-between font-semibold text-lg pt-4 border-t border-white/20">
              <span>Total</span>
              <span>
                {selectedShippingMethod
                  ? `$${getCartTotal() + selectedShippingMethod.amount}`
                  : `$${getCartTotal()}`}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CartSummary;
