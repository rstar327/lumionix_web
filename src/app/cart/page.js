"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiMinus, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { useState } from "react";
import { toast } from "react-hot-toast";
import Footer from "../../components/Footer";
import { Suspense } from 'react';
import PageWrapper from "../../components/PageWrapper";

// Copy these from your komet/page.js for image and cable name matching
const PRODUCT_IMAGES = {
  "KOMET-TR": "/assets/products/komet/cart/Cart_Trigger_1.webp",
  "KOMET-RC": "/assets/products/komet/cart/Cart_Receiver_1.webp",
  "Basic": "/assets/products/komet/cart/Cart_Bundle_Basic.webp",
  "Essential": "/assets/products/komet/cart/Cart_Bundle_Essential.webp",
  "Ultimate": "/assets/products/komet/cart/Cart_Bundle_Ultimate.webp",
};

const CABLES = [
  { key: "USB-Type-C", img: "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp", name: "USB Type-C to Type-C" },
  { key: "USB-Mini-B-5", img: "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_5-Pin.webp", name: "USB Type-C to Mini-B (5 Pin)" },
  { key: "USB-Mini-B-8", img: "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_8-Pin.webp", name: "USB Type-C to Mini-B (8 Pin)" },
  { key: "USB-Micro-B", img: "/assets/products/komet/cart/Cart_Cable_USB_Micro-B.webp", name: "USB Type-C to Micro-B" },
  { key: "USB3.0-Micro-B", img: "/assets/products/komet/cart/Cart_Cable_USB3.0_Micro-B.webp", name: "USB Type-C to 3.0 Micro-B" },
];

