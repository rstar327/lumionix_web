"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { DOCUMENTATION } from "../../lib/docs-content";
import { Suspense } from 'react';
import PageWrapper from "../../components/PageWrapper";

function DocumentationInner() {
  const [selectedDoc, setSelectedDoc] = useState(DOCUMENTATION[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const filteredDocs = DOCUMENTATION.filter(
    (doc) =>
      doc.Title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.Category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (selectedDoc) {
      router.push(`/docs/${selectedDoc.Slug}`, { scroll: false });
    }
  }, [selectedDoc, router]);

  useEffect(() => {
    const slug = pathname.split("/").pop();
    const doc = DOCUMENTATION.find((d) => d.Slug === slug);
    if (doc) {
      setSelectedDoc(doc);
    }
  }, [pathname]);

  return (
    <main className="min-h-screen bg-[#111113] pt-16">
      <div className="flex">
        <div className="w-72 border-r border-gray-800/50 p-4 fixed h-[calc(100vh-4rem)] overflow-y-auto bg-[#111113]/80 backdrop-blur-xl">
          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search documentation..."
                className="w-full bg-gray-900/50 text-gray-300 px-4 py-2.5 rounded-xl border border-gray-800/50 focus:outline-none focus:border-[#4299ff]/50 focus:ring-2 focus:ring-[#4299ff]/10 transition-all duration-200 placeholder:text-gray-500 text-sm"
              />
              <svg
                className="w-4 h-4 absolute right-3 top-3.5 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <nav className="space-y-1">
              {filteredDocs.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedDoc?.id === doc.id
                      ? "bg-[#4299ff] text-white"
                      : "text-gray-300 hover:bg-white/5"
                  }`}
                >
                  {doc.Title}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex-1 pl-72">
          <div className="max-w-4xl px-8 py-12 mx-auto">
            {selectedDoc ? (
              <article className="prose prose-invert max-w-none">
                <div className="mb-8">
                  {selectedDoc.Category && (
                    <span className="inline-block px-3 py-1 rounded-full text-sm bg-[#4299ff]/10 text-[#4299ff] mb-3">
                      {selectedDoc.Category}
                    </span>
                  )}
                  <h1 className="mb-2 text-4xl font-bold">
                    {selectedDoc.Title}
                  </h1>
                </div>
                <div className="text-gray-300 whitespace-pre-line">
                  {selectedDoc.Content}
                </div>
              </article>
            ) : (
              <div className="prose prose-invert max-w-none">
                <h1 className="mb-4 text-4xl font-bold">Documentation</h1>
                <p className="text-gray-400">
                  Select a topic from the sidebar to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function Documentation() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <DocumentationInner />
      </Suspense>
    </PageWrapper>
  );
}
