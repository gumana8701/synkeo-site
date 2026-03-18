import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "synkeo.ai — AI Automation Agency",
  description:
    "We build intelligent automation systems that connect AI, voice, and data to solve real business problems.",
  openGraph: {
    title: "synkeo.ai — AI Automation Agency",
    description:
      "Intelligent automation systems powered by AI, voice agents, and custom integrations.",
    url: "https://synkeo.ai",
    siteName: "synkeo.ai",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-[#1E3A5F] antialiased">{children}</body>
    </html>
  );
}
