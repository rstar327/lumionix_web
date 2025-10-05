import { useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";

export default function App({ Component, pageProps }) {
  
  return (
    <>
      <Component {...pageProps} />
    </>
  );
}
