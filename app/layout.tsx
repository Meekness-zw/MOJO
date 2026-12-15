import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Mojo’s Restaurant — Brazilian Barbecue in Harare",
  description: "Join us at Mojo’s on East Road for Brazilian rodízio, flame-grilled meats served at your table and cocktails in the garden.",
  icons: { icon: "/assets/fire.svg" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Mojo’s Restaurant | Harare",
    description: "Discover Brazilian barbecue in Harare. Explore the sample menu, browse the gallery and plan a visit.",
    images: [{ url: "/assets/preview.jpg", width: 1280, height: 768, alt: "Mojo’s Restaurant in Harare — Made for Meat Lovers" }],
  },
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000"),
};

export const viewport: Viewport = { themeColor: "#195943" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-ZW"><body suppressHydrationWarning>{children}</body></html>;
}
