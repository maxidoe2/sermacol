import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SERMACOL C.A. | Ingenieria Submarina y Costa Afuera",
  description:
    "SERMACOL C.A. - Empresa especializada en ingenieria submarina y costa afuera. Soluciones integrales de buceo industrial, inspecciones ROV, tendido de tuberias y cables submarinos.",
}

export const viewport: Viewport = {
  themeColor: "#1a3554",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
