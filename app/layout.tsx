import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ContractRenew — AI-Powered Contract Renewal Negotiation',
  description: 'Analyze contracts and prepare for renewal negotiations with AI-powered insights and market benchmarks.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a978cf43-faa6-4f53-8c5e-1356efade118"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
