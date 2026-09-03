import "@/styles/globals.css";
import type { AppProps } from "next/app";
import MouseBackground from "@/components/MouseBackground";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <MouseBackground />
      <Component {...pageProps} />
    </>
  );
}
