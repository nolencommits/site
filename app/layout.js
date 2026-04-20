import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import PageTransition from './components/PageTransition'

const inter = Inter({ subsets: ['latin'] })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata = {
  title: 'Tailored Solutions',
  description: 'Future-Proofing Schools.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body className={`${inter.className} ${manrope.variable}`}>
        <PageTransition>
          {children}
        </PageTransition>
      </body>
    </html>
  )
}
