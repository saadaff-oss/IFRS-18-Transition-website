import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/app/components/Header";
import "./globals.css";

// The name shown in the browser tab.
export const metadata: Metadata = {
  title: "IFRS 18 Transition Guide",
  description:
    "Practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// Makes pages fit the width of a phone screen.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Wraps every page: the header on top, the page in the middle, the footer below.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
        <footer className="footer">
          <p className="container">
            This is a practice site and not professional advice.
          </p>
        </footer>
      </body>
    </html>
  );
}
