"use client";

import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import AuthGuard from "../components/AuthGuard";
import ClientLayout from "./ClientLayout";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { Suspense } from "react";

function ClientWrapperInner({ children }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const utm_source = searchParams.get("utm_source");
      const utm_content = searchParams.get("utm_content");
      const utm_medium = searchParams.get("utm_medium");
      const utm_campaign = searchParams.get("utm_campaign");
      const ref_tag = searchParams.get("ref_tag");

      // If any UTM parameter is present in the URL, update the stored values
      if (utm_source || utm_content || utm_medium || utm_campaign || ref_tag) {
        const utmParams = {
          utm_source: utm_source || "",
          utm_content: utm_content || "",
          utm_medium: utm_medium || "",
          utm_campaign: utm_campaign || "",
          ref_tag: ref_tag || "",
          original_url: window.location.href,
          timestamp: new Date().toISOString()
        };

        try {
          // Get existing history
          const utmHistory = JSON.parse(localStorage.getItem("utm_history") || "[]");
          
          // Check if this exact combination already exists
          const isDuplicate = utmHistory.some(params => 
            params.utm_source === utmParams.utm_source &&
            params.utm_medium === utmParams.utm_medium &&
            params.utm_campaign === utmParams.utm_campaign &&
            params.utm_content === utmParams.utm_content
          );

          if (!isDuplicate) {
            // Add new params to history
            utmHistory.push(utmParams);
            localStorage.setItem("utm_history", JSON.stringify(utmHistory));
            console.log("Added new UTM params to history:", utmParams);
          } else {
            console.log("Skipping duplicate UTM params");
          }

          // Always update current UTM params
          localStorage.setItem("utm_params", JSON.stringify(utmParams));
          setCookie("utm_params", JSON.stringify(utmParams), 30);
        } catch (e) {
          console.error("Failed to save utm_params:", e);
        }
      }
    }
  }, [searchParams, pathname]);

  function setCookie(name, value, days) {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
  }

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

  useEffect(() => {
    console.log("this is running for every page load");
    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData,
      });
    };

    // Track checkout clicks
    const handleCheckoutClick = (e) => {
      if (e.target.closest('[data-track="checkout"]')) {
        let utmParams = {};
        try {
          const utmParamsRaw = localStorage.getItem("utm_params");
          utmParams = utmParamsRaw ? JSON.parse(utmParamsRaw) : {};
          console.log("Retrieved utm_params for checkout_click:", utmParams);
        } catch (e) {
          console.error("Failed to access localStorage in ClientWrapper:", e);
        }
        trackEvent("checkout_click", {
          page_path: window.location.pathname,
          utm_source: utmParams.utm_source || "",
          utm_content: utmParams.utm_content || "",
          utm_medium: utmParams.utm_medium || "",
          utm_campaign: utmParams.utm_campaign || "",
          ref_tag: utmParams.ref_tag || "",
        });
        console.log("Pushed checkout_click to dataLayer:", window.dataLayer[window.dataLayer.length - 1]);
      }
    };

    // Add event listeners
    document.addEventListener("click", handleCheckoutClick);

    // Cleanup event listeners on unmount
    return () => {
      document.removeEventListener("click", handleCheckoutClick);
    };
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <AuthGuard>
          <ClientLayout>{children}</ClientLayout>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 5000,
              style: {
                background: "#0070f3",
                color: "#fff",
                padding: "16px",
                borderRadius: "10px",
                fontSize: "14px",
                boxShadow: "0 4px 12px rgba(0, 118, 255, 0.2)",
              },
              success: {
                iconTheme: {
                  primary: "#fff",
                  secondary: "#0070f3",
                },
              },
            }}
          />
        </AuthGuard>
      </CartProvider>
    </AuthProvider>
  );
}

export default function ClientWrapper(props) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ClientWrapperInner {...props} />
    </Suspense>
  );
}
