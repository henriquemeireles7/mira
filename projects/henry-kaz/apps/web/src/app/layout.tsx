import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://henrykaz.com"),
  title: "Henry Kaz",
  description:
    "Founder, operator, and systems builder working at the intersection of marketing, engineering, and AI-native businesses.",
  openGraph: {
    title: "Henry Kaz",
    description:
      "Founder, operator, and systems builder working at the intersection of marketing, engineering, and AI-native businesses.",
    url: "https://henrykaz.com",
    siteName: "Henry Kaz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Henry Kaz",
    description:
      "Founder, operator, and systems builder working at the intersection of marketing, engineering, and AI-native businesses.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
