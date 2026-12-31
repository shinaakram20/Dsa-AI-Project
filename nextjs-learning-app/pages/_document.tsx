import { Head, Html, Main, NextScript } from 'next/document'

// Server only: customises the <html> and <body> shell.
export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
