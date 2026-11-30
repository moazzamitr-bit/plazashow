import type { Metadata } from "next";
import { Barlow_Condensed, Vazirmatn } from "next/font/google";
import { DirectionProvider } from "@/components/ui/direction";
import { POSTER, SITE_URL, site } from "@/lib/site";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazir",
});

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display-family",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: site.title,
  description: site.description,
  applicationName: site.nameFa,
  keywords: ["پلازا شو", "Plaza Show", "برنامه خودرویی", "نقد خودرو", "تیزر"],
  authors: [{ name: site.nameFa }],
  openGraph: {
    title: site.title,
    description: site.description,
    locale: "fa_IR",
    type: "website",
    siteName: site.nameFa,
    images: [
      {
        url: POSTER.src,
        width: POSTER.width,
        height: POSTER.height,
        alt: POSTER.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [POSTER.src],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${display.variable} dark h-full antialiased`}
    >
      <body className="min-h-full">
        <DirectionProvider direction="rtl">{children}</DirectionProvider>
      </body>
    </html>
  );
}
