import type { AppProps } from 'next/app'
import Nav from '@/components/Nav'
import '@/styles/globals.css'

// Wraps every Pages Router page: global layout, styles and providers.
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Nav />
      <main>
        <Component {...pageProps} />
      </main>
    </>
  )
}
