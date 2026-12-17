import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site.config";
import { TextSizeScaleInitializer } from "@/lib/text-size/initializer";
import "./globals.css";

const publicUrl =
  process.env.NEXT_PUBLIC_WEB_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(publicUrl && { metadataBase: new URL(publicUrl) }),
  title: siteConfig.siteName,
  description: siteConfig.siteDescription,
  icons: { icon: "/fukushima/peach-icon.png", apple: "/fukushima/peach-icon.png" },
  manifest: "/fukushima/manifest.webmanifest",
  openGraph: {
    siteName: siteConfig.siteName,
    ...(publicUrl && {
      images: [
        {
          url: "/fukushima/peach.jpg",
          width: 1672,
          height: 941,
          alt: "桃の実と吾妻連峰をイメージした生成画像",
        },
      ],
    }),
  },
};

export const viewport: Viewport = { themeColor: "#fff6f6" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="antialiased">
        <TextSizeScaleInitializer />
        {children}
      </body>
    </html>
  );
}
