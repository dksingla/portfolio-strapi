import type { Viewport } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import fetchContentType from "@/lib/strapi/fetchContentType";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#06b6d4" },
    { media: "(prefers-color-scheme: dark)", color: "#06b6d4" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Fetch global data for navbar using the working API endpoint
  const globalData = await fetchContentType('global', {}, true);
  

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Navbar data={globalData?.navbar} />
        {children}
        <Footer data={globalData?.footer} />
      </body>
    </html>
  );
}
