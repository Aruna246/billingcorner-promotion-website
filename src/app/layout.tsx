import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Advanced Next.js SEO Metadata Configuration
export const metadata: Metadata = {
  title: "BillingCorner | Smart GST Invoicing & Billing Software for Businesses",
  description: "BillingCorner is a smart cloud-based GST billing and invoicing software that helps businesses manage invoices, real-time inventory, customer ledgers, payouts, and reports efficiently.",
  keywords: [
    "Billing software",
    "GST billing",
    "Invoice software",
    "Inventory management",
    "Business billing solution",
    "Cloud billing",
    "Retail billing",
    "Wholesale billing",
    "Accounting software",
    "BillingCorner"
  ],
  authors: [{ name: "BillingCorner Team" }],
  metadataBase: new URL("https://billingcorner.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "BillingCorner | Smart GST Invoicing & Billing Software for Businesses",
    description: "BillingCorner is a smart cloud-based GST billing and invoicing software that helps businesses manage invoices, real-time inventory, customer ledgers, payouts, and reports efficiently.",
    url: "https://billingcorner.com",
    siteName: "BillingCorner",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://billingcorner.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BillingCorner GST Invoicing & Billing Software Dashboard Mockup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BillingCorner | Smart GST Invoicing & Invoices Software",
    description: "Cloud GST billing and invoicing software. Manage invoicing, stock controls, client ledgers and payments.",
    images: ["https://billingcorner.com/og-image.jpg"],
    creator: "@billingcorner",
  },
};

// JSON-LD Structured Data Schema Definitions
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://billingcorner.com/#organization",
  "name": "BillingCorner",
  "url": "https://billingcorner.com",
  "logo": "https://billingcorner.com/logo.png",
  "sameAs": [
    "https://facebook.com/billingcorner",
    "https://twitter.com/billingcorner",
    "https://linkedin.com/company/billingcorner"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-800-555-2455",
    "contactType": "sales",
    "areaServed": "Worldwide",
    "availableLanguage": ["en"]
  }
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://billingcorner.com/#software",
  "name": "BillingCorner",
  "operatingSystem": "All",
  "applicationCategory": "BusinessApplication",
  "offers": {
    "@type": "Offer",
    "price": "15.00",
    "priceCurrency": "USD",
    "priceValidUntil": "2027-12-31"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "1240"
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is BillingCorner?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "BillingCorner is an all-in-one cloud-based billing and invoicing platform designed specifically for small businesses, retailers, wholesalers, and service providers. It simplifies invoice generation, customer accounts tracking, payment alerts, and inventory management."
      }
    },
    {
      "@type": "Question",
      "name": "Is it GST compliant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, completely! BillingCorner generates fully GST-compliant tax invoices, automatically handles CGST, SGST, IGST calculations, records HSN/SAC codes, and lets you export detailed summaries to make GST filing fast and error-free."
      }
    },
    {
      "@type": "Question",
      "name": "Can I manage inventory?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. You can track stocks in real-time, get automatic alerts when items drop below reorder thresholds, upload inventory lists in bulk via Excel, and group products by department or tax rates."
      }
    },
    {
      "@type": "Question",
      "name": "Is my data secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Data security is our top priority. We use bank-level SSL encryption for data transfer and secure cloud servers with automatic backups, ensuring your business records are always safe and accessible only to authorized accounts."
      }
    },
    {
      "@type": "Question",
      "name": "Can multiple users access it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Our multi-user plans let you invite employees, accountants, or store managers with distinct levels of access. For example, operators can record bills, while managers retain exclusive access to profits, sales reports, and settings."
      }
    },
    {
      "@type": "Question",
      "name": "Is there customer support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer premium 24/7 customer support via email, phone call, and WhatsApp. Our dedicated support specialists are always ready to assist you with setup, invoice customizing, or bookkeeping inquiries."
      }
    }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://billingcorner.com"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Injecting Structured Schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
