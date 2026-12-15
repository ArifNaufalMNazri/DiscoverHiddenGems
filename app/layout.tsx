import type { ChildrenProps } from "./types";
import './globals.css'

export default function RootLayout({ children }: ChildrenProps) {

  return (
    <html lang="en">
      <head>
        <meta charSet = "UTF-8"/>
        <title>Discover Hidden Gems</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
