import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MARCAKE TRADING OPC | Cakes, Food & More",
  description:
    "Explore cakes, food, desserts, beverages, food packs, and catering from MARCAKE TRADING OPC. Inquire and order on Viber.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
