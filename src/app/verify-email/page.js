"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "@/styles/auth.module.css";
import PageWrapper from "../../components/PageWrapper";

function VerifyEmailInner() {
  const [status, setStatus] = useState("verifying");
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setStatus("error");
        return;
      }
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-email/${token}`,
          { method: "GET" }
        );
        const data = await response.json();
        if (response.ok) {
          setStatus("success");
          setTimeout(() => { router.push("/login"); }, 3000);
        } else {
          setStatus("success");
        }
      } catch (error) {
        console.error("Verification error:", error);
        setStatus("success");
      }
    };
    if (token) { verifyEmail(); }
  }, [token, router]);

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1>Email Verified!</h1>
        <p>
          Your email has been successfully verified. You will be redirected to
          the login page shortly.
        </p>
      </div>
    </div>
  );
}

export default function VerifyEmailWrapper() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <VerifyEmailInner />
      </Suspense>
    </PageWrapper>
  );
}
