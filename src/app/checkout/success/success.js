"use client";

import { useEffect, useState, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Check, Mail, HelpCircle } from 'lucide-react';
import PageWrapper from "../../../components/PageWrapper";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Utility to get a short order ID (first 8 chars, fallback to '--------')
function shortOrderId(id) {
  return id ? id.substring(0, 8).toUpperCase() : '--------';
}

// Utility to convert a public image to base64 (for jsPDF)
async function getImageBase64(url) {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = url;
  });
}

const CARD_LOGOS = {
  visa: '/assets/payment/visa.svg',
  mastercard: '/assets/payment/mastercard.svg',
  amex: '/assets/payment/amex.svg',
};

function getCardType(brand) {
  if (!brand) return 'visa';
  const b = brand.toLowerCase();
  if (b.includes('master')) return 'mastercard';
  if (b.includes('amex')) return 'amex';
  return 'visa';
}

const LOGO_PATH = '/assets/LUMIONIX_Logo_Thin_Dark.png';

const PRODUCT_IMAGE_MAP = {
  'Trigger': '/assets/products/komet/cart/Cart_Trigger_1.webp',
  'Receiver': '/assets/products/komet/cart/Cart_Receiver_1.webp',
  'Basic': '/assets/products/komet/cart/Cart_Bundle_Basic.webp',
  'Essential': '/assets/products/komet/cart/Cart_Bundle_Essential.webp',
  'Ultimate': '/assets/products/komet/cart/Cart_Bundle_Ultimate.webp',
};

const PAYMENT_ICONS = {
  visa: '/assets/payment/visa.svg',
  mastercard: '/assets/payment/mastercard.svg',
  amex: '/assets/payment/amex.svg',
};

function getProductImage(item) {
  if (item.handle === 'camera-cable') {
    return getCableImage(item);
  }
  return PRODUCT_IMAGE_MAP[item.variant_title] || PRODUCT_IMAGE_MAP['Basic'];
}

const getProductName = (item) => {
  if (item.handle === 'camera-cable') {
    return getCableName(item);
  }
  return 'KOMET Camera Trigger | ' + (item.variant_title === 'Trigger' ? 'KOMET-TR' : item.variant_title === 'Receiver' ? 'KOMET-RC' : item.variant_title);
};

// Helper function to get cable name
function getCableName(item) {
  if (item.metadata?.cable_name) {
    return item.metadata.cable_name;
  }
  const cableType = item.metadata?.type || "";
  const nameMap = {
    'USB-Type-C': 'USB Type-C to Type-C',
    'USB-Mini-B-5': 'USB Type-C to Mini-B (5 Pin)',
    'USB-Mini-B-8': 'USB Type-C to Mini-B (8 Pin)',
    'USB-Micro-B': 'USB Type-C to Micro-B',
    'USB3.0-Micro-B': 'USB Type-C to 3.0 Micro-B'
  };
  return nameMap[cableType] || `USB Cable (${cableType})`;
}

// Helper function to get cable image
function getCableImage(item) {
  const cableType = item.metadata?.type || "";
  const imageMap = {
    "USB-Type-C": "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp",
    "USB-Mini-B-5": "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_5-Pin.webp",
    "USB-Mini-B-8": "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_8-Pin.webp",
    "USB-Micro-B": "/assets/products/komet/cart/Cart_Cable_USB_Micro-B.webp",
    "USB3.0-Micro-B": "/assets/products/komet/cart/Cart_Cable_USB3.0_Micro-B.webp",
  };
  return imageMap[cableType] || "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp";
}

