"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "@/styles/auth.module.css";
import toast from "react-hot-toast";
import { Suspense } from 'react';
import PageWrapper from "../../components/PageWrapper";

function LoginInner() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/auth/user/emailpass`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      if (!res.ok) {
        const { message } = await res.json();
        throw new Error(message || "Login failed");
      }

      toast.success("Welcome back! Successfully signed in.", {
        icon: "👋",
      });

      router.push("/utm-tracking");
    } catch (err) {
      setError(err.message);
      toast.error(err.message, {
        style: {
          background: "#ff4e4e",
          color: "#fff",
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h1 className={styles.title}>Welcome Back</h1>
        {error && <div className={styles.errorMessage}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className={styles.input}
            required
          />
          <button type="submit" className={styles.button} disabled={isLoading}>
            <span className="relative z-10">
              {isLoading ? "Signing in..." : "Sign In"}
            </span>
          </button>
        </form>
        <p className={styles.switchText}>
          Don't have an account?
          <Link href="/register" className={styles.switchLink}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <LoginInner />
      </Suspense>
    </PageWrapper>
  );
}
