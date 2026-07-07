import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  metadataBase: new URL('https://drrahimi.ir'),
  title: "ارتودنسی دکتر هانیه رحیمی | متخصص ارتودنسی ارومیه",
  description: "کلینیک ارتودنسی دکتر هانیه رحیمی در ارومیه. ارائه خدمات ارتودنسی ثابت، نامرئی و باالاینر شفاف. رتبه ۴ کشوری. نوبت‌دهی: ۰۹۲۲۲۵۶۵۸۳۳",
  keywords: "ارتودنسی ارومیه, متخصص ارتودنسی, دکتر رحیمی, ارتودنسی نامرئی, ارتودنسی ثابت, باالاینر شفاف, ارتودنسی کودکان",
  authors: [{ name: "دکتر هانیه رحیمی" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "ارتودنسی دکتر هانیه رحیمی | متخصص ارتودنسی ارومیه",
    description: "کلینیک ارتودنسی دکتر هانیه رحیمی در ارومیه. ارائه خدمات ارتودنسی ثابت، نامرئی و باالاینر شفاف.",
    url: "https://drrahimi.ir",
    siteName: "کلینیک ارتودنسی دکتر رحیمی",
    type: "website",
    images: [{ url: "/logo.png", width: 400, height: 400 }],
    locale: "fa_IR",
  },
  twitter: {
    card: "summary_large_image",
    title: "ارتودنسی دکتر هانیه رحیمی | متخصص ارتودنسی ارومیه",
    description: "کلینیک ارتودنسی دکتر هانیه رحیمی در ارومیه",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
