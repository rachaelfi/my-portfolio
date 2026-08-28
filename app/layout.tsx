import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/navbar";
import {ThemeProvider} from "@/components/theme-provider";
import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

/* This file is for global layout and metadata. It's the wrapper every page renders inside. 
   The navbar is here, so it appears on every page. 
   The ThemeProvider wraps the app so the theme context is available everywhere.   */

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Rachael Park",
  description: "Rachael Park's portfolio website",
};



export default function RootLayout({ children,
}:{   
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={mono.variable}>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
