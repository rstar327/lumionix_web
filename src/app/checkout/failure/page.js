"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import PageWrapper from "../../../components/PageWrapper";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

function FailurePageInner() {
  const searchParams = useSearchParams();
  const [orderDetails, setOrderDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      const paymentIntentId = searchParams.get('stripe_payment_intent');
      if (!paymentIntentId) return;

      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('stripe_payment_intent', paymentIntentId)
          .single();

        if (error) throw error;
        setOrderDetails(data);
      } catch (error) {
        console.error('Error fetching order details:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrderDetails();
  }, [searchParams]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D1117] text-white p-8">
        <div className="max-w-5xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-700 rounded w-1/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-700 rounded w-1/3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D1117] text-white p-8">
      <div className="max-w-5xl mt-[80px] mx-auto">
        <div className="bg-[#161B22] rounded-lg p-8 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-500 mb-4">Payment Failed</h1>
            <p className="text-gray-400 mb-6">
              We're sorry, but your payment could not be processed. Please try again or contact support if the problem persists.
            </p>
          </div>

          {orderDetails && (
            <div className="space-y-4">
              <div className="border-t border-gray-700 pt-4">
                <h2 className="text-lg font-semibold mb-4">Order Details</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Order ID</p>
                    <p>{orderDetails.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Payment Status</p>
                    <p className="text-red-500">{orderDetails.payment_status}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Amount</p>
                    <p>${(orderDetails.total_amount).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Date</p>
                    <p>{new Date(orderDetails.created_at).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link
              href="/checkout"
              className="px-6 py-3 bg-[#3498DB] text-white rounded hover:bg-[#2E86C1] transition-colors text-center"
            >
              Try Again
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors text-center"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FailurePageWrapper() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <FailurePageInner />
      </Suspense>
    </PageWrapper>
  );
} 