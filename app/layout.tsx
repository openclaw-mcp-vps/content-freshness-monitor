import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Freshness Monitor – Keep Your Content Up to Date",
  description: "Track content age, broken links, and topic trends. Get alerts when your content needs updates."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9f787712-ed23-4820-ae04-58f3bb0c8b88"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
