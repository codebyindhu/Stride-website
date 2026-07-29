import type { Metadata } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Cheap Website Development in India | Digital Services at Lowest Price | Stride',
  description: 'Get website development, student services, and digital solutions at the lowest price in India. Best price guaranteed. Serving clients worldwide. Contact now for instant support.',
  generator: 'Stride',
  keywords: ['cheap website development in India', 'affordable digital services', 'low cost website design India', 'best digital services online', 'budget services India', 'student services', 'travel booking', 'video editing', 'resume writing', 'logo design', 'affordable services globally'],
  verification: {
    google: '5I7AWkTuIwumOvWD3jFhyH9E7dPyweWxN7gGsNYBpUg',
  },
  openGraph: {
    title: 'Cheap Website Development in India | Stride Digital Services',
    description: 'Best price guaranteed digital services platform. Affordable website development, student services, and more. Serving clients worldwide.',
    url: 'https://stride-alldigitalservices.vercel.app',
    siteName: 'Stride',
    type: 'website',
    images: [
      {
        url: 'https://stride-alldigitalservices.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Stride - All Digital Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cheap Website Development in India | Stride',
    description: 'Best price guaranteed digital services. Affordable website development and more.',
    images: ['https://stride-alldigitalservices.vercel.app/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/stride-logo.jpg', type: 'image/jpeg' },
    ],
    apple: '/stride-logo.jpg',
    shortcut: '/stride-logo.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="5I7AWkTuIwumOvWD3jFhyH9E7dPyweWxN7gGsNYBpUg" />
      </head>
      <body className={`${poppins.variable} ${playfair.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
