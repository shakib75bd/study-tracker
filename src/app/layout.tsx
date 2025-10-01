import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Study Tracker",
  description: "Track your study routines and progress",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <div className="flex-1">{children}</div>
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
