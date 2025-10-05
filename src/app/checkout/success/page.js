"use client";

import { useEffect, useState, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Check, Mail, HelpCircle } from 'lucide-react';
import PageWrapper from "../../../components/PageWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { generateReceiptHTML } from "../../../components/ReceiptTemplate";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Utility to get a short order ID (first 8 chars, fallback to '--------')
function shortOrderId(id) {
  return id ? id.substring(0, 8).toUpperCase() : '--------';
}

// Utility to generate short reference from payment intent ID
function generateShortRef(paymentIntentId) {
  return paymentIntentId ? paymentIntentId.substring(3, 11).toUpperCase() : '';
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
  americanexpress: '/assets/payment/amex.svg', // Alternative name for Amex
  'american express': '/assets/payment/amex.svg', // Another alternative
};

function getProductImage(item) {
  if (item.product_handle === 'camera-cable') {
    return getCableImage(item);
  }
  return PRODUCT_IMAGE_MAP[item.variant_title] || PRODUCT_IMAGE_MAP['Basic'];
}

const getProductName = (item) => {
  if (item.product_handle === 'camera-cable') {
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
  
  console.log("Cable image lookup:", {
    cableType,
    metadata: item.metadata,
    mappedImage: imageMap[cableType],
    fallbackImage: "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp"
  });
  
  return imageMap[cableType] || "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp";
}

function SuccessPageInner() {
  const searchParams = useSearchParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [emailSignup, setEmailSignup] = useState(false);
  const [isMobileOrderSummaryExpanded, setIsMobileOrderSummaryExpanded] = useState(false);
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

  // BACKUP: Original jsPDF implementation
const downloadReceiptOld = async () => {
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

    // NEW: HTML-based receipt with html2pdf.js - Pixel Perfect Design
  const downloadReceipt = async () => {
    try {
      if (!order) {
        alert("Order not loaded yet. Please wait.");
        return;
      }

      // Dynamically import html2pdf.js with proper error handling
      let html2pdf;
      try {
        const html2pdfModule = await import('html2pdf.js');
        html2pdf = html2pdfModule.default || html2pdfModule;
      } catch (importError) {
        console.error("Failed to import html2pdf.js:", importError);
        alert("PDF generation library not available. Please try again later.");
        return;
      }

      // Create the receipt HTML element using the template
      const receiptElement = document.createElement('div');
      receiptElement.innerHTML = generateReceiptHTML(order, shortOrderId, getProductName, getProductImage);

      // Configure html2pdf options for high-quality output
      const opt = {
        margin: [0, 0, 0, 0],
        filename: `receipt-${shortOrderId(order?.id)}.pdf`,
        image: { type: 'jpeg', quality: 1.0 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          letterRendering: true
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait',
          compress: true
        }
      };

      // Generate and download PDF
      await html2pdf().set(opt).from(receiptElement).save();
      
    } catch (err) {
      console.error("PDF generation error:", err);
      console.log("Falling back to original jsPDF method...");
      
      // Fallback to original jsPDF method
      try {
        await downloadReceiptOld();
      } catch (fallbackErr) {
        console.error("Fallback PDF generation also failed:", fallbackErr);
        alert("Failed to generate PDF receipt. Please try again.");
      }
    }
  };

  useEffect(() => {
    const fetchOrder = async (retryCount = 0) => {
      try {
        const shortRef = searchParams.get('o_id');
        const paymentIntentId = searchParams.get('payment_intent') || searchParams.get('stripe_payment_intent');
        
        console.log('🔍 Short Reference:', shortRef);
        console.log('🔍 Payment Intent ID:', paymentIntentId);
        
        if (!shortRef && !paymentIntentId) {
          throw new Error('No payment reference found');
        }
        
        let query = supabase.from('orders').select('*');
        
        if (shortRef) {
          // Search for orders where the payment intent ID contains the short reference
          // This works because we extract the short ref from the middle of the payment intent ID
          query = query.ilike('stripe_payment_intent', `%${shortRef}%`);
        } else {
          // Fallback to exact payment intent ID match
          query = query.eq('stripe_payment_intent', paymentIntentId);
        }
        
        // Updated: fetch all matching orders, handle 0, 1, or >1 rows
        const { data, error } = await query;
          
        if (error) {
          console.error('❌ Supabase error:', error);
          throw error;
        }
        
        console.log('📊 Found orders:', data?.length || 0);
        
        if (!data || data.length === 0) {
          if (retryCount < 3) {
            console.log(`🔄 Order not found, retrying in 2 seconds... (attempt ${retryCount + 1}/3)`);
            setTimeout(() => fetchOrder(retryCount + 1), 2000);
            return;
          }
          throw new Error('Order not found for this payment reference');
        }
        
        if (data.length > 1) {
          console.error('❌ Multiple orders found:', data);
          throw new Error('Multiple orders found for this payment reference');
        }
        const parsedOrder = {
          ...data[0],
          shipping_address: JSON.parse(data[0].shipping_address),
          billing_address: JSON.parse(data[0].billing_address),
          customer_products: JSON.parse(data[0].customer_products)
        };
        setOrder(parsedOrder);
        console.log("Success: Full parsed order object:", parsedOrder);
        console.log("Success: Payment details:", parsedOrder.payment_details);
        console.log("🔍 Discount data in order:", {
          discount_amount: parsedOrder.discount_amount,
          discount_code: parsedOrder.discount_code,
          discount_type: parsedOrder.discount_type,
          discount_value: parsedOrder.discount_value,
        });
        
        // Debug discount display logic
        console.log("🔍 Discount display conditions:", {
          hasDiscountAmount: !!parsedOrder.discount_amount,
          discountAmountValue: parsedOrder.discount_amount,
          discountAmountGreaterThanZero: parsedOrder.discount_amount > 0,
          hasDiscountCode: !!parsedOrder.discount_code,
          willShowDiscount: parsedOrder.discount_amount && parsedOrder.discount_amount > 0
        });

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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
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
  <div className="max-w-5xl mx-auto px-4 py-12 mt-14">
    <div className=" flex flex-col md:flex-row gap-16 relative">
    {/* Left Section - Order Confirmation */}
    <div className="flex-[1.3]">
      {/* Success Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
            <Check className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold">Order Confirmed!</h1>
            <p className="text-gray-400">Thank you for your purchase. Your order has been received.</p>
          </div>
        </div>
        

      </div>

      {/* Order Details */}
      <div className="bg-[#0D0D0D] rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
          <h2 className="text-lg font-semibold text-gray-200">Order details</h2>
                {/* <button 
            onClick={downloadReceipt}
            disabled={!order}
            className={`bg-[#3498DB] hover:bg-[#2E86C1] text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center text-sm font-medium w-full sm:w-auto ${!order ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Download className="w-4 h-4 mr-2" />
            Receipt
                </button> */}

                <h2 className="text-lg font-semibold text-gray-200 mr-[50px]">
                Status: 
                <span className="text-yellow-300"> Processing</span>
                </h2>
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
                      {order?.shipping_address?.company && (
                        <p>{order?.shipping_address?.company}</p>
                      )}
                <p>{order?.shipping_address?.address}</p>
                {order?.shipping_address?.apartment && (
                  <p>{order?.shipping_address?.apartment}</p>
                )}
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
         console.log("Payment method brand:", brand);
         console.log("Available PAYMENT_ICONS keys:", Object.keys(PAYMENT_ICONS));
         
         // Normalize brand name to lowercase for matching
         const normalizedBrand = brand?.toLowerCase();
         
         // Try exact match first
         let iconPath = PAYMENT_ICONS[normalizedBrand];
         
         // If no exact match, try partial matching
         if (!iconPath && normalizedBrand) {
           if (normalizedBrand.includes('visa')) {
             iconPath = PAYMENT_ICONS.visa;
           } else if (normalizedBrand.includes('master')) {
             iconPath = PAYMENT_ICONS.mastercard;
           } else if (normalizedBrand.includes('amex') || normalizedBrand.includes('american')) {
             iconPath = PAYMENT_ICONS.amex;
           }
         }
         
         console.log("Normalized brand:", normalizedBrand);
         console.log("Icon path found:", iconPath);
         
         if (iconPath) {
           return (
             <div className="w-8 h-5 mr-2">
               <Image
                 src={iconPath}
                 alt={`${brand} card`}
                 width={32}
                 height={20}
                 className="w-full h-full object-contain"
                 unoptimized
               />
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
                  })()}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-2">Billing address</h3>
              <div className="text-gray-300 text-sm">
                <p>{order?.billing_address?.firstName} {order?.billing_address?.lastName}</p>
                      {order?.billing_address?.company && (
                        <p>{order?.billing_address?.company}</p>
                      )}
                <p>{order?.billing_address?.address}</p>
                {order?.billing_address?.apartment && (
                  <p>{order?.billing_address?.apartment}</p>
                )}
                <p>{order?.billing_address?.city}</p>
                <p>{order?.billing_address?.postalCode} {order?.billing_address?.state}</p>
                <p>{order?.billing_address?.country}</p>
              </div>
            </div>
          </div>
        </div>
      </div>


    {/* Mobile Order Summary - Only visible on mobile */}
  <div className="lg:hidden mt-8 px-[-20px]">
   <div className="p-4">
     {/* Order Summary Header with Show/Hide Toggle */}
     <div className="mb-6">
       <div className="flex items-center justify-between">
       <h2 className="text-lg font-semibold text-gray-200">Order Summary</h2>

         <button
           onClick={() => setIsMobileOrderSummaryExpanded(!isMobileOrderSummaryExpanded)}
           className="flex items-center gap-1 text-[#3498DB] hover:text-white transition-colors"
         >
           <span className="text-sm font-medium">
             {isMobileOrderSummaryExpanded ? "Hide" : "Show"}
           </span>
           <svg
             className={`w-4 h-4 transition-transform duration-200 ${
               isMobileOrderSummaryExpanded ? "rotate-180" : ""
             }`}
             fill="none"
             viewBox="0 0 24 24"
             stroke="currentColor"
           >
             <path
               strokeLinecap="round"
               strokeLinejoin="round"
               strokeWidth={2}
               d="M19 9l-7 7-7-7"
             />
           </svg>
         </button>
       </div>
     </div>

     {/* Product Items - Collapsible */}
     <AnimatePresence initial={false}>
       {isMobileOrderSummaryExpanded && (
         <motion.div 
           className="space-y-4 mb-6"
           initial={{ opacity: 0, y: -10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ 
             duration: 0.3, 
             ease: [0.4, 0, 0.2, 1]
           }}
         >
           {/* KOMET Products */}
                 {order?.customer_products
             .filter((item) => item.product_handle !== "camera-cable")
             .map((item, index) => (
               <div
                 key={index}
                 className="flex items-center space-x-3"
               >
                 <div className="relative">
                   <Image
                     src={item.variant_title === 'Trigger'
                       ? '/assets/products/komet/cart/Cart_Trigger_1.webp'
                       : item.variant_title === 'Receiver'
                         ? '/assets/products/komet/cart/Cart_Receiver_1.webp'
                         : `/assets/products/komet/cart/Cart_Bundle_${item.variant_title}.webp`}
                     alt={getProductName(item)}
                     width={64}
                     height={64}
                     className="rounded-lg"
                     unoptimized
                   />
                   <div className="absolute -top-2 -right-2 z-20 w-5 h-5 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center text-xs border-white shadow-lg">
                     {item.quantity}
                   </div>
                 </div>
                 <div className="flex-1">
                   <h5 className="text-sm font-medium text-white">
                     {getProductName(item)}
                   </h5>
                   <p className="text-sm text-gray-400">
                     {item.metadata?.cables?.length > 0
                       ? `+ ${item.metadata.cables.length} additional cables`
                       : ""}
                   </p>
                   <p className="font-medium mt-1 text-white">
                     ${(item.unit_price * item.quantity).toFixed(2)}
                   </p>
                 </div>
               </div>
             ))}

           {/* Camera Cables */}
                 {order?.customer_products
             .filter((item) => item.product_handle === "camera-cable")
             .map((cable, index) => (
               <div
                 key={`cable-${index}`}
                 className="flex items-center space-x-3"
               >
                 <div className="relative w-16 h-16 rounded-lg bg-[#0D0D0D]">
                   <Image
                     src={getCableImage(cable)}
                     alt={getCableName(cable)}
                     fill
                     className="object-contain p-1"
                     unoptimized
                   />
                   <div className="absolute -top-2 -right-2 z-20 w-5 h-5 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center text-xs border-white shadow-lg">
                     {cable.quantity || 1}
                   </div>
                 </div>
                 <div className="flex-1">
                         <span className="font-normal md:font-normal text-sm text-white">
                     {getCableName(cable)}
                         </span>
                   <p className="text-sm text-gray-400">
                     {cable.metadata?.brand} {cable.metadata?.model}
                   </p>
                         <p className="font-normal mt-1 text-white">
                     ${(cable.unit_price * cable.quantity).toFixed(2)}
                   </p>
                 </div>
               </div>
             ))}
         </motion.div>
       )}
     </AnimatePresence>

     {/* Order Summary Totals */}
     <div className="space-y-3 text-sm">
       <div className="flex justify-between">
         <span className="text-white">Subtotal</span>
         <span className="text-white">${(() => {
                 const productTotal = order?.customer_products?.reduce((total, item) => {
             return total + (item.unit_price * item.quantity);
           }, 0) || 0;
           return productTotal.toFixed(2);
         })()}</span>
       </div>
       <div className="flex justify-between">
         <div className="flex items-center">
           <span className="text-white">Shipping</span>
           <button className="ml-1 text-gray-400 hover:text-white">
             <svg
               className="w-4 h-4"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24"
             >
               <path
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 strokeWidth="2"
                 d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
               />
             </svg>
           </button>
         </div>
         <span className="text-white">${(() => {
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
             {(() => {
               console.log("🔍 Desktop discount check:", {
                 orderExists: !!order,
                 discountAmount: order?.discount_amount,
                 discountCode: order?.discount_code,
                 condition: order?.discount_amount && order?.discount_amount > 0
               });
               return order?.discount_amount && order?.discount_amount > 0;
             })() && (
         <div className="flex justify-between text-green-400">
           <span>
             Discount{" "}
                   {/* {order?.discount_code && (
               <span className="ml-1 text-xs text-gray-400">
                 {order.discount_code}
               </span>
                   )} */}
           </span>
           <span>-${order.discount_amount.toFixed(2)}</span>
         </div>
       )}
       <div className="pt-3 border-t border-gray-600">
         <div className="flex justify-between items-center">
           <div>
             <p className="font-semibold text-lg text-white">Total</p>
             <p className="text-xs text-gray-400">
               (all taxes & import duties included)
             </p>
           </div>
           <div className="text-right">
             <span className="text-xs text-gray-400">USD</span>
             <span className="ml-1 font-semibold text-lg text-white">
               ${order?.total_amount.toFixed(2)}
             </span>
           </div>
         </div>
       </div>
     </div>
   </div>
 </div>

      {/* Bottom Actions */}
      <div className="mt-8 space-y-4 px-4">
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

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-4 gap-4">
          <Link href="/contact" className="text-gray-400 hover:text-[#3498DB] transition-colors flex items-center justify-center sm:justify-start">
            <HelpCircle className="w-4 h-4 mr-2" />
            Need help? Contact us
          </Link>
          
                {/* <Link 
            href="/products/komet"
            className="bg-[#3498DB] text-white px-6 py-3 rounded-lg hover:bg-[#2E86C1] transition-colors font-medium text-center w-full sm:w-auto"
                >
                  Continue shopping
                </Link> */}

                <button 
                  onClick={downloadReceipt}
                  disabled={!order}
                  className={`bg-[#0D0D0D] hover:bg-[#0D0D0D]/50 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center text-sm font-medium w-full sm:w-auto ${!order ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Receipt
                </button>
              </div>

              <div className="flex items-center justify-start">
              <Link 
                  href="/products/komet"
                  className="bg-[#3498DB] text-white px-6 py-3 rounded-lg hover:bg-[#2E86C1] transition-colors font-medium text-center w-full"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>

    {/* Right Section - Order Summary */}
    <div className="flex-1 hidden md:block sticky top-20 h-fit">
      <div className="space-y-4">
        {console.log("Success: All customer products:", order?.customer_products)}
                             {/* KOMET Products */}
               {order?.customer_products
                 .filter((item) => {
                   console.log("Success: Filtering KOMET products - item:", item);
                   console.log("Success: product_handle !== camera-cable:", item.product_handle !== "camera-cable");
                   return item.product_handle !== "camera-cable";
                 })
           .map((item, index) => (
             <div key={index} className="bg-[#0D0D0D] rounded-lg p-4">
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
                                             <div className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold z-10">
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
                         <p className="font-normal text-white mt-2">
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
             console.log("Success: product_handle === camera-cable:", item.product_handle === "camera-cable");
             console.log("Success: handle === camera-cable:", item.handle === "camera-cable");
             return item.product_handle === "camera-cable";
           })
           .map((cable, index) => {
             console.log("Success: Rendering cable:", cable);
             console.log("Success: Cable quantity:", cable.quantity);
             return (
               <div key={`cable-${index}`} className="bg-[#0D0D0D] rounded-lg p-4">
                 <div className="flex items-start space-x-4">
                   <div className="relative w-[60px] h-[60px] rounded-lg bg-gray-800">
                     <Image
                       src={getCableImage(cable)}
                       alt={getCableName(cable)}
                       fill
                       className="object-contain p-2"
                       unoptimized
                     />
                     <div className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md z-10">
                       {cable.quantity || 1}
                     </div>
                   </div>
                   <div className="flex-1">
                           <h3 className="font-normal text-white text-sm">
                       {getCableName(cable)}
                     </h3>
                     <p className="text-xs text-gray-400 mt-1">
                       {cable.metadata?.brand} {cable.metadata?.model}
                     </p>
                           <p className="font-normal text-white mt-2">
                       ${(cable.unit_price * cable.quantity).toFixed(2)}
                     </p>
                   </div>
                 </div>
               </div>
             );
           })}

        {/* Order Summary */}
        <div className="bg-[#0D0D0D] rounded-lg p-4 space-y-3">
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
                {(() => {
                  console.log("🔍 Mobile discount check:", {
                    orderExists: !!order,
                    discountAmount: order?.discount_amount,
                    discountCode: order?.discount_code,
                  });
                  return order?.discount_amount && order?.discount_amount > 0;
                })() && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400">
                      Discount 
                      {/* {order?.discount_code && (
                        <span className="text-xs text-gray-400 ml-1">{order.discount_code}</span>
                      )} */}
                </span>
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
