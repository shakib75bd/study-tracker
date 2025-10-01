import type { Metadata, Viewport } from "next"
import "./globals.css"
import PWAInstaller from "@/components/PWAInstaller"
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration"
import OfflineIndicator from "@/components/OfflineIndicator"

export const metadata: Metadata = {
  title: "Study Tracker",
  description: "Track your study routines and progress",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Study Tracker",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#2563eb",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="application-name" content="Study Tracker" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Study Tracker" />
        <meta
          name="description"
          content="Track your study routines and progress"
        />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/icons/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#2563eb" />

        <link rel="apple-touch-icon" href="/images/logo.png" />
        <link rel="icon" type="image/png" href="/images/logo.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="shortcut icon" href="/images/logo.png" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:url" content="https://yourdomain.com" />
        <meta name="twitter:title" content="Study Tracker" />
        <meta
          name="twitter:description"
          content="Track your study routines and progress"
        />
        <meta
          name="twitter:image"
          content="https://yourdomain.com/images/logo.png"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Study Tracker" />
        <meta
          property="og:description"
          content="Track your study routines and progress"
        />
        <meta property="og:site_name" content="Study Tracker" />
        <meta property="og:url" content="https://yourdomain.com" />
        <meta
          property="og:image"
          content="https://yourdomain.com/images/logo.png"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <OfflineIndicator />
        <div className="flex-1">{children}</div>
        <PWAInstaller />
        <ServiceWorkerRegistration />
        <footer className="bg-white border-t border-gray-200 py-4 mt-auto">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <p className="text-center text-sm text-gray-600">
              Created by Shakib Hossen Shanto © {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
