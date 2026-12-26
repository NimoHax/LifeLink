import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "LifeLink — Your life, connected.",
  description: "A privacy-first personal life operating system.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <Script
          id="adsterra-popunder"
          src="https://afders.org/1/bc3c1cc0b5af57ddfd3712a55cc30ae6"
          strategy="beforeInteractive"
          data-cfasync="false"
        />
      </head>
      <body>
        {children}
        <Script
          id="adsterra-social-bar"
          src="https://bicea.org/14/85cf891f1c08bb2c9ccdc18cd4ac0937"
          strategy="afterInteractive"
          data-cfasync="false"
        />
      </body>
    </html>
  );
}