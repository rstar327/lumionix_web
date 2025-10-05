"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-3xl text-center">
        {/* Large 404 Background */}
        <div className="select-none pointer-events-none">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-[20vw] font-bold text-[#1A1A1A] opacity-80 leading-none flex justify-center items-center z-10">
            404
          </div>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Page not found
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Oops! The page you were looking for doesn't exist
          </p>
          
          <Link 
            href="/products/komet"
            className="inline-block px-8 py-3 bg-[#0092E4] text-white rounded-lg font-medium hover:bg-[#007abf] transition-colors duration-200"
          >
            Continue shopping
          </Link>
        </motion.div>
      </div>
    </div>
  );
} 