import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "./ui/footer";

export const metadata: Metadata = {
  title: "WhoLLsoMe",
  description: "Passages from the world's wisdom literature, for whatever you're carrying.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
