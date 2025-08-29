// Next.js app component that wraps all pages
import type { AppProps } from 'next/app';
import '../styles/globals.css';

export default function BartenderApplication({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
