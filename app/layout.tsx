import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Felix Kunah · IT Technician & Network Engineer",
  description:
    "Felix Kunah, IT technician in Cape Coast, Ghana. Wireless networks, structured cabling, CCTV, Starlink and solar installations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
