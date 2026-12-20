import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shurianlabs.com.ar"),
  title: "Shurian Labs — Páginas Web, Sistemas y Automatizaciones para Negocios",
  description:
    "Desarrollamos páginas web, tiendas online y sistemas a medida que ordenan tu negocio, aumentan tus ventas y automatizan tus pedidos por WhatsApp.",
  keywords: [
    "páginas web",
    "desarrollo web",
    "tiendas online",
    "sistemas a medida",
    "automatización whatsapp",
    "software para comercios",
  ],
  openGraph: {
    title: "Shurian Labs — Páginas Web, Sistemas y Automatizaciones",
    description:
      "Desarrollamos páginas web, tiendas online y sistemas a medida que ordenan tu negocio y potencian tus ventas.",
    url: "https://www.shurianlabs.com.ar",
    siteName: "Shurian Labs",
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shurian Labs — Páginas Web, Tiendas Online y Sistemas a Medida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shurian Labs — Páginas Web, Sistemas y Automatizaciones",
    description:
      "Desarrollamos páginas web, tiendas online y sistemas a medida que ordenan tu negocio y potencian tus ventas.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/icon.png"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
      className={`dark ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#090D16] text-white font-sans antialiased selection:bg-[#00D2FF] selection:text-[#090D16] relative">
        {/* Ambient Cyber Glows (strictly clipped to viewport so mobile never overflows) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(920px,100vw)] h-[360px] bg-gradient-to-b from-[#00D2FF]/10 via-[#00F5A0]/5 to-transparent blur-3xl" />
          <div className="absolute top-[35%] right-0 w-[min(520px,80vw)] h-[520px] bg-[#00D2FF]/[0.04] blur-[130px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
