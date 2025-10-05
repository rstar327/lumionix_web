"use client";

// Use a compressed version for faster loading
const VIDEO_SRC = "https://lumionixbucket.s3.us-east-1.amazonaws.com/Lumionix_Web/Komet/KOMET_Timelapse_Web_BG_Compressed.mp4";
// Fallback to original if compressed version doesn't exist
const FALLBACK_VIDEO_SRC = "https://lumionixbucket.s3.us-east-1.amazonaws.com/Lumionix_Web/Komet/KOMET_Timelapse_Web_BG.mp4";

const TimeLapseSection = () => {
  return (
    <section
      className="relative w-full text-center mx-auto px-2 sm:px-6 text-white"
      style={{
        padding: "120px 0px",
        backgroundColor: "rgba(51, 51, 51, 0)",
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
        display: "table",
        height: "585px",
        width: "100%",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          preload="metadata"
          poster="/assets/video_fallback/KOMET_Timelapse_Fallback.webp"
          className="absolute object-cover w-full h-full pointer-events-none opacity-75"
          style={{
            willChange: "transform",
            transform: "translateZ(0)",
          }}
          onError={(e) => {
            // If compressed video fails, try fallback
            if (e.target.src === VIDEO_SRC) {
              e.target.src = FALLBACK_VIDEO_SRC;
            }
          }}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
          <source src={FALLBACK_VIDEO_SRC} type="video/mp4" />
          {/* Fallback for browsers that don't support video */}
          <img 
            src="/assets/video_fallback/KOMET_Timelapse_Fallback.webp" 
            alt="KOMET Timelapse" 
            className="absolute object-cover w-full h-full"
          />
        </video>
      </div>

      {/* Light Background Overlay */}
      <div className="absolute inset-0 bg-white/10 w-full h-full">
              {/* Desktop Mask Overlay */}
        <div className="absolute inset-0 hidden lg:flex items-center justify-center">
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              maskImage: "url('/assets/products/komet/Timelapse_Video_Mask_Desktop.svg')",
              WebkitMaskImage: "url('/assets/products/komet/Timelapse_Video_Mask_Desktop.svg')",
              maskSize: "cover",
              WebkitMaskSize: "cover",
              maskPosition: "center",
              WebkitMaskPosition: "center",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          >
            <div className="w-full h-full bg-black/80" />
          </div>
        </div>


        {/* Mobile Mask Overlay */}
        <div className="relative z-10 flex items-center justify-center h-full lg:hidden">
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              maskImage: "url('/assets/products/komet/Timelapse_Video_Mask_Mobile.svg')",
              WebkitMaskImage: "url('/assets/products/komet/Timelapse_Video_Mask_Mobile.svg')",
              maskSize: "cover",
              WebkitMaskSize: "cover",
              maskPosition: "center",
              WebkitMaskPosition: "center",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          >
            <div className="w-full h-full bg-black/80" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className="relative is-boxes"
        style={{
          display: "table",
          tableLayout: "fixed",
          width: "100%",
          height: "100%",
          position: "relative",
          minHeight: "50px",
          float: "left",
        }}
      >
      </div>

      <style jsx>{`
        @media (min-width: 768px) {
          section {
            height: 720px !important;
            max-height: 720px;
          }
        }
        @media (max-width: 960px) {
          .is-boxes {
            height: 100% !important;
          }
        }
        @media (max-width: 690px) {
          section {
            height: calc(555 * (100vw / 690)) px !important;
            padding: calc(120 * (100vw / 690)) px 0 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TimeLapseSection;
