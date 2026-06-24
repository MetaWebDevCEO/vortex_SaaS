import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vortex",
    template: "%s | Vortex",
  },
  description:
    "Vortex es una SaaS de finanzas personales para controlar gastos, presupuestos y metas de ahorro con reportes claros.",
  applicationName: "Vortex",
  keywords: [
    "finanzas personales",
    "control de gastos",
    "presupuesto",
    "ahorro",
    "gestor de gastos",
    "SaaS",
    "fintech",
  ],
  creator: "MetaWebDevCEO",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Vortex",
    description:
      "SaaS de finanzas personales para registrar ingresos y egresos, controlar presupuestos y cumplir metas.",
    siteName: "Vortex",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vortex",
    description:
      "SaaS de finanzas personales para registrar ingresos y egresos, controlar presupuestos y cumplir metas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
