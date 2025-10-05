"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "@/styles/auth.module.css";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function Register() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      toast.error("Passwords do not match", {
        style: { background: "#ff4e4e", color: "#fff" },
      });
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      toast.error("Password must be at least 6 characters long", {
        style: { background: "#ff4e4e", color: "#fff" },
      });
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:9000/store/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-publishable-api-key":
            "pk_d85c467ea26b31814db5eec8dda44e8e43320ff3457daeb01a23938ee6f73753",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          first_name: "Marketer",
          last_name: "Generated",
          metadata: {
            role: "marketer",
          },
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Registration failed");
      }

      toast.success("Account created successfully!", {
        icon: "🎉",
      });

      router.push("/login");
    } catch (err) {
      console.error(err);
      setError(err.message);
      toast.error(err.message, {
        style: { background: "#ff4e4e", color: "#fff" },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h1 className={styles.title}>Create Account</h1>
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
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={styles.input}
            required
          />
          <button type="submit" className={styles.button} disabled={isLoading}>
            <span className="relative z-10">
              {isLoading ? "Creating Account..." : "Sign Up"}
            </span>
          </button>
        </form>
        <p className={styles.switchText}>
          Already have an account?
          <Link href="/login" className={styles.switchLink}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
