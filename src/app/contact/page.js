"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BsLightningCharge, BsEnvelope } from "react-icons/bs";
import toast from "react-hot-toast";
import Footer from "../../components/Footer";
import PageWrapper from "../../components/PageWrapper";

function ContactPageContent() {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    description: "",
    product: "I don't have one",
    phoneModel: "",
    osVersion: "",
    issueType: "Hardware",
    attachments: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState("general");
  const [activeSection, setActiveSection] = useState(0);
  const [isIssueTypeOpen, setIsIssueTypeOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const endpoint =
        activeTab === "general"
          ? `${process.env.NEXT_PUBLIC_API_URL}/contact/send`
          : `${process.env.NEXT_PUBLIC_API_URL}/contact/report-issue`;

      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.subject);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("message", formData.description);

      if (activeTab === "issue") {
        formDataToSend.append("issueType", formData.issueType);
      }

      formData.attachments.forEach((file) => {
        formDataToSend.append("attachments", file);
      });

      const response = await fetch(endpoint, {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      toast.success(
        activeTab === "general"
          ? "Message sent successfully! We'll get back to you soon."
          : "Issue reported successfully! Our team will investigate.",
        {
          style: {
            background: "#0070f3",
            color: "#fff",
            padding: "16px",
            borderRadius: "10px",
            fontSize: "14px",
            boxShadow: "0 4px 12px rgba(0, 118, 255, 0.2)",
          },
          iconTheme: {
            primary: "#fff",
            secondary: "#0070f3",
          },
        }
      );

      setFormData({
        email: "",
        subject: "",
        description: "",
        product: "I don't have one",
        phoneModel: "",
        osVersion: "",
        issueType: "Hardware",
        attachments: [],
      });
      setActiveSection(0);
    } catch (error) {
      toast.error(error.message, {
        style: {
          background: "#ff4e4e",
          color: "#fff",
          padding: "16px",
          borderRadius: "10px",
          fontSize: "14px",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sections = [
    {
      title: "Basic Info",
      fields: ["email", "subject", "description"],
      icon: <BsEnvelope className="w-6 h-6" />,
    },
  ];

  const nextSection = () => {
    if (activeSection < sections.length - 1) {
      setActiveSection(activeSection + 1);
    }
  };

  const prevSection = () => {
    if (activeSection > 0) {
      setActiveSection(activeSection - 1);
    }
  };

  return (
    <div className="min-h-screen pt-24 bg-black">
      <div className="max-w-[1800px] w-full md:w-11/12 xl:w-7/12 mx-auto px-10 sm:px-20 lg:px-40">
        <div className="flex flex-col justify-center items-center min-h-[calc(100vh-6rem)] gap-8 mb-12">
          <motion.div
            initial={{ y: 100,  opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col justify-between w-full overflow-hidden z-0"
          >
            <div className="relative z-10 space-y-6">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-[30px] text-center md:text-left font-bold text-white"
              >
                Let&apos;s Connect
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-gray-400 text-center md:text-justify"
              >
                At Lumionix, your feedback means the world to us. We encourage
                you to use the form below to share your queries, technical
                questions, or suggestions.
                <br />
                <br />
                If you have ideas for business collaboration, we&apos;d love to
                hear from you too. We&apos;re committed to responding promptly
                and supporting you every step of the way.
              </motion.p>
            </div>

            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="relative w-full"
          >
            <div className="space-y-6">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="relative mb-8"
              >
                <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-4">
                  <button
                    onClick={() => setActiveTab("general")}
                    className={`relative px-6 h-[50px] text-base font-medium rounded-lg transition-all duration-300 w-full` +
                      (activeTab === "general"
                        ? " bg-primary text-white shadow-lg shadow-primary/25"
                        : " text-gray-400 hover:bg-white/5 hover:text-white")
                    }
                  >
                    <div className="flex items-center justify-center gap-2">
                      <BsEnvelope className="w-5 h-5" />
                      General Enquiry
                    </div>
                    {activeTab === "general" && (
                      <motion.div
                        layoutId="tabHighlight"
                        className="absolute inset-0 rounded-xl bg-primary -z-10"
                        transition={{
                          type: "spring",
                          bounce: 0.2,
                          duration: 0.6,
                        }}
                      />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab("issue")}
                    className={`relative px-6 h-[50px] text-base font-medium rounded-lg transition-all duration-300 w-full` +
                      (activeTab === "issue"
                        ? " bg-primary text-white shadow-lg shadow-primary/25"
                        : " text-gray-400 hover:bg-white/5 hover:text-white")
                    }
                  >
                    <div className="flex items-center justify-center gap-2">
                      <BsLightningCharge className="w-5 h-5" />
                      Report an Issue
                    </div>
                    {activeTab === "issue" && (
                      <motion.div
                        layoutId="tabHighlight"
                        className="absolute inset-0 rounded-xl bg-primary -z-10"
                        transition={{
                          type: "spring",
                          bounce: 0.2,
                          duration: 0.6,
                        }}
                      />
                    )}
                  </button>
                </div>
              </motion.div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <label className="block mb-2 font-medium text-white">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      placeholder="your@email.com"
                    />
                  </motion.div>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    <label className="block mb-2 font-medium text-white">
                      {activeTab === "general" ? "Subject" : "Issue Title"}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-3 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      placeholder={
                        activeTab === "general"
                          ? "How can we help?"
                          : "Brief description of the issue"
                      }
                    />
                  </motion.div>

                  {activeTab === "issue" && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1.0 }}
                    >
                      <label className="block mb-2 font-medium text-white">
                        Issue Type
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setIsIssueTypeOpen(!isIssueTypeOpen)}
                          className="w-full px-4 py-3 text-left text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        >
                          <div className="flex items-center justify-between">
                            <span>{formData.issueType}</span>
                            <svg
                              className={`w-5 h-5 transition-transform duration-200 ${
                                isIssueTypeOpen ? "rotate-180" : ""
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
                          </div>
                        </button>

                        {isIssueTypeOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute left-0 right-0 z-20 mt-2 overflow-hidden border rounded-xl bg-white/10 backdrop-blur-md border-white/20"
                          >
                            <div className="p-1">
                              {[
                                "Hardware",
                                "Software",
                                "Compatibility",
                                "Other",
                              ].map((type) => (
                                <button
                                  key={type}
                                  type="button"
                                  onClick={() => {
                                    setFormData({
                                      ...formData,
                                      issueType: type,
                                    });
                                    setIsIssueTypeOpen(false);
                                  }}
                                  className="w-full px-4 py-3 text-left text-gray-300 transition-colors rounded-lg hover:bg-white/10"
                                >
                                  {type}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: activeTab === "issue" ? 1.1 : 1.0 }}
                  >
                    <label className="block mb-2 font-medium text-white">
                      {activeTab === "general"
                        ? "Message"
                        : "Issue Description"}
                    </label>
                    <textarea
                      required
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 text-white transition-colors border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[150px]"
                      placeholder={
                        activeTab === "general"
                          ? "Tell us more about your request..."
                          : "Please provide as much detail as possible about the issue..."
                      }
                    />
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: activeTab === "issue" ? 1.2 : 1.1 }}
                  >
                    <label className="block mb-2 font-medium text-white">
                      Attachments (optional)
                    </label>
                    <div className="flex flex-col gap-3">
                      <label className="flex items-center justify-center w-full gap-2 px-4 py-3 text-gray-400 transition-colors border border-dashed rounded-lg cursor-pointer bg-white/5 border-white/10 hover:bg-white/10 hover:text-white">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                        <span>Add Files (Max 10MB total)</span>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files);
                            const totalSize = [
                              ...(formData.attachments || []),
                              ...files,
                            ].reduce((acc, file) => acc + file.size, 0);

                            if (totalSize > 10 * 1024 * 1024) {
                              toast.error(
                                "Total file size cannot exceed 10MB",
                                {
                                  style: {
                                    background: "#ff4e4e",
                                    color: "#fff",
                                    padding: "16px",
                                    borderRadius: "10px",
                                    fontSize: "14px",
                                  },
                                }
                              );
                              return;
                            }

                            setFormData((prev) => ({
                              ...prev,
                              attachments: [
                                ...(prev.attachments || []),
                                ...files,
                              ],
                            }));
                          }}
                          className="hidden"
                          accept="image/*,.pdf,.doc,.docx"
                        />
                      </label>
                      {formData.attachments?.length > 0 && (
                        <div className="space-y-2">
                          {formData.attachments.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between px-3 h-[50px] text-sm text-gray-300 border rounded-lg bg-white/5 border-white/10"
                            >
                              <div className="flex items-center gap-2 overflow-hidden">
                                <span className="truncate">{file.name}</span>
                                <span className="text-xs text-gray-500">
                                  ({(file.size / (1024 * 1024)).toFixed(2)}MB)
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    attachments: prev.attachments.filter(
                                      (_, i) => i !== index
                                    ),
                                  }));
                                }}
                                className="h-[50px] text-red-400 transition-colors hover:text-red-300"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                  />
                                </svg>
                              </button>
                            </div>
                          ))}
                          <div className="text-xs text-gray-500">
                            Total size:{" "}
                            {(
                              formData.attachments.reduce(
                                (acc, file) => acc + file.size,
                                0
                              ) /
                              (1024 * 1024)
                            ).toFixed(2)}
                            MB
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: activeTab === "issue" ? 1.3 : 1.2 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting}
                    className="w-full px-8 h-[50px] text-lg font-medium text-white transition-all duration-300 rounded-lg bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting
                      ? "Sending..."
                      : activeTab === "general"
                      ? "Send Message"
                      : "Submit Issue Report"}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function ContactPageWrapper(props) {
  return (
    <PageWrapper className="-z-50 md:z-0">
      <ContactPageContent {...props} />
    </PageWrapper>
  );
}
