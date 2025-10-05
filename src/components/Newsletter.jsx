"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("subscribing");

    // Here you would typically make an API call to your backend
    // For now, we'll just simulate a successful subscription
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus(""), 3000);
    }, 1000);
  };

  return (
    <div className="bg-[#4299ff] text-white py-2">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-sm font-medium mb-2 sm:mb-0">
          Subscribe to our newsletter for updates and exclusive offers!
        </p>
        <form onSubmit={handleSubmit} className="flex items-center">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="px-4 py-1 rounded-l-full text-black text-sm focus:outline-none"
            required
          />
          <button
            type="submit"
            disabled={status === "subscribing"}
            className="bg-black text-white px-4 py-1 rounded-r-full text-sm hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {status === "subscribing" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
        {status === "success" && (
          <p className="text-sm absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-green-500 px-4 py-1 rounded-full">
            Successfully subscribed!
          </p>
        )}
      </div>
    </div>
  );
}
