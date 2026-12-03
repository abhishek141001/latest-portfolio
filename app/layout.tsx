import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Providers } from "./providers"
import "./globals.css"
import { Metadata } from "next"
import { Analytics } from '@vercel/analytics/react'
import Script from "next/script"
import { ResumeVisitTracker } from "@/components/resume-visit-tracker"
import { AnalyticsTracker } from "@/components/analytics-tracker"
import GoogleTagManager from "@/components/GoogleTagManager"
import { siteConfig } from "@/lib/site"

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MFWNWZ3"
const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || "OE9ex51BAreiF_rJP_7G1AU6FH7Ynu7MprldDn6QV_o"
const OG_IMAGE = "/og.png"
const OG_ALT = "Abhishek Raj — AI-native engineering, agents, and production software."

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Abhishek Raj',
    template: '%s | Abhishek Raj'
  },
  description: siteConfig.description,
  keywords: ['AI-native engineering', 'AI coding agents', 'context engineering', 'software developer', 'Next.js', 'TypeScript'],
  authors: [{ name: 'Abhishek Raj' }],
  creator: 'Abhishek Raj',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: 'Abhishek Raj',
    title: 'Abhishek Raj | Software Developer',
    description: siteConfig.description,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: siteConfig.xHandle,
    title: 'Abhishek Raj | Software Developer',
    description: siteConfig.description,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  verification: {
    google: GOOGLE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script
          id="website-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  name: siteConfig.name,
                  url: siteConfig.url,
                  description: siteConfig.description,
                },
                {
                  "@type": "Person",
                  name: siteConfig.name,
                  url: siteConfig.url,
                  sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl, "https://x.com/ojhaabhishekraj"],
                  jobTitle: "Software Developer",
                  knowsAbout: ["AI-native engineering", "AI coding agents", "Next.js", "Browser automation"],
                },
              ],
            }),
          }}
        />
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <Script defer src="https://www.linked2web.com/embed.js" data-app-id="69404b831a8f8789767fa30a" data-api-url="https://linked2web-2-0-server-817687524421.asia-south2.run.app" data-token-endpoint="https://linked2web-2-0-server-817687524421.asia-south2.run.app/api/public/embed-token/69404b831a8f8789767fa30a" data-token="emb_5091c0cb3b75f15c0cad2559a5857f1b091e4b9af2295d9f6427d6c05e60e284" data-theme="light" data-enable-search="true" data-enable-chat="true" data-enable-form="false"></Script>
{/* <Script defer src="https://www.linked2web.com/embed.js" data-app-id="69404b831a8f8789767fa30a" data-api-url="https://linked2web-2-0-server-817687524421.asia-south2.run.app" data-token-endpoint="https://linked2web-2-0-server-817687524421.asia-south2.run.app/api/websites/69404b831a8f8789767fa30a/embed-token" data-theme="light"></Script> */}
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
        <Analytics />
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}
        <ResumeVisitTracker />
        <AnalyticsTracker />
        <GoogleTagManager gtmId={GTM_ID} />
      </body>
    </html>
  )
}
