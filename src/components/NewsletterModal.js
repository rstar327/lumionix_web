import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { BsArrowRight } from 'react-icons/bs';
import toast from 'react-hot-toast';

const NewsletterModal = ({ 
  forceShow = false,
  onClose = () => {},
  onSubscribe = () => {}
}) => {
  const [isOpen, setIsOpen] = useState(forceShow);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Effect for controlling visibility from parent component
  useEffect(() => {
    console.log('Modal forceShow prop changed:', forceShow);
    setIsOpen(forceShow);
  }, [forceShow]);

  // Handle closing the modal
  const handleClose = () => {
    console.log('Modal closing');
    setIsOpen(false);
    onClose();
  };

  const handleNewsletterSubmit = async () => {
    if (!email || isSubmitting) return;
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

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
      setIsOpen(false);
      
      // Notify parent component about successful subscription
      onSubscribe();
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
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed z-50 inset-0 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-black/95 rounded-[20px] overflow-hidden max-w-sm md:max-w-4xl w-full flex flex-col md:flex-row relative p-2 max-h-[80vh] md:max-h-none">
              {/* Mobile Responsiveness Fix: smaller size and better proportions */}
              <button 
                onClick={handleClose}
                className="absolute top-3 right-3 md:top-4 md:right-4 text-white z-10 h-6 w-6 md:h-8 md:w-8 flex items-center justify-center rounded-full bg-black/50 text-sm md:text-base"
              >
                ✕
              </button>
              
              <div className="w-full md:w-1/2 p-2 relative">
                <Image
                  src="/assets/Pop-Up.webp"
                  alt="KOMET Camera Trigger"
                  width={700}
                  height={700}
                  className="object-cover h-full"
                  unoptimized
                />
              </div>
              
              {/* Vertical divider for desktop */}
              <div className="hidden md:block w-[2px] bg-[#4299ff]/30 h-full absolute left-1/2 top-0"></div>
              
              {/* Horizontal divider for mobile */}
              <div className="md:hidden h-[1px] bg-[#4299ff]/30 w-[90%] my-3 mx-auto"></div>
              
              <div className="w-full md:w-1/2 p-4 md:p-8 flex flex-col justify-center">
                <h1 className="text-[18px] md:text-[34px] text-center font-bold text-white mb-2">Join the Newsletter!</h1>
                <p className="text-gray-400 text-center text-[14px] md:text-[18px] mb-4 md:mb-6">
                  Be the first to know about exclusive deals, new product launches and more!
                </p>
                
                <div className="flex items-stretch mb-3 md:mb-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Your email address ..."
                    className="flex-1 px-3 md:px-4 h-[40px] md:h-[47px] text-[14px] md:text-[17px] border border-[#707070] border-solid rounded-lg outline-none font-montserrat placeholder:text-[#3e505b] placeholder:font-medium bg-white text-gray-800 focus:border-gray-300"
                  />
                </div>
                
                <button 
                  onClick={handleNewsletterSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-[#4299ff] text-black font-bold h-[40px] md:h-[47px] rounded-lg hover:bg-[#3482d0] transition-colors mb-3 md:mb-4 text-[14px] md:text-base"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
                
                <p className="text-[12px] md:text-[16px] text-gray-500 text-center">
                  By signing up you agree to receive our updates and exclusive offers.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NewsletterModal; 