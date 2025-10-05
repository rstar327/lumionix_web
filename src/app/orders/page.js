"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import OrderHistory from "@/components/OrderHistory";
import { Suspense } from 'react';
import PageWrapper from "../../components/PageWrapper";

function OrdersPageInner() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <main className="min-h-screen bg-black">
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-black to-[#4299ff]/10">
        <div className="fixed inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-[150px] animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 px-4 py-24 min-h-screen">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-8 text-4xl font-bold text-white">
              Order History
            </h1>
            <OrderHistory />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function OrdersPage() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <OrdersPageInner />
      </Suspense>
    </PageWrapper>
  );
}
