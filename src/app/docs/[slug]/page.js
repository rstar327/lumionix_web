"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DOCUMENTATION } from "../../../lib/docs-content";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

export default function DocPage({ params }) {
  const router = useRouter();
  const { slug } = params;
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const doc = DOCUMENTATION.find((d) => d.Slug === slug);
    if (!doc) {
      router.push("/docs");
    } else {
      setSelectedDoc(doc);
    }
  }, [slug, router]);

  const filteredDocs = DOCUMENTATION.filter(
    (doc) =>
      doc.Title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.Category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const components = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div"
          className="rounded-xl"
          {...props}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
        <code
          className="bg-gray-800/50 rounded px-1.5 py-0.5 text-[#4299ff]"
          {...props}
        >
          {children}
        </code>
      );
    },

    h1: ({ node, ...props }) => (
      <h1 className="text-4xl font-bold mb-6 text-white" {...props} />
    ),
    h2: ({ node, ...props }) => (
      <h2 className="text-3xl font-bold mt-8 mb-4 text-white" {...props} />
    ),
    h3: ({ node, ...props }) => (
      <h3 className="text-2xl font-bold mt-6 mb-3 text-white" {...props} />
    ),
    h4: ({ node, ...props }) => (
      <h4 className="text-xl font-bold mt-4 mb-2 text-white" {...props} />
    ),
    // List styles
    ul: ({ node, ...props }) => (
      <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-300" {...props} />
    ),
    ol: ({ node, ...props }) => (
      <ol
        className="list-decimal pl-6 mb-4 space-y-2 text-gray-300"
        {...props}
      />
    ),
    li: ({ node, ...props }) => <li className="text-gray-300" {...props} />,

    p: ({ node, ...props }) => (
      <p className="mb-4 leading-relaxed text-gray-300" {...props} />
    ),
    a: ({ node, ...props }) => (
      <a
        className="text-[#4299ff] hover:text-[#3182f6] transition-colors"
        target={props.href?.startsWith("http") ? "_blank" : undefined}
        rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      />
    ),

    blockquote: ({ node, ...props }) => (
      <blockquote
        className="border-l-4 border-[#4299ff] pl-4 my-4 italic bg-white/5 py-2 pr-4 rounded-r-lg text-gray-300"
        {...props}
      />
    ),

    strong: ({ node, ...props }) => (
      <strong className="font-semibold text-white" {...props} />
    ),

    table: ({ node, ...props }) => (
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full divide-y divide-gray-800" {...props} />
      </div>
    ),
    tr: ({ node, ...props }) => (
      <tr className="border-b border-gray-800" {...props} />
    ),
    th: ({ node, ...props }) => (
      <th
        className="px-4 py-3 text-left text-sm font-semibold text-white bg-gray-800/50"
        {...props}
      />
    ),
    td: ({ node, ...props }) => (
      <td className="px-4 py-3 text-sm text-gray-300" {...props} />
    ),
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col bg-[#111113]">
        <main className="flex-1 pt-16">
          <div className="flex relative">
            <div className="w-72 border-r border-gray-800/50 p-4 fixed h-[calc(100vh-16rem)] overflow-y-auto bg-[#111113]/80 backdrop-blur-xl">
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
                    <Link
                      key={doc.id}
                      href={`/docs/${doc.Slug}`}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedDoc?.id === doc.id
                          ? "bg-[#4299ff] text-white"
                          : "text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {doc.Title}
                    </Link>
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
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeRaw]}
                      components={components}
                      className="text-gray-300"
                    >
                      {selectedDoc.Content}
                    </ReactMarkdown>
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
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </>
  );
}