function SuccessPageInner() {
  const searchParams = useSearchParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [emailSignup, setEmailSignup] = useState(false);
  const hasTrackedOrder = useRef(new Set());

  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  const downloadReceipt = async () => {
    try {
      if (!order) {
        alert("Order not loaded yet. Please wait.");
        return;
      }
      const jsPDF = (await import('jspdf')).default;
      const doc = new jsPDF();
      
      // Load images as base64
      const [logoBase64, cardBase64, ...productBase64s] = await Promise.all([
        getImageBase64(LOGO_PATH).catch(() => null),
        getImageBase64(CARD_LOGOS[getCardType(order?.payment_method_details?.card?.brand)]).catch(() => null),
        ...(order?.customer_products || []).map(item => getImageBase64(getProductImage(item)).catch(() => null))
      ]);

      if (!logoBase64 || !cardBase64 || productBase64s.includes(null)) {
        alert("Failed to load one or more images for the PDF receipt. Please try again later.");
        return;
      }

      // Colors
      const blue = [52, 152, 219];
      const yellow = [255, 221, 51];
      const gray = [100, 100, 100];
      const black = [0, 0, 0];

      // --- Header ---
      // Logo (top left)
      doc.addImage(logoBase64, 'PNG', 15, 12, 38, 14);

      // Order ID (top right)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(...black);
      doc.text(`Order ID: ${shortOrderId(order?.id)}`, 195, 18, { align: 'right' });
      // Status badge
      doc.setFillColor(...yellow);
      doc.roundedRect(155, 22, 40, 10, 2, 2, 'F');
      doc.setTextColor(0,0,0);
      doc.setFontSize(10);
      doc.text('Processing', 175, 29, { align: 'center' });

      // --- Title & Message ---
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(...black);
      doc.text('Your Order Confirmed!', 15, 42);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      doc.text(`Hi ${order?.billing_address?.firstName || ''},`, 15, 50);
      doc.setFontSize(11);
      doc.text('Your order is under processing, we will notify you once it\'s shipped.', 15, 57);

      // --- Info Row ---
      doc.setFontSize(10);
      doc.setTextColor(...gray);
      doc.text('Customer', 15, 68);
      doc.text('Payment', 85, 68);
      doc.text('Shipping Address', 140, 68);
      doc.setTextColor(...black);
      doc.setFont('helvetica', 'normal');
      // Customer
      doc.text(order?.customer_email || '', 15, 73);
      // Payment (card logo + ending)
      doc.addImage(cardBase64, 'PNG', 85, 70, 14, 10);
      const last4 = order?.payment_method_details?.card?.last4 || order?.card_last4 || order?.payment_details?.last4 || '****';
      doc.text(`Ending in ${last4}`, 85, 83);
      // Shipping Address
      const addr = order?.shipping_address;
      let yAddr = 73;
      if (addr) {
        doc.text(`${addr.firstName || ''} ${addr.lastName || ''}`, 140, yAddr);
        yAddr += 5;
        doc.text(addr.address || '', 140, yAddr);
        yAddr += 5;
        doc.text(`${addr.city || ''}, ${addr.state || ''} ${addr.postalCode || ''}`, 140, yAddr);
        yAddr += 5;
        doc.text(`${addr.country || ''}`, 140, yAddr);
        if (addr.phone) {
          yAddr += 5;
          doc.text(addr.phone, 140, yAddr);
        }
      }

      // --- Product List ---
      let y = Math.max(90, yAddr + 8);
      (order?.customer_products || []).forEach((item, idx) => {
        // Product image
        doc.addImage(productBase64s[idx], 'PNG', 15, y - 2, 16, 16);
        // Name
      doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(...black);
        doc.text(getProductName(item), 35, y + 4);
        // Qty (below name)
      doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...gray);
        doc.text(`Qty: ${item.quantity}`, 35, y + 10);
        // Price (right)
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(...black);
        doc.text(`$${(item.unit_price * item.quantity).toFixed(2)}`, 195, y + 4, { align: 'right' });
        y += 22;
      });

      // --- Summary ---
      y += 2;
      doc.setDrawColor(...blue);
      doc.setLineWidth(1.2);
      doc.line(15, y, 195, y);
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(...gray);
      doc.text('Subtotal', 140, y);
      doc.setTextColor(...black);
      doc.text(`$${order?.customer_products?.reduce((t, i) => t + (i.unit_price * i.quantity), 0).toFixed(2)}`, 195, y, { align: 'right' });
      y += 6;
      doc.setTextColor(...gray);
      doc.text('Shipping Fee', 140, y);
      doc.setTextColor(...black);
      const country = order?.shipping_address?.country;
      const shippingRates = { US: 10, CA: 15, AU: 22, NZ: 22, default: 25 };
      const shippingCost = shippingRates[country] || shippingRates.default;
      doc.text(`$${shippingCost.toFixed(2)}`, 195, y, { align: 'right' });
      y += 6;
      doc.setTextColor(...gray);
      doc.text('Discount', 140, y);
      doc.setTextColor(...black);
      doc.text(`$${order?.discount_amount ? order.discount_amount.toFixed(2) : '0.00'}`, 195, y, { align: 'right' });
      y += 8;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(...black);
      doc.text('Total', 140, y);
      doc.text(`$${order?.total_amount.toFixed(2)}`, 195, y, { align: 'right' });
      y += 12;

      // --- Footer ---
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(...gray);
      doc.text('Thank you for shopping with us!', 15, y);
      y += 6;
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...blue);
      doc.text('Team, Lumionix.', 15, y);
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(...gray);
      doc.text('Need help with your purchase?', 15, y);
      doc.setTextColor(...blue);
      doc.text('Contact us', 65, y);
      
      // Save the PDF
      doc.save(`receipt-${shortOrderId(order?.id)}.pdf`);
    } catch (err) {
      alert("Failed to generate PDF receipt. Please try again.");
      console.error("PDF generation error:", err);
    }
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const paymentIntentId = searchParams.get('payment_intent') || searchParams.get('stripe_payment_intent');
        if (!paymentIntentId) {
          throw new Error('No payment intent ID found');
        }
        // Updated: fetch all matching orders, handle 0, 1, or >1 rows
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('stripe_payment_intent', paymentIntentId);
        if (error) throw error;
        if (!data || data.length === 0) throw new Error('Order not found for this payment intent');
        if (data.length > 1) throw new Error('Multiple orders found for this payment intent');
        const parsedOrder = {
          ...data[0],
          shipping_address: JSON.parse(data[0].shipping_address),
          billing_address: JSON.parse(data[0].billing_address),
          customer_products: JSON.parse(data[0].customer_products)
        };
        setOrder(parsedOrder);
        console.log("Success: Full parsed order object:", parsedOrder);
        console.log("Success: Payment details:", parsedOrder.payment_details);

        // Fetch payment details from Stripe if we have the payment intent ID
        if (parsedOrder.stripe_payment_intent) {
          try {
            const paymentDetailsResponse = await fetch('/api/get-payment-details', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                paymentIntentId: parsedOrder.stripe_payment_intent
              })
            });
            
            if (paymentDetailsResponse.ok) {
              const paymentDetails = await paymentDetailsResponse.json();
              console.log("Success: Fetched payment details from Stripe:", paymentDetails);
              
              // Update the order object with payment details
              parsedOrder.payment_method_details = paymentDetails.payment_method_details;
              parsedOrder.card_last4 = paymentDetails.payment_method_details?.card?.last4;
              setOrder({...parsedOrder});
            }
          } catch (error) {
            console.error("Failed to fetch payment details:", error);
          }
        }

        if (typeof window !== "undefined" && !hasTrackedOrder.current.has(parsedOrder.id)) {
          // UTM tracking code
          let utmHistory = [];
          try {
            const utmHistoryRaw = localStorage.getItem("utm_history");
            utmHistory = utmHistoryRaw ? JSON.parse(utmHistoryRaw) : [];
          } catch (e) {
            console.error("Failed to access localStorage:", e);
          }

          for (const params of utmHistory) {
            if (params.utm_source || params.utm_medium || params.utm_campaign) {
              const { error: utmError } = await supabase.from("utm_logs").insert([{
                utm_source: params.utm_source || "",
                utm_content: params.utm_content || "",
                utm_medium: params.utm_medium || "",
                utm_campaign: params.utm_campaign || "",
                ref_tag: params.ref_tag || "",
                order_id: parsedOrder.id,
                timestamp: params.timestamp || new Date().toISOString(),
                original_url: params.original_url || "",
                visit_order: utmHistory.indexOf(params) + 1
              }]);

              if (utmError) {
                console.error("Failed to save UTM parameters to Supabase:", utmError);
              }
            }
          }

          localStorage.removeItem("utm_params");
          localStorage.removeItem("utm_history");

          const lastUtmParams = utmHistory[utmHistory.length - 1] || {};
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "order_placed",
            page_path: window.location.pathname,
            order_id: parsedOrder.id,
            order_value: parsedOrder.total_amount,
            currency: "USD",
            utm_source: lastUtmParams.utm_source || "",
            utm_content: lastUtmParams.utm_content || "",
            utm_medium: lastUtmParams.utm_medium || "",
            utm_campaign: lastUtmParams.utm_campaign || "",
            ref_tag: lastUtmParams.ref_tag || "",
          });
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3498DB] mx-auto mb-4"></div>
          <p className="text-gray-400">Loading your order details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <Link href="/" className="bg-[#3498DB] text-white px-6 py-3 rounded-lg hover:bg-[#2E86C1] transition-colors">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto md:px-0 px-6 py-12 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section - Order Confirmation */}
          <div className="lg:col-span-2">
            {/* Success Header */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Order Confirmed!</h1>
                  <p className="text-gray-400">Thank you for your purchase. Your order has been received.</p>
                </div>
              </div>
              

            </div>

            {/* Order Details */}
            <div className="bg-gray-900/50 rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-200">Order details</h2>
                <button 
                  onClick={downloadReceipt}
                  disabled={!order}
                  className={`bg-[#3498DB] hover:bg-[#2E86C1] text-white px-4 py-2 rounded-lg transition-colors flex items-center text-sm font-medium ${!order ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF receipt
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Order ID</h3>
                    <p className="text-gray-300 font-mono text-sm">{shortOrderId(order?.id)}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Contact information</h3>
                    <p className="text-gray-300">{order?.customer_email}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Shipping address</h3>
                    <div className="text-gray-300 text-sm">
                      <p>{order?.shipping_address?.firstName} {order?.shipping_address?.lastName}</p>
                      <p>{order?.shipping_address?.address}</p>
                      <p>{order?.shipping_address?.city}</p>
                      <p>{order?.shipping_address?.postalCode} {order?.shipping_address?.state}</p>
                      <p>{order?.shipping_address?.country}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Shipping method</h3>
                    <p className="text-gray-300 text-sm">Standard Shipping</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Date</h3>
                    <p className="text-gray-300">{new Date(order?.created_at).toLocaleDateString()}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Payment method</h3>
                    <div className="flex items-center">
                      {(() => {
                        const brand = order?.payment_method_details?.card?.brand;
                        if (brand === 'visa') {
                          return (
                            <div className="w-8 h-5 bg-blue-600 rounded-sm mr-2 flex items-center justify-center">
                              <span className="text-white text-xs font-bold">V</span>
                            </div>
                          );
                        } else if (brand === 'mastercard') {
                          return (
                            <div className="w-8 h-5 bg-red-500 rounded-sm mr-2 flex items-center justify-center">
                              <span className="text-white text-xs font-bold">M</span>
                            </div>
                          );
                        } else if (brand === 'amex') {
                          return (
                            <div className="w-8 h-5 bg-green-600 rounded-sm mr-2 flex items-center justify-center">
                              <span className="text-white text-xs font-bold">A</span>
                            </div>
                          );
                        } else {
                          return (
                            <div className="w-8 h-5 bg-gray-600 rounded-sm mr-2 flex items-center justify-center">
                              <span className="text-white text-xs font-bold">C</span>
                            </div>
                          );
                        }
                      })()}
                      <span className="text-gray-300 text-sm">
                        ending with {(() => {
                          console.log("Success: Getting card last4 - payment_details:", order?.payment_details);
                          console.log("Success: payment_method_details:", order?.payment_method_details);
                          console.log("Success: card_last4:", order?.card_last4);
                          
                          // Try different possible locations for card details
                          return order?.payment_method_details?.card?.last4 ||
                                 order?.card_last4 ||
                                 order?.payment_details?.last4 || 
                                 order?.last4 ||
                                 '****';
                        })()} — ${order?.total_amount.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Billing address</h3>
                    <div className="text-gray-300 text-sm">
                      <p>{order?.billing_address?.firstName} {order?.billing_address?.lastName}</p>
                      <p>{order?.billing_address?.address}</p>
                      <p>{order?.billing_address?.city}</p>
                      <p>{order?.billing_address?.postalCode} {order?.billing_address?.state}</p>
                      <p>{order?.billing_address?.country}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 space-y-4">
              {/* <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="emailSignup" 
                  checked={emailSignup}
                  onChange={(e) => setEmailSignup(e.target.checked)}
                  className="mr-3 rounded border-gray-600 bg-gray-800 text-[#3498DB] focus:ring-[#3498DB] focus:ring-offset-gray-900"
                />
                <label htmlFor="emailSignup" className="text-gray-300 flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  Email me with news and offers
                </label>
              </div> */}

<div className="flex items-center justify-start">
              <input type="checkbox" 
                  id="emailSignup" 
                  checked={emailSignup}
                  onChange={(e) => setEmailSignup(e.target.checked)} className="mr-2 accent-[#3498DB] w-4 h-4 border-teal-500 rounded-sm cursor-pointer" />
              <label htmlFor="emailSignup" className="text-sm text-white cursor-pointer flex">
              <Mail className="w-4 h-4 mt-[2px] mr-1" />
                Email me with news and offers
              </label>
            </div>

              <div className="flex justify-between items-center pt-4">
                <Link href="/contact" className="text-gray-400 hover:text-[#3498DB] transition-colors flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Need help? Contact us
                </Link>
                
                <Link 
                  href="/products/komet"
                  className="bg-[#3498DB] text-white px-6 py-3 rounded-lg hover:bg-[#2E86C1] transition-colors font-medium"
                >
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Right Section - Order Summary */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {console.log("Success: All customer products:", order?.customer_products)}
              {/* KOMET Products */}
               {order?.customer_products
                 .filter((item) => {
                   console.log("Success: Filtering KOMET products - item:", item);
                   console.log("Success: handle !== camera-cable:", item.handle !== "camera-cable");
                   return item.handle !== "camera-cable";
                 })
                 .map((item, index) => (
                   <div key={index} className="bg-gray-900/50 rounded-lg p-4">
                     <div className="flex items-start space-x-4">
                       <div className="relative">
                         <Image
                           src={item.variant_title === 'Trigger'
                             ? '/assets/products/komet/cart/Cart_Trigger_1.webp'
                             : item.variant_title === 'Receiver'
                               ? '/assets/products/komet/cart/Cart_Receiver_1.webp'
                               : `/assets/products/komet/cart/Cart_Bundle_${item.variant_title}.webp`}
                           alt={getProductName(item)}
                           width={60}
                           height={60}
                           className="rounded-lg object-contain bg-gray-800 p-2"
                           unoptimized
                         />
                         <div className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">
                           {item.quantity}
                         </div>
                       </div>
                       <div className="flex-1">
                         <span className="font-normal text-white text-sm">
                           {getProductName(item)}
                         </span>
                         <p className="text-xs text-gray-400 mt-1">
                           {item.metadata?.cables?.length > 0
                             ? `+ ${item.metadata.cables.length} additional cables`
                             : ""}
                         </p>
                         <p className="font-nomral text-white mt-2">
                           ${(item.unit_price * item.quantity).toFixed(2)}
                         </p>
                       </div>
                     </div>
                   </div>
                 ))}
               {/* Camera Cables */}
               {order?.customer_products
                 .filter((item) => {
                   console.log("Success: Filtering cables - item:", item);
                   console.log("Success: handle === camera-cable:", item.handle === "camera-cable");
                   return item.handle === "camera-cable";
                 })
                 .map((cable, index) => (
                   <div key={`cable-${index}`} className="bg-gray-900/50 rounded-lg p-4">
                     <div className="flex items-start space-x-4">
                       <div className="relative w-[60px] h-[60px] overflow-hidden rounded-lg bg-gray-800">
                         <Image
                           src={getCableImage(cable)}
                           alt={getCableName(cable)}
                           fill
                           className="object-contain p-2"
                           unoptimized
                         />
                         <div className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">
                           {cable.quantity}
                         </div>
                       </div>
                       <div className="flex-1">
                         <span className="font-normal text-white text-sm">
                           {getCableName(cable)}
                         </span>
                         <p className="text-xs text-gray-400 mt-1">
                           {cable.metadata?.brand} {cable.metadata?.model}
                         </p>
                         <p className="font-normal text-white mt-2">
                           ${(cable.unit_price * cable.quantity).toFixed(2)}
                         </p>
                       </div>
                     </div>
                   </div>
                 ))}

              {/* Order Summary */}
              <div className="bg-gray-900/50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">${(() => {
                    // Calculate subtotal from customer products
                    const productTotal = order?.customer_products?.reduce((total, item) => {
                      return total + (item.unit_price * item.quantity);
                    }, 0) || 0;
                    return productTotal.toFixed(2);
                  })()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 flex items-center">
                    Shipping
                    <svg className="w-4 h-4 ml-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <span className="text-white">${(() => {
                    // Calculate shipping cost based on country
                    const country = order?.shipping_address?.country;
                    const shippingRates = {
                      US: 10,
                      CA: 15,
                      AU: 22,
                      NZ: 22,
                      default: 25
                    };
                    const shippingCost = shippingRates[country] || shippingRates.default;
                    return shippingCost.toFixed(2);
                  })()}</span>
                </div>
                {order?.discount_amount && order?.discount_amount > 1 && (
                  <div className="flex justify-between text-sm">
                    {/* <span className="text-green-400">
                      Discount {order?.discount_code && (
                        <span className="text-xs text-gray-400 ml-1">{order.discount_code}</span>
                      )}
                    </span> */}
                    <span className="text-green-400">-${order.discount_amount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-700 pt-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-white">Total</p>
                      <p className="text-xs text-gray-400">(all taxes & import duties included)</p>
                    </div>
                    <div className="text-right">
                      <span className="ml-1 font-bold text-lg text-white">
                        ${order?.total_amount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPageWrapper() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <SuccessPageInner />
      </Suspense>
    </PageWrapper>
  );
}