import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sitedish Admin Panel",
  description: "Admin dashboard for managing the Sitedish platform",
  keywords: ["admin", "dashboard", "management", "sitedish"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
