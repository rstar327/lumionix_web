// app/verify-email/layout.js

export const metadata = {
  title: "Email Verification | KOMET Camera Trigger",
  description:
    "Your email has been successfully verified. You will be redirected to the login page shortly.",
  robots: "noindex",
};

export default function VerifyEmailLayout({ children }) {
  return <>{children}</>;
}


  // <div className="flex justify-center w-full">
  //         <div className="relative w-full max-w-[1800px] mx-auto px-3 sm:px-10 xl:px-40">
  //           <div className="grid grid-cols-1 gap-16 mb-12 md:grid-cols-4">
              // {/* Logo Section */}
              // <div>
              //   <Link href="/">
              //     <Image
              //       src="/assets/LUMIONIX_Logo_Thin_Dark.png"
              //       alt="Lumionix"
              //       width={100}
              //       height={20}
              //       className="h-[35px] w-[200px]"
              //       unoptimized
              //     />
              //   </Link>
              // </div>

  //             {/* Navigation Section */}
  //             <div>
  //               <h3 className="mb-4 text-p1 font-extrabold text-[#3e505b] uppercase font-montserrat">
  //                 Navigation
  //               </h3>
  //               <nav className="flex flex-col space-y-2">
  //                 <Link
  //                   href="/"
  //                   className="text-p3 font-semibold text-[#959fa5] hover:text-gray-700 font-montserrat"
  //                 >
  //                   Home
  //                 </Link>
  //                 <Link
  //                   href="/products/komet"
  //                   className="text-p3 font-semibold text-[#959fa5] hover:text-gray-700 font-montserrat"
  //                 >
  //                   Products
  //                 </Link>
  //                 <Link
  //                   href="/support"
  //                   className="text-p3 font-semibold text-[#959fa5] hover:text-gray-700 font-montserrat"
  //                 >
  //                   Support
  //                 </Link>
  //                 <Link
  //                   href="/contact"
  //                   className="text-p3 font-semibold text-[#959fa5] hover:text-gray-700 font-montserrat"
  //                 >
  //                   Contact
  //                 </Link>
  //               </nav>
  //             </div>

  //             {/* Newsletter Section */}
  //             <div>
  //               <h3 className="mb-4 text-p1 font-extrabold text-[#3e505b] uppercase font-montserrat">
  //                 Newsletter
  //               </h3>
  //               <p className="mb-4 text-p3 italic text-[#959fa5] font-medium font-montserrat">
  //                 Get our exclusive offers and tips.
  //               </p>
  //               <div className="flex items-stretch max-w-[300px]">
  //                 <input
  //                   type="email"
  //                   value={email}
  //                   onChange={(e) => setEmail(e.target.value)}
  //                   onKeyPress={handleKeyPress}
  //                   placeholder="Your email address ..."
  //                   className="flex-1 px-4 py-2.5 text-p3 border border-[#707070] border-solid rounded-[10px] outline-none font-montserrat placeholder:text-[#3e505b] placeholder:font-medium bg-white text-gray-800 focus:border-gray-300"
  //                 />
  //                 <button
  //                   onClick={handleNewsletterSubmit}
  //                   disabled={isSubmitting}
  //                   className="relative z-10 flex items-center justify-center w-[51px] h-[48px] -ml-12 text-[#3e505b] transition-colors hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
  //                 >
  //                   <BsArrowRight size={24} />
  //                 </button>
  //               </div>
  //             </div>

  //             {/* Follow Section */}
  //             <div>
  //               <h3 className="mb-4 text-p1 font-extrabold text-[#3e505b] uppercase font-montserrat">
  //                 Follow
  //               </h3>
  //               <p className="mb-8 italic text-p3 text-[#959fa5] font-montserrat">
  //                 Join our community of creatives.
  //                 <br />
  //                 #ShootWithLumionix
  //               </p>
  //               <div className="flex gap-6">
  //                 <a
  //                   href="https://www.facebook.com/lumionix"
  //                   target="_blank"
  //                   rel="noopener noreferrer"
  //                   className="transition-opacity hover:opacity-80"
  //                 >
  //                   <Image
  //                     src="/assets/Button_Facebook.svg"
  //                     alt="Facebook"
  //                     width={32}
  //                     height={32}
  //                     className="w-8 h-8"
  //                     unoptimized
  //                   />
  //                 </a>
  //                 <a
  //                   href="https://www.instagram.com/lumionixinc/"
  //                   target="_blank"
  //                   rel="noopener noreferrer"
  //                   className="transition-opacity hover:opacity-80"
  //                 >
  //                   <Image
  //                     src="/assets/Button_Instagram.svg"
  //                     alt="Instagram"
  //                     width={32}
  //                     height={32}
  //                     className="w-8 h-8"
  //                     unoptimized
  //                   />
  //                 </a>
  //                 <a
  //                   href="https://x.com/lumionix"
  //                   target="_blank"
  //                   rel="noopener noreferrer"
  //                   className="transition-opacity hover:opacity-80"
  //                 >
  //                   <Image
  //                     src="/assets/Button_Twitter_X.svg"
  //                     alt="Twitter"
  //                     width={32}
  //                     height={32}
  //                     className="w-8 h-8"
  //                     unoptimized
  //                   />
  //                 </a>
  //                 <a
  //                   href="https://www.youtube.com/@lumionixinc"
  //                   target="_blank"
  //                   rel="noopener noreferrer"
  //                   className="transition-opacity hover:opacity-80"
  //                 >
  //                   <Image
  //                     src="/assets/Button_YouTube.svg"
  //                     alt="YouTube"
  //                     width={32}
  //                     height={32}
  //                     className="w-8 h-8"
  //                     unoptimized
  //                   />
  //                 </a>
  //               </div>
  //             </div>
  //           </div>

  //           {/* Divider */}
  //           <div className="h-[2px] bg-[#4299ff] w-full mb-8 opacity-1"></div>

  //           {/* Bottom Section */}
  //           <div className="text-center">
  //             <p className="text-p3 text-[#959fa5] font-montserrat">
  //               © 2025 Lumionix, Inc. | All Rights Reserved
  //             </p>
  //           </div>
  //         </div>
  //       </div>