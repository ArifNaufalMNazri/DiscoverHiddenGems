//Dependencies
import type { ChildrenProps } from "./types";
import './globals.css'
import { Jersey_20 } from 'next/font/google'
import Header from "./components/Header";
import Footer from "./components/Footer"
import { Analytics } from "@vercel/analytics/next";

const Jersey20 = Jersey_20({
  weight: ['400'],
  subsets: ['latin']
})

export default function RootLayout({ children }: ChildrenProps) {

  return (
    <html lang="en" className = {Jersey20.className}>
      <head>
        <meta charSet = "UTF-8"/>
        <title>Discover Hidden Gems</title>
      </head>
      
      <body>
        <Header />
        {children}
        <Analytics />
        <Footer />
      </body>
    </html>
  );
}
