import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "./nav";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Stealth — AI-Native Software Representation",
  description:
    "Research exploring whether software repositories should be compiled into an AI-native semantic intermediate representation for more efficient, scalable, and reliable machine reasoning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
