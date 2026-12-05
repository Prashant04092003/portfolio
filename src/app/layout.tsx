import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { PhotoLightboxProvider } from "@/components/PhotoLightboxContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prashant Srivastava — Data Science & AI",
  description:
    "Personal portfolio of Prashant Srivastava. Data Science & AI, NMIMS Mumbai and Lucknow University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-sm bg-[#141413] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F4F1EA]"
        >
          Skip to main content
        </a>
        <PhotoLightboxProvider>{children}</PhotoLightboxProvider>
      </body>
    </html>
  );
}
