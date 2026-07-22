import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Zain | Graphic Designer & Visual Artist",
  description:
    "Premium graphic design portfolio. Transforming ideas into stunning visual experiences. Logo design, brand identity, and creative visual solutions.",
  keywords: [
    "graphic designer",
    "visual artist",
    "logo design",
    "brand identity",
    "portfolio",
    "creative design",
  ],
  openGraph: {
  title: "Zain | Graphic Designer & Visual Artist",
    description:
      "Premium graphic design portfolio. Transforming ideas into stunning visual experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#030303] text-white antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
