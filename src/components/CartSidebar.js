"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { useState, useEffect } from "react";

export default function CartSidebar({ isOpen, onClose }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getOriginalCartTotal,
    isLoading,
    error,
  } = useCart();
  const router = useRouter();

  const cartItems = cart?.items || [];

  useEffect(() => {
    console.log("-----------", cartItems);
  }, [cart]);

  const getProductImage = (bundleType) => {
    // Map variant titles to image paths
    const imageMap = {
      Basic: "/assets/products/komet/cart/Cart_Bundle_Basic.webp",
      Essential: "/assets/products/komet/cart/Cart_Bundle_Essential.webp",
      Ultimate: "/assets/products/komet/cart/Cart_Bundle_Ultimate.webp",
      "KOMET-TR": "/assets/products/komet/cart/Cart_Trigger_1.webp",
      "KOMET-RC": "/assets/products/komet/cart/Cart_Receiver_1.webp",
      Trigger: "/assets/products/komet/cart/Cart_Trigger_1.webp",
      Receiver: "/assets/products/komet/cart/Cart_Receiver_1.webp",
    };
    return (
      imageMap[bundleType] ||
      "/assets/products/komet/cart/Cart_Bundle_Basic.webp"
    );
  };

  const getCableImage = (item) => {
    // Get cable type from metadata
    const cableType = item.metadata?.type || "";
    console.log("Cable type for image:", cableType);

    // Map cable types to their correct image paths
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

  const getCableName = (item) => {
    // First check if we have the cable_name in metadata
    if (item.metadata?.cable_name) {
      return item.metadata.cable_name;
    }

    // Fallback to determining the name based on type
    const cableType = item.metadata?.type || "";
    console.log("Cable type for name:", cableType);

    // Map cable types to their proper display names
    const nameMap = {
      "USB-Type-C": "USB Type-C to Type-C",
      "USB-Mini-B-5": "USB Type-C to Mini-B (5 Pin)",
      "USB-Mini-B-8": "USB Type-C to Mini-B (8 Pin)",
      "USB-Micro-B": "USB Type-C to Micro-B",
      "USB3.0-Micro-B": "USB Type-C to 3.0 Micro-B",
    };

    return nameMap[cableType] || `USB Cable (${cableType})`;
  };

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemoveFromCart = async (itemId) => {
    await removeFromCart(itemId);
    toast.success("Item removed from cart");
  };

  const getBundleType = (item) => {
    return item.variant_title || "";
  };

  const handleCheckout = async () => {
    setIsProcessing(true);
    onClose();
    try {
      router.push("/checkout");
    } catch (err) {
      console.error("Redirection error occurred", err);
      toast.error(
        "Something went wrong during redirection to the checkout page."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-[100%] max-w-[580px] bg-[#0D0D0D] shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4">
                <h2 className="text-xl font-bold text-white">Your Cart</h2>
                <button
                  onClick={onClose}
                  className="rounded-full p-2 text-gray-400 hover:bg-[#1e2128] hover:text-white"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>
              <div className="bg-[#0092E4] w-full h-[3px]" />

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center text-gray-500">
                    <Image
                      src="/assets/Icon_Cart@2x.png"
                      alt="Empty Cart"
                      width={90}
                      height={90}
                    />
                    <p className="mb-2 text-xl font-medium">
                      Your cart is empty
                    </p>
                    <p className="mb-8">Time to get shopping!</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        {/* Product Image */}
                        <div className="relative h-[72px] w-[72px] flex-shrink-0 overflow-hidden rounded-md border border-[#22272e] bg-[#1a1d23]">
                          <Image
                            src={
                              item.product_handle === "camera-cable"
                                ? getCableImage(item)
                                : getProductImage(item.variant_title)
                            }
                            alt={item.variant_title}
                            fill
                            className="object-contain p-2"
                            unoptimized
                          />
                        </div>

                        <div className="w-full">
                          {/* title and delete btn */}
                          <div className="w-full flex items-center justify-between">
                            <div>
                              <h3 className="text-sm font-normal md:font-medium text-white">
                                {item.product_handle === "camera-cable"
                                  ? item.metadata?.cable_name || "Camera Cable"
                                  : "KOMET Camera Trigger" +
                                    " | " +
                                    (item.variant_title == "Trigger"
                                      ? "KOMET-TR"
                                      : item.variant_title == "Receiver"
                                      ? "KOMET-RC"
                                      : item.variant_title)}
                              </h3>
                            </div>

                            <div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-gray-400 hover:text-red-500"
                              >
                                <FiTrash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          {/* quantity and price */}
                          <div className="mt-1 flex items-center justify-between">
                            <div>
                              <div className="text-sm font-medium text-white">
                                ${(item.unit_price * item.quantity).toFixed(2)}
                              </div>
                            </div>

                            <div>
                              <div className="flex items-center gap-2">
                                {/* Quantity Controls */}
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.id,
                                      Math.max(1, item.quantity - 1)
                                    )
                                  }
                                  className="rounded-full p-1 text-gray-400 hover:bg-[#1e2128] hover:text-white"
                                >
                                  <FiMinus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[20px] text-center text-sm text-gray-300">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                  }
                                  className="rounded-full p-1 text-gray-400 hover:bg-[#1e2128] hover:text-white"
                                >
                                  <FiPlus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Product Details */}
                        <div className=" hidden">
                          {/* <h3 className="text-sm font-medium text-white">
                            {item.product_handle === "camera-cable"
                              ? item.metadata?.cable_name || "Camera Cable"
                              : "KOMET Camera Trigger" + " | " + (item.variant_title == "Trigger" ? "KOMET-TR" : item.variant_title == "Receiver" ? "KOMET-RC" : item.variant_title)}
                          </h3> */}

                          {/* Display SKU if available in metadata */}
                          {/* {item.metadata?.sku && (
                            <p className="text-xs text-gray-400">
                              SKU: {item.metadata.sku}
                            </p>
                          )} */}

                          <div className="mt-1 flex justify-between">
                            {/* <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                className="rounded-full p-1 text-gray-400 hover:bg-[#1e2128] hover:text-white"
                              >
                                <FiMinus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[20px] text-center text-sm text-gray-300">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="rounded-full p-1 text-gray-400 hover:bg-[#1e2128] hover:text-white"
                              >
                                <FiPlus className="h-3 w-3" />
                              </button>
                            </div> */}
                          </div>
                        </div>
                        {/* <div className="text-sm font-medium text-white">
                          ${(item.unit_price * item.quantity).toFixed(2)}
                        </div> */}
                        {/* Remove Button */}
                        {/* <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button> */}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-t-[#22272e] p-6">
                <div className="mb-4 space-y-2">
                  {cart?.discount_total > 0 && (
                    <div className="flex justify-between text-green-400 text-sm">
                      <span>
                        {cart.discount_code}
                        {cart.discount_type === "Percentage"
                          ? ` (${cart.discount_value}%)`
                          : ""}
                      </span>
                      <span>-${cart.discount_total.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between mb-2 text-white font-bold pt-2">
                    <span>Total</span>
                    <span className="text-xl">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>
                  <span className="text-gray-400 text-[16px]">
                    Shipping and taxes calculated at checkout
                  </span>
                </div>
                <div className="flex gap-4 justify-between">
                  <button
                    onClick={() => {
                      if (cartItems.length === 0) {
                        toast.error("Your cart is empty!");
                        return;
                      }
                      setTimeout(() => {
                        router.push("/cart");
                        onClose();
                      }, 1000);
                    }}
                    disabled={cartItems.length === 0}
                    className={`w-full rounded-lg h-[50px] text-center font-semibold transition ${
                      cartItems.length === 0
                        ? "bg-gray-600 text-gray-400"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    View Cart
                  </button>
                  <button
                    onClick={() => {
                      if (cartItems.length === 0) {
                        toast.error("Your cart is empty!");
                        return;
                      }
                      setIsProcessing(true);
                      setTimeout(() => {
                        router.push("/checkout");
                        onClose();
                        setIsProcessing(false);
                      }, 1000);
                    }}
                    disabled={isProcessing || cartItems.length === 0}
                    className={`w-full rounded-lg h-[50px] text-center font-semibold transition ${
                      cartItems.length === 0
                        ? "bg-gray-600 text-gray-400"
                        : "bg-[#0092E4] text-white hover:bg-[#007abf]"
                    }`}
                  >
                    {isProcessing
                      ? "Processing..."
                      : cartItems.length === 0
                      ? "Cart is Empty"
                      : "Checkout"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
