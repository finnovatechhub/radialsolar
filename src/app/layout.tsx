import type { Metadata } from "next";
import { Manrope, Inter, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { StructuredData } from "@/components/seo/StructuredData";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Radial Solar | Energia Solar em Maringá — PR",
    template: "%s | Radial Solar",
  },
  description:
    "Projetos de energia solar residencial, empresarial e rural em Maringá e região. Do diagnóstico à geração: engenharia, homologação e acompanhamento em um único projeto.",
  keywords: [
    "energia solar Maringá",
    "energia solar Paraná",
    "instalação de painéis solares",
    "energia solar residencial",
    "energia solar empresarial",
    "energia solar rural",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Radial Solar",
    title: "Radial Solar | Energia Solar em Maringá — PR",
    description:
      "Projetos de energia solar residencial, empresarial e rural em Maringá e região. Do diagnóstico à geração.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Radial Solar | Energia Solar em Maringá — PR",
    description: "Transforme sua conta de energia em geração própria.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-white">
        <StructuredData />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
