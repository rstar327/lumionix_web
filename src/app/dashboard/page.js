"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
  FiEdit2,
  FiCheck,
  FiX,
  FiActivity,
  FiClock,
  FiMapPin,
  FiPhone,
  FiMail,
  FiUser,
} from "react-icons/fi";
import OrderHistory from "@/components/OrderHistory";
import PageWrapper from "../../components/PageWrapper";

function DashboardInner() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    postal_code: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const data = await response.json();

      if (data.success) {
        setProfile(data.data);
        setFormData({
          first_name: data.data.first_name || "",
          last_name: data.data.last_name || "",
          phone: data.data.phone || "",
          address: data.data.address || "",
          city: data.data.city || "",
          country: data.data.country || "",
          postal_code: data.data.postal_code || "",
        });
      }
    } catch (err) {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();
      if (data.success) {
        setProfile(data.data);
        setIsEditing(false);
      }
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="w-8 h-8 border-4 rounded-full border-primary border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black">
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-black to-[#4299ff]/10">
        <div className="fixed inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-[150px] animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 px-4 py-24 min-h-screen">
          <div className="mx-auto mb-12 max-w-7xl">
            <div className="flex flex-col items-start justify-between gap-6 mb-8 md:flex-row md:items-center">
              <div>
                <h1 className="mb-2 text-4xl font-bold text-white">
                  {profile?.first_name
                    ? `Welcome back, ${profile.first_name}!`
                    : "Welcome back!"}
                </h1>
                <p className="text-gray-400">
                  Manage your profile and settings
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center max-w-3xl gap-6 mx-auto md:flex-row">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full md:w-[300px] p-6 border rounded-2xl bg-white/5 border-white/10 backdrop-blur-sm relative group hover:bg-white/10 transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      profile?.email_verified
                        ? "bg-green-500/20"
                        : "bg-yellow-500/20"
                    }`}
                  >
                    <FiMail
                      className={`w-6 h-6 ${
                        profile?.email_verified
                          ? "text-green-500"
                          : "text-yellow-500"
                      }`}
                    />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email Status</p>
                    <p
                      className={`text-xl font-semibold ${
                        profile?.email_verified
                          ? "text-green-400"
                          : "text-yellow-400"
                      }`}
                    >
                      {profile?.email_verified ? "Verified" : "Unverified"}
                    </p>
                  </div>
                </div>
                {!profile?.email_verified && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 mt-4 border rounded-lg bg-yellow-500/10 border-yellow-500/20"
                  >
                    <p className="flex items-center gap-2 text-sm text-yellow-200">
                      <FiMail className="w-4 h-4" />
                      Please check your email for verification link
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden border rounded-2xl bg-white/5 border-white/10 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-xl font-semibold text-white">
                  Profile Information
                </h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(!isEditing)}
                  className="p-2 transition-colors rounded-lg bg-primary/20 hover:bg-primary/30"
                >
                  {isEditing ? (
                    <FiX className="w-5 h-5 text-primary" />
                  ) : (
                    <FiEdit2 className="w-5 h-5 text-primary" />
                  )}
                </motion.button>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        First Name
                      </label>
                      <div className="relative mt-2">
                        <FiUser className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                        <input
                          type="text"
                          name="first_name"
                          value={formData.first_name}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        Last Name
                      </label>
                      <div className="relative mt-2">
                        <FiUser className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                        <input
                          type="text"
                          name="last_name"
                          value={formData.last_name}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        Phone
                      </label>
                      <div className="relative mt-2">
                        <FiPhone className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        Address
                      </label>
                      <div className="relative mt-2">
                        <FiMapPin className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        City
                      </label>
                      <div className="relative mt-2">
                        <FiMapPin className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-400">
                          Country
                        </label>
                        <div className="relative mt-2">
                          <FiMapPin className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                          <input
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-400">
                          Postal Code
                        </label>
                        <div className="relative mt-2">
                          <FiMapPin className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                          <input
                            type="text"
                            name="postal_code"
                            value={formData.postal_code}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className="w-full py-2 pl-10 pr-4 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-end mt-8"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="relative px-6 py-2 overflow-hidden font-semibold text-white transition-all duration-300 rounded-lg bg-primary hover:bg-primary/90 group"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <FiCheck className="w-5 h-5" />
                        Save Changes
                      </span>
                      <div className="absolute inset-0 transition-transform duration-500 -translate-x-full bg-gradient-to-r from-white/20 to-transparent group-hover:translate-x-full"></div>
                    </motion.button>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function Dashboard() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <DashboardInner />
      </Suspense>
    </PageWrapper>
  );
}
