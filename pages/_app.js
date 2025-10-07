import 'bootstrap/dist/css/bootstrap.min.css'
import Script from 'next/script'
import '../styles/globals.css'
import { StateProvider } from '../src/state/State'

export default function MyApp({ Component, pageProps }) {
  return (
    <StateProvider>
      {/* Load bootstrap JS only on client to avoid server "document is not defined" */}
      <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
      <Component {...pageProps} />
    </StateProvider>
  )
}
