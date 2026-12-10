
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// =====================================
// FONTS
// =====================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// =====================================
// WEBSITE INFORMATION
// =====================================

const siteUrl = "https://vigneshvicky.pages.dev";

const siteTitle =
  "Vignesh S | Data Science, AI & Data Analytics Portfolio";

const siteDescription =
  "Explore Vignesh S's portfolio in Data Science, AI, Machine Learning and Data Analytics. Discover projects, technical skills, experience and certifications.";

// =====================================
// SEO METADATA
// =====================================

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: siteTitle,

  description: siteDescription,

  applicationName: "Vignesh Portfolio",

  keywords: [
    "Vignesh S",
    "Vignesh Vicky",
    "Vignesh Portfolio",
    "Vignesh Data Science",
    "Vignesh Artificial Intelligence",
    "Vignesh Data Analytics",
    "Data Scientist",
    "AI Engineer",
    "Data Analyst",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Python",
    "SQL",
    "Power BI",
    "Data Science Portfolio",
    "AI Agents",
    "Large Language Models",
    "Hugging Face",
  ],

  authors: [
    {
      name: "Vignesh S",
      url: siteUrl,
    },
  ],

  creator: "Vignesh S",

  publisher: "Vignesh S",

  // Primary website URL

  alternates: {
    canonical: "/",
  },

  // Search engine permissions

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Website favicon

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  // LinkedIn and social media preview

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Vignesh Portfolio",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/profile.png",
        alt: "Vignesh S - Professional Portfolio",
      },
    ],
  },

  // Twitter / X preview

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/profile.png"],
  },
};

// =====================================
// STRUCTURED DATA - PERSONAL IDENTITY
// =====================================

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",

  "@id": `${siteUrl}/#person`,

  name: "Vignesh S",

  alternateName: "Vignesh Vicky",

  url: siteUrl,

  image: `${siteUrl}/profile.png`,

  description: siteDescription,

  sameAs: [
    "https://github.com/vigneshvicky0822",
    "https://www.linkedin.com/in/vignesh-s-a2a854288/",
  ],

  knowsAbout: [
    "Data Science",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Data Analytics",
    "Computer Vision",
    "Natural Language Processing",
    "Python",
    "SQL",
    "PyTorch",
    "TensorFlow",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Power BI",
    "AI Agents",
    "LLM Fundamentals",
    "Prompt Engineering",
    "Tool Calling",
    "Agent Workflows",
    "Hugging Face",
  ],
};

// =====================================
// ROOT LAYOUT
// =====================================

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* SEO Structured Data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {children}

        {/* Cloudflare Web Analytics */}

        <Script
          id="cloudflare-web-analytics"
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"8577596d52904a6b901bfdd3da75a1a2"}'
          strategy="afterInteractive"
        />

      </body>
    </html>
  );
}
