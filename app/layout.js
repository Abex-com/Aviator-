import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "AVIATOR — Ultra-Premium Private Aviation",
  description:
    "Private jet experiences engineered for discretion, comfort, and absolute freedom. Global private aviation membership for the discerning traveler.",
  keywords: [
    "private aviation",
    "luxury jets",
    "private jet charter",
    "global aviation",
    "luxury travel",
  ],
  openGraph: {
    title: "AVIATOR — Beyond Commercial Travel",
    description:
      "Private jet experiences engineered for discretion, comfort, and absolute freedom.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <body
        style={{
          fontFamily: "var(--font-inter)",
          background: "#080808",
          color: "#f0ebe4",
        }}
      >
        {children}
      </body>
    </html>
  );
}
