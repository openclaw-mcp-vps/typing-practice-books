import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Typing Practice Books – Improve Your WPM with Classic Literature",
  description: "Gamified typing practice using public domain books. Track your WPM, build streaks, and master the keyboard with timeless literature."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f3fb740c-e207-4e82-b9bc-222b1feced12"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
