"use client";

const WirelessFlashSection = () => {
  return (
<section
  className="relative w-full mx-auto px-2 sm:px-6 text-white h-[685px] md:h-[720px] sm:h-[685px] max-[690px]:h-[585px]"
  style={{
    padding: "60px 0px",
    backgroundColor: "rgba(51, 51, 51, 0)",
    backgroundImage: "linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "scroll",
    display: "table",
    width: "100%",
    position: "relative",
    boxSizing: "border-box",
  }}
>

      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Desktop Video - unchanged */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute object-cover w-full h-full hidden md:block opacity-75"
        >
          <source
            src="https://dxfi94qdu4qca.cloudfront.net/Lumionix_Web/Komet/KOMET_Receiver_Web_BG.mp4"
            type="video/mp4"
          />
        </video>
        
        {/* Mobile Video - 3:2 aspect ratio */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute object-cover w-full h-full md:hidden opacity-75"
          style={{
            aspectRatio: '3/2',
            objectPosition: 'center'
          }}
        >
          <source
            src="https://dxfi94qdu4qca.cloudfront.net/Lumionix_Web/Komet/KOMET_Receiver_Web_BG.mp4"
            type="video/mp4"
          />
        </video>
        
        {/* <iframe
          src="https://www.youtube.com/embed/nJeubZg1-z0?autoplay=1&mute=1&controls=0&showinfo=0&modestbranding=1&loop=1&playlist=nJeubZg1-z0&rel=0"
          className="absolute object-cover w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
        ></iframe> */}
        <div className="absolute inset-0 bg-black/50" />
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
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="w-full px-4 max-w-7xl">
            <h2 className="max-w-7xl mx-auto opacity-50 text-hd1 max-md:text-hd2 font-extrabold leading-tight text-center text-white">
              Supercharged with
              <br />
              Wireless Flash Receiver
            </h2>
          </div>
        </div>
      </div>

      <style jsx>{`
        
        @media (max-width: 960px) {
          .is-boxes {
            height: 100% !important;
          }
        }

      
        }
      `}</style>
    </section>
  );
};

export default WirelessFlashSection;
