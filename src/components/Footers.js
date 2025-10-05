"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

const Footer = ({ paddingX }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async () => {
    if (!email || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/contact/newsletter`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe");
      }

      toast.success("Successfully subscribed to newsletter!");
      setEmail("");
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      toast.error(error.message || "Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleNewsletterSubmit();
    }
  };

  return (
    <footer className="bg-[#EEEFF1] text-[#888c90] w-full py-12">
      <div className="max-w-[1780px] mx-auto px-3 sm:px-6 md:px-8 lg:px-10 xl:px-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b-2 border-b-cyan-500/50">
          {/* Logo Section */}
          <div className="flex justify-center md:justify-start">
            <Link href="/">
              <Image
                src="/assets/LUMIONIX_Logo_Thin_Dark.png"
                alt="Lumionix"
                width={250}
                height={20}
                className="h-[35px] w-[250px]"
                unoptimized
              />
            </Link>
          </div>
          
          {/* Navigation */}
          <div className="flex flex-col items-center">
            <h3 className="mb-3 text-p1 font-bold uppercase font-montserrat text-[#46535D]">
              Navigation
            </h3>
            <ul className="flex flex-col items-center space-y-1 font-semibold">
              <li className="hover:text-gray-700 transition-all duration-300">
                <Link href="/">Home</Link>
              </li>
              <li className="hover:text-gray-700 transition-all duration-300">
                <Link href="/products/komet">Products</Link>
              </li>
              <li className="hover:text-gray-700 transition-all duration-300">
                <Link href="/products/faq">FAQ</Link>
              </li>
              <li className="hover:text-gray-700 transition-all duration-300">
                <Link href="/support">Support</Link>
              </li>
              <li className="hover:text-gray-700 transition-all duration-300">
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="mb-3 text-p1 font-bold uppercase font-montserrat text-[#46535D]">
              Newsletter
            </h3>
            <i className="font-semibold mb-2 text-center md:text-right">
              Get our exclusive offers and tips
            </i>
            <div className="w-full max-w-[280px] md:max-w-[240px] lg:max-w-[320px]">
              <input
                type="email"
                placeholder="Your email address ..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full border border-gray-500 focus:border-black focus:outline-none font-medium focus:ring-0 invalid:border-gray-800 rounded-lg text-center p-2 mb-2 text-black"
              />
              <button
                onClick={handleNewsletterSubmit}
                disabled={isSubmitting}
                className={`w-full bg-[#3498DB] text-[#30586E] font-bold py-2 px-4 rounded-lg ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                SUBSCRIBE
              </button>
              
              {/* Social Media Icons */} 
              <div className="mt-6 w-full flex flex-row items-center md:items-end border border-red-500 ">
                <p className="font-semibold mb-3 text-[#46535D] text-center md:text-right">Follow Us</p>
                <div className="flex justify-start md:justify-end ">
                  <Link href="https://www.facebook.com/lumionix/" className="transition-all duration-300 hover:opacity-70">
                    <Image
                      src="/assets/Button_Facebook.svg"
                      alt="Facebook"
                      width={32}
                      height={32}
                      className="transition-all duration-300 hover:opacity-70"
                    />
                  </Link>
                  <Link href="https://www.instagram.com/lumionixinc/" className="transition-all duration-300 hover:opacity-70">
                    <Image
                      src="/assets/Button_Instagram.svg"
                      alt="Instagram"
                      width={32}
                      height={32}
                      className="transition-all duration-300 hover:opacity-70"
                    />
                  </Link>
                  <Link href="https://x.com/lumionix" className="transition-all duration-300 hover:opacity-70">
                    <Image
                      src="/assets/Button_Twitter_X.svg"
                      alt="Twitter X"
                      width={32}
                      height={32}
                      className="transition-all duration-300 hover:opacity-70"
                    />
                  </Link>
                  <Link href="https://www.youtube.com/@LumionixInc" className="transition-all duration-300 hover:opacity-70">
                    <Image
                      src="/assets/Button_YouTube.svg"
                      alt="YouTube"
                      width={32}
                      height={32}
                      className="transition-all duration-300 hover:opacity-70"
                    />
                  </Link>
                  <Link href="https://www.tiktok.com/@lumionix" className="transition-all duration-300 hover:opacity-70">
                    <Image
                      src="/assets/Button_TikTok.svg"
                      alt="TikTok"
                      width={36}
                      height={36}
                      className="transition-all duration-300 hover:opacity-70"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="pt-3 text-center">
          <p className="font-semibold text-[#888c90]">
            © 2025 Lumionix | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
