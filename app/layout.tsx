import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaween Dissanayake — Computer Science & Cybersecurity",
  description:
    "Portfolio of Kaween Dissanayake, a Computer Science undergraduate specialising in Network Security and Forensics — building software, exploring security and designing interactive experiences.",
  keywords: [
    "Kaween Dissanayake",
    "Network Security",
    "Digital Forensics",
    "SOC Engineer",
    "Computer Science",
    "Sri Lanka",
    "Next.js",
    "Cybersecurity Portfolio",
  ],
  authors: [{ name: "Kaween Dissanayake" }],
  openGraph: {
    title: "Kaween Dissanayake — Computer Science & Cybersecurity",
    description:
      "Computer Science undergraduate specialising in Network Security and Forensics. Exploring cybersecurity, software engineering and creative technology.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
