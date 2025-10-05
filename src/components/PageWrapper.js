"use client";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import AuthGuard from "./AuthGuard";
import ClientLayout from "./ClientLayout";
import { Toaster } from "react-hot-toast";

export default function PageWrapper({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <AuthGuard>
          <ClientLayout>{children}</ClientLayout>
          <Toaster position="top-right" />
        </AuthGuard>
      </CartProvider>
    </AuthProvider>
  );
} 