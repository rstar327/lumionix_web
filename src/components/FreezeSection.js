"use client";

const FreezeSection = () => {
  return (
    <section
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
        {/* Desktop Video - unchanged */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute object-cover w-full h-full hidden md:block opacity-75"
        >
          <source
            src="https://dxfi94qdu4qca.cloudfront.net/Lumionix_Web/Komet/KOMET_High-Speed_Web_BG.mp4"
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
            src="https://dxfi94qdu4qca.cloudfront.net/Lumionix_Web/Komet/KOMET_High-Speed_Web_BG.mp4"
            type="video/mp4"
          />
        </video>
        
        {/* <iframe
          src="https://www.youtube.com/embed/tqa-CVcT09s?autoplay=1&mute=1&controls=0&showinfo=0&modestbranding=1&loop=1&playlist=tqa-CVcT09s&rel=0"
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
          <h2 className="max-w-4xl font-[1000] opacity-50 leading-tight text-center text-white text-hd1 max-md:text-hd2">
            Freeze the
            <br />
            moment in time
          </h2>
        </div>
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

export default FreezeSection;
