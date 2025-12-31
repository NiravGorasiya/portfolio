import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/src/components/Navbar";
import About from "@/src/components/About";
import Skills from "@/src/components/Skill";
import Services from "@/src/components/Services";
import Project from "@/src/components/Project";
import Contact from "@/src/components/Contact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NG Portfolio",
  description:
    "NG portfolio showcasing frontend, backend, and secure web application development.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-darkbg`}
      >
        {/* NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main>
          {children}
          <About />
          <Skills />
          <Services />
          <Project />
          <Contact />
        </main>
      </body>
    </html>
  );
}
