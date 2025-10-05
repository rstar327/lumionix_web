"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  FiUser,
  FiActivity,
  FiLogOut,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import CartSidebar from "./CartSidebar";

// Custom X (Twitter) Icon Component
const XIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { getCartCount, isCartOpen, setIsCartOpen } = useCart();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial scroll position

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (path) => {
    if (path === "/") return pathname === path;
    return pathname.startsWith(path);
  };

  const CartIcon = () => {
    const { getCartCount, setIsCartOpen } = useCart();
    const cartCount = getCartCount();

    return (
      <div className="flex items-center group">
        {/* <button
          className="p-1 md:p-2 transition-colors rounded-full hover:bg-white/10"
        >
          <Image src='/assets/Icon_Search.png' width={32} height={32} alt="Cart Icon" className="sm:w-[32px] sm:h-[32px] w-[24px] h-[24px] text-white" />
        </button>
        <button
          className="p-1 md:p-2 transition-colors rounded-full hover:bg-white/10"
        >
          <Image src='/assets/Icon_User.png' width={32} height={32} alt="Cart Icon" className="sm:w-[32px] sm:h-[32px] w-[24px] h-[24px] text-white" />
        </button> */}
        {isCheckoutPage || isCheckoutSuccessPage ? (
          <Link
            href="/cart"
            className="p-1 md:p-2 transition-colors rounded-full relative hover:bg-white/10"
            title="Go to cart"
          >
            <Image src='/assets/Icon_Cart.png' width={32} height={32} alt="Cart Icon" className="sm:w-[32px] sm:h-[32px] w-[28px] h-[28px] text-white" />
            {cartCount > 0 && (
              <span className="absolute flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full -top-1 -right-1 bg-primary">
                {cartCount}
              </span>
            )}
          </Link>
        ) : (
          <button
            onClick={() => setIsCartOpen(true)}
            className="p-1 md:p-2 transition-colors rounded-full relative hover:bg-white/10"
            title="Open your cart"
          >
            <Image src='/assets/Icon_Cart.png' width={32} height={32} alt="Cart Icon" className="sm:w-[32px] sm:h-[32px] w-[28px] h-[28px] text-white" />
            {cartCount > 0 && (
              <span className="absolute flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full -top-1 -right-1 bg-primary">
                {cartCount}
              </span>
            )}
          </button>
        )}
      </div>
    );
  };

  const AuthSection = () => {
    const handleLogout = async () => {
      await logout();
      router.push("/");
    };

    if (user) {
      return (
        <div className={`relative dropdown`}>
          {/* User Button */}
          <button className="flex items-center justify-center w-10 h-10 transition-all duration-200 rounded-full bg-primary/20 hover:bg-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 dropbtn">
            {user.avatar_url ? (
              <Image
                src={user.avatar_url}
                alt="Profile"
                width={32}
                height={32}
                className="object-cover rounded-full"
                unoptimized
              />

            ) : (
              <FiUser className="w-5 h-5 text-primary" />
            )}
          </button>

          {/* Dropdown Content */}
          <div className="absolute right-0 invisible w-56 mt-2 transition-all duration-200 origin-top-right translate-y-1 bg-black border shadow-lg opacity-0 dropdown-content rounded-xl border-white/10 backdrop-blur-sm">
            {/* User Info Section */}
            <div className="px-4 py-3 border-b border-white/10">
              <p className="text-sm font-medium text-white">{user.email}</p>
            </div>

            {/* Menu Items */}
            <div className="py-1">
              <Link
                href="/dashboard"
                className="flex items-center w-full px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
              >
                <FiUser className="w-4 h-4 mr-2" />
                Profile
              </Link>
              <Link
                href="/orders"
                className="flex items-center w-full px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
              >
                <FiActivity className="w-4 h-4 mr-2" />
                Order History
              </Link>
              <div className="h-[1px] my-1 bg-white/10" />
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-sm text-red-500 transition-colors hover:bg-white/10"
              >
                <FiLogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Add custom styles to handle hover */}
          <style jsx>{`
            .dropdown:hover .dropdown-content {
              opacity: 1;
              visibility: visible;
              transform: translateY(0);
            }
          `}</style>
        </div>
      );
    }

    // return (
    //   <Link
    //     href="/login"
    //     className="flex items-center justify-center w-10 h-10 transition-all duration-200 rounded-full bg-primary/20 hover:bg-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/50"
    //   >
    //     <FiUser className="w-5 h-5 text-primary" />
    //   </Link>
    // );
  };
  const isCheckoutPage = pathname === "/checkout";
  const isCheckoutSuccessPage = pathname === "/checkout/success";
  const isCartPage = pathname === "/cart";

  // Add animation variants
  const menuVariants = {
    hidden: { y: -40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 }
    },
    exit: { y: -40, opacity: 0, transition: { when: "afterChildren" } }
  };
  const linkVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const socialLinks = [
    { 
      icon: "/assets/Button_Facebook.svg", 
      href: "https://www.facebook.com/lumionix/", 
      label: "Facebook" 
    },
    { 
      icon: "/assets/Button_Twitter_X.svg", 
      href: "https://x.com/lumionix", 
      label: "X (Twitter)" 
    },
    { 
      icon: "/assets/Button_Instagram.svg", 
      href: "https://www.instagram.com/lumionixinc/", 
      label: "Instagram" 
    },
    { 
      icon: "/assets/Button_YouTube.svg", 
      href: "https://www.youtube.com/@LumionixInc", 
      label: "YouTube" 
    },
    
    { 
      icon: "/assets/Button_TikTok.svg", 
      href: "https://www.tiktok.com/@lumionix", 
      label: "TikTok" 
    },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 items-center transition-colors duration-300 h-20 pt-2 ${isScrolled || isOpen ? "bg-black/50 backdrop-blur-sm" : "bg-transparent"
          }`}
      >
        <div className={`mx-auto  ${isCheckoutPage || isCheckoutSuccessPage ? 'max-w-5xl' : 'max-w-[1800px]'}`}>
          <div className={`h-16 flex items-center ${isCheckoutPage || isCheckoutSuccessPage ? 'px-4' : 'px-3 sm:px-10 xl:px-40'}`}>
            {/* Desktop Navbar Layout */}
            <div className="hidden md:flex w-full h-full items-center justify-between relative">
              {/* Logo Left */}
              <div className="flex-shrink-0 flex items-center h-full">
                <Link href="/" className="z-100">
                  <Image
                    src="/assets/LUMIONIX_Logo_Thin_Lite.png"
                    alt="Lumionix Logo"
                    width={140}
                    height={40}
                    priority
                    className="h-[35px] w-[140px] object-contain"
                    unoptimized
                  />
                </Link>
              </div>
              {/* Nav Links Center */}
              <div className="flex-1 flex items-center justify-center h-full">
                {!isCheckoutPage && !isCheckoutSuccessPage && (
                  <div className="flex items-baseline space-x-8">
                    <Link
                      href="/"
                      className={`px-[10px] py-2 text-p3 font-semibold font-montserrat transition-colors ${isActive("/")
                        ? "text-[#959fa5]"
                        : "text-white hover:text-gray-300"
                        }`}
                    >
                      Home
                    </Link>
                    <Link
                      href="/products/komet"
                      className={`px-[10px] py-2 text-p3 font-semibold font-montserrat transition-colors ${isActive("/products/komet")
                        ? "text-[#959fa5]"
                        : "text-white hover:text-gray-300"
                        }`}
                    >
                      Products
                    </Link>
                    <Link
                      href="/support"
                      className={`px-[10px] py-2 text-p3 font-semibold font-montserrat transition-colors ${isActive("/support")
                        ? "text-[#959fa5]"
                        : "text-white hover:text-gray-300"
                        }`}
                    >
                      Support
                    </Link>
                    <Link
                      href="/contact"
                      className={`px-[10px] py-2 text-p3 font-semibold font-montserrat transition-colors ${isActive("/contact")
                        ? "text-[#959fa5]"
                        : "text-white hover:text-gray-300"
                        }`}
                    >
                      Contact
                    </Link>
                  </div>
                )}
              </div>
              {/* Cart & Auth Right */}
              <div className="flex items-center gap-4 h-full justify-end flex-shrink-0">
                <CartIcon />
                {AuthSection()}
              </div>
            </div>

            {/* Mobile/Tablet Layout */}
            <div className={`flex items-center w-full justify-between z-50 md:hidden h-full`}>
              {/* Menu Button - Left */}
              {!isCheckoutPage && !isCheckoutSuccessPage && (
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                  className="inline-flex items-center justify-center p-2 text-white rounded-md hover:text-gray-300 focus:outline-none z-50"
                  >
                    <span className="sr-only">Open main menu</span>
                    {!isOpen ? (
                      <svg
                        className="block w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="block w-6 h-6"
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
                    )}
                  </button>
              )}
              
              {/* Logo - Center - Hidden when menu is open */}
              <Link href="/" className={`z-50 transition-opacity duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <Image
                  src="/assets/LUMIONIX_Logo_Thin_Lite.png"
                  alt="Lumionix Logo"
                  width={140}
                  height={40}
                  priority
                  className="h-[35px] w-[140px] object-contain"
                  unoptimized
                />
              </Link>
              
              {/* Cart Icon - Right - Hidden when menu is open */}
              <div className={`z-50 transition-opacity duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <CartIcon />
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="fixed left-0 top-0 w-full h-full bg-black/95 z-40 flex flex-col items-center justify-center md:hidden"
          >
            <div className="flex flex-col items-center justify-center w-full h-full">
              <motion.nav
                className="flex flex-col  items-center justify-between w-full h-[70%]"
                variants={menuVariants}
              >
                <div className="flex flex-col items-center justify-around w-full gap-6 mt-10">
                <motion.div variants={linkVariants}>
                  <Link href="/" onClick={() => setIsOpen(false)} className="text-white text-xl md:text-2xl lg:text-3xl font-bold w-full text-center py-2 hover:text-primary transition">Home</Link>
                </motion.div>

                <motion.div variants={linkVariants}>
                  <Link href="/products/komet" onClick={() => setIsOpen(false)} className="text-white text-xl md:text-2xl lg:text-3xl font-bold w-full text-center py-2 hover:text-primary transition">Products</Link>
                </motion.div>

                <motion.div variants={linkVariants}>
                  <Link href="/support" onClick={() => setIsOpen(false)} className="text-white text-xl md:text-2xl lg:text-3xl font-bold w-full text-center py-2 hover:text-primary transition">Support</Link>
                </motion.div>

                <motion.div variants={linkVariants}>
                  <Link href="/contact" onClick={() => setIsOpen(false)} className="text-white text-xl md:text-2xl lg:text-3xl font-bold w-full text-center py-2 hover:text-primary transition">Contact</Link>
                </motion.div>
                </div>
                
               <div className="flex flex-col items-center justify-center w-full">
                {/* Horizontal Line Separator */}
                <motion.div 
                  variants={linkVariants}
                  className="w-[85%] h-[3px] bg-[#3498DB] my-4"
                />
                
                {/* Social Media Links */}
                <motion.div 
                  variants={linkVariants}
                  className="flex items-center justify-center gap-10"
                >
                  {socialLinks.map((social, index) => {
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-primary transition-colors duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Image
                          src={social.icon}
                          alt={social.label}
                          width={32}
                          height={32}
                          className="filter invert"
                        />
                        <span className="sr-only">{social.label}</span>
                      </motion.a>
                    );
                  })}
                </motion.div>
               </div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </AnimatePresence>
    </>
  );
};

export default Navbar;