import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AgeGate } from "@/components/AgeGate";
import { JsonLd, organizationSchema } from "@/components/seo/JsonLd";
import { siteUrl } from "@/data/site";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bulk and custom pre-rolled cones from the inventors | Custom Cones",
    template: "%s | Custom Cones",
  },
  description:
    "Bulk pre-rolled cones from the people who invented them. No MOQ on stock items, 2 to 5 days EU delivery, custom branding in 6 weeks. Free sample pack.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <JsonLd data={organizationSchema} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <AgeGate />
      </body>
    </html>
  );
}
