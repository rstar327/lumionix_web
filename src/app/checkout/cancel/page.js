"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

export default function CheckoutCancel() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-black to-gray-900">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md p-8 space-y-6 text-center bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <XCircle className="w-20 h-20 mx-auto text-red-500" />
        </motion.div>

        <h1 className="text-3xl font-bold text-white">Payment Cancelled</h1>
        <p className="text-gray-400">
          Your payment was cancelled. Don't worry - your cart items are still
          saved.
        </p>

        <div className="pt-4 space-y-4">
          <Link href="/cart">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 text-base font-semibold text-white transition-all rounded-lg bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              Return to Cart
            </motion.button>
          </Link>

          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 text-base font-semibold text-white/80 transition-all rounded-lg bg-white/5 hover:bg-white/10"
            >
              Continue Shopping
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
