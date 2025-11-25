import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";

import "@/styles/globals.css";

import { RootProviders } from "@/shared/providers";
import { generateMetadata } from "@/website/config";
import { StructuredData } from "@/website/components/meta";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = generateMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className={`${instrumentSans.variable} antialiased`}>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
