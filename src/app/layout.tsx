import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "رویال سالن | پلتفرم هوشمند سئو، GEO و معرفی ۲۲۰ سالن زیبایی تهران",
  description:
    "مرجع تخصصی معرفی برترین سالن‌های زیبایی در ۲۲ منطقه تهران به همراه خدمات سئو وب‌سایت، رشد پیج اینستاگرام و بهینه‌سازی GEO برای موتورهای هوش مصنوعی.",
  keywords: [
    "سالن زیبایی تهران",
    "بهترین سالن زیبایی ۲۲ منطقه تهران",
    "سئو سالن زیبایی",
    "GEO سالن زیبایی",
    "رویال سالن",
    "رویال فام",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-[#050505] text-amber-50 antialiased">
        {children}
      </body>
    </html>
  );
}
