import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'
import Providers from './_providers/providers'
import { Toaster } from './_components/ui/sonner'

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'CodeLeap Network',
  description:
    'CodeLeap specialises in design and development of premium mobile &amp; web apps. We are passionate about making beautiful user experiences. Based in London, UK. Get in touch!',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased`}>
        <Providers>{children}</Providers>

        <Toaster />
      </body>
    </html>
  )
}
