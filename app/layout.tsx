import type { Metadata } from "next";
import "./globals.css";
import "./solutions.css";
import "./palette.css";

export const metadata: Metadata = {
  title:
    "Murali N Naidu | Founder & CEO, PANDAeCe – Performance Marketing, CRM & Automation",
  description:
    "PANDAeCe helps FinTech, EdTech, Healthcare, Hospitality, Beauty & Wellness and Real Estate brands grow with Google Ads, Meta Ads, SEO, CRM and Marketing Automation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
