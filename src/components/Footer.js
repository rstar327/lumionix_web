"use client";
import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { useState } from "react";
import toast from "react-hot-toast";
// import { Facebook } from "lucide-react";
// import { Twitter } from "lucide-react";
// import { Instagram } from "lucide-react";
// import { Youtube } from "lucide-react";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faFacebook, faInstagram, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';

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
    <footer className="bg-[#EEEFF1] text-[#888c90] mt-[-5] z-10 w-full py-12 text-center">
      <div className="max-w-[1780px] mx-auto px-3 sm:px-6 md:px-8 lg:px-10 xl:px-40">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 md:gap-x-6 lg:gap-x-8 border-b-2 border-b-cyan-500/50 pb-12 items-start justify-items-center">
          {/* Logo Section */}
          <div className="w-full flex justify-center items-center md:justify-center">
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
          <div className="w-full flex flex-col items-center">
            <h3 className="mb-3 text-p1 font-bold uppercase font-montserrat text-[#46535D]">
              Navigation
            </h3>
            <ul className="flex flex-col justify-center items-center space-y-1 font-semibold">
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
          {/* Follow Us */}
          <div className="w-full flex flex-col items-center">
            <h3 className="mb-3 text-p1 font-bold uppercase font-montserrat text-[#46535D]">
              Follow
            </h3>
            <i className="font-semibold mb-2 text-center">
              Join our community of creatives <br /> #ShootWithLumionix
            </i>
            <ul className="flex justify-center items-center space-x-5 font-bold text-2xl mt-5">
              <li className="transition-all duration-300 hover:opacity-70">
                <Link href="https://www.facebook.com/Lumionix">
                  <Image
                    src="/assets/Button_Facebook.svg"
                    alt="Facebook"
                    width={32}
                    height={32}
                    className="transition-all duration-300 hover:opacity-70"
                  />
                </Link>
              </li>
              <li className="transition-all duration-300 hover:opacity-70">
                <Link href="https://www.instagram.com/lumionixinc/">
                  <Image
                    src="/assets/Button_Instagram.svg"
                    alt="Instagram"
                    width={32}
                    height={32}
                    className="transition-all duration-300 hover:opacity-70"
                  />
                </Link>
              </li>
              <li className="transition-all duration-300 hover:opacity-70">
                <Link href="https://www.x.com/lumionix">
                  <Image
                    src="/assets/Button_Twitter_X.svg"
                    alt="Twitter X"
                    width={32}
                    height={32}
                    className="transition-all duration-300 hover:opacity-70"
                  />
                </Link>
              </li>
              <li className="transition-all duration-300 hover:opacity-70">
                <Link href="https://www.youtube.com/@LumionixInc">
                  <Image
                    src="/assets/Button_YouTube.svg"
                    alt="YouTube"
                    width={32}
                    height={32}
                    className="transition-all duration-300 hover:opacity-70"
                  />
                </Link>
              </li>
              <li className="transition-all duration-300 hover:opacity-70">
              <Link href="https://www.tiktok.com/@lumionix" className="transition-all duration-300 hover:opacity-70">
                    <Image
                      src="/assets/Button_TikTok.svg"
                      alt="TikTok"
                      width={32}
                      height={32}
                      className="transition-all duration-300 hover:opacity-70"
                    />
                  </Link>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div className="w-full flex flex-col items-center justify-center">
            <h3 className="mb-3 text-p1 font-bold uppercase font-montserrat text-[#46535D]">
              Newsletter
            </h3>
            <i className="font-semibold mb-2 text-center ">
              Get our exclusive offers and tips
            </i>
            <div className="w-full flex flex-col items-center">
              <input
                type="email"
                placeholder="Your email address ..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                className="border border-gray-500 focus:border-black focus:outline-none font-medium focus:ring-0 invalid:border-gray-800 rounded-lg text-center p-2 mb-2 text-black w-full max-w-[280px] md:max-w-[240px] lg:max-w-[320px] mx-auto"
              />
              <button
                onClick={handleNewsletterSubmit}
                disabled={isSubmitting}
                className={`bg-[#3498DB] text-[#30586E] font-bold py-2 px-4 rounded-lg w-full max-w-[280px] md:max-w-[240px] lg:max-w-[320px] mx-auto ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
        <p className="font-semibold mt-3">
          © 2025 Lumionix | All Rights Reserverd
        </p>
      </div>
    </footer>
  );
};

export default Footer; 