function CartPageInner() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getOriginalCartTotal, applyCouponCode, removeCouponCode, couponCodeLoading } = useCart();
  const router = useRouter();
  const cartItems = cart?.items || [];
  const [couponCode, setCouponCode] = useState("");

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemoveFromCart = async (itemId) => {
    await removeFromCart(itemId);
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    const success = await applyCouponCode(couponCode);
    if (success) {
      setCouponCode("");
    }
  };

  const handleRemoveCoupon = () => {
    removeCouponCode();
  };

  // Helper to get product image by variant_title
  const getProductImage = (variant_title) => {
    if (PRODUCT_IMAGES[variant_title]) return PRODUCT_IMAGES[variant_title];
    // fallback
    return "/assets/products/komet/cart/Cart_Bundle_Basic.webp";
  };

  // Helper to get cable image and name by type
  const getCableInfo = (type) => {
    // Try to match by key or by partial name
    return (
      CABLES.find(
        (c) =>
          c.key === type ||
          c.name === type ||
          c.key.replace(/-/g, "").toLowerCase() === (type || "").replace(/-/g, "").toLowerCase() ||
          c.name.toLowerCase().includes((type || "").toLowerCase())
      ) || {
        img: "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp",
        name: type || "Camera Cable",
      }
    );
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 ">
      <div className="max-w-[1800px] mx-auto mb-20 px-5 sm:px-10 lg:px-40 lg:mt-4">
        <div className="flex justify-between items-start gap-4 flex-col md:flex-row">
          <div className="w-full md:w-2/3 xl:w-full">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold">YOUR CART</h1>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 mb-6">Your cart is empty</p>
                <button
                  onClick={() => router.push('/products/komet')}
                  className="bg-[#3498DB] text-white px-6 py-3 rounded-lg hover:bg-[#2E86C1] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Header */}
                <div className="hidden md:grid md:grid-cols-12 gap-6 pb-4 border-b border-gray-600">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-3 text-right">Total</div>
                </div>

                {/* Cart Items */}
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="relative grid md:grid-cols-12 md:gap-6 p-4 max-sm:p-0 mb-4 rounded-lg  items-center"
                    >
                      {/* Product Info - Col span 6 Image*/}
                      <div className="col-span-12 md:col-span-6 flex items-center gap-4">
                        <div className="relative flex justify-center items-center w-16 h-16 md:w-20 md:h-20 flex-shrink-0 bg-[#1A1F23] rounded-md overflow-hidden mr-[-10px] md:mr-0">
                          <Image
                            src={
                              item.product_handle === "camera-cable"
                                ? getCableInfo(item.metadata?.type).img
                                : getProductImage(item.variant_title)
                            }
                            alt={item.variant_title}
                            fill
                            className="object-contain p-2"
                            unoptimized
                          />
                        </div>

                        <div className="flex-1 mt-[-38px] md:mt-0">
                          <h5 className="text-sm font-medium text-white">
                            {item.product_handle === "camera-cable"
                              ? getCableInfo(item.metadata?.type).name
                              : `KOMET Camera Trigger | ${item.variant_title == "Trigger" ? "KOMET-TR" : item.variant_title == "Receiver" ? "KOMET-RC" : item.variant_title}`}
                          </h5>
                        </div>
                      </div>

                      {/* Quantity Controls - Col span 3 */}
                      <div className="col-span-12 md:col-span-3 flex justify-center items-center max-sm:hidden">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1 rounded bg-[#0D0D0D] hover:bg-gray-700 text-white transition"
                          >
                            <FiMinus size={14} />
                          </button>
                          <span className="w-6 text-center text-white">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded bg-[#0D0D0D] hover:bg-gray-700 text-white transition"
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>
                      </div>
                      {/* Quantity Controls - Mobile */}
                      <div className="sm:hidden grid grid-cols-3 col-span-12 gap-10 justify-between pl-[69px] items-center mt-[-30px] md:mt-0">
                      
                      <div className="">
                          <div className="text-sm font-medium text-white">
                            ${(item.unit_price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1 rounded bg-[#0D0D0D] hover:bg-gray-700 text-white transition"
                          >
                            <FiMinus size={14} />
                          </button>
                          <span className="w-6 text-center text-white">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded bg-[#0D0D0D] hover:bg-gray-700 text-white transition"
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="p-1 text-gray-400 justify-self-center hover:text-red-500 transition"
                        >
                          <FiTrash2 size={18} />
                        </button>
                       
                      </div>

                      {/* Price - Col span 3 */}
                      <div className="col-span-12 md:col-span-3 max-sm:hidden flex justify-end items-center">
                        <div className="text-right">
                          <div className="text-lg font-semibold text-white">
                            ${(item.unit_price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>

                      {/* Remove Button - Absolute positioned */}
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="absolute max-sm:top-1/2 top-2 max-sm:hidden right-2 p-1 text-gray-400 hover:text-red-500 transition"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  ))}
                  <div className="flex max-lg:justify-center p-4">
                    <button
                      onClick={() => router.push('/products/komet')}
                      className="text-[#3498DB] hover:underline"
                    >
                      Continue shopping
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Order Summary */}
          <div className="flex flex-col mt-[27px] w-full md:w-1/3 lg:space-y-2 lg:w-1/3 md:justify-end md:items-end lg:justify-end lg:items-end ml-auto">
            <div className="bg-[#0D0D0D] rounded-lg p-6 space-y-4">
              {cart?.discount_total > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount</span>
                  <span>-${cart.discount_total.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-lg font-medium pt-2">
                <span>Total</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>

              <div className="w-full h-[3px] bg-[#333c41]" />
              <p className="text-sm text-gray-400">
                Shipping and taxes calculated at checkout
              </p>
              <button
                onClick={() => router.push('/checkout')}
                className="w-full bg-[#3498DB] text-white py-3 rounded-lg hover:bg-[#2E86C1] transition-colors"
              >
                Check out
              </button>
            </div>
          </div>
        </div>
      </div >
      <Footer />
    </div>
  );
}

export default function CartPage() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <CartPageInner />
      </Suspense>
    </PageWrapper>
  );
} 