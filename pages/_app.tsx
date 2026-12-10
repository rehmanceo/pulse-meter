import '@mantine/core/styles.css'
import '@/styles/megatrix.css'
import type { AppProps } from 'next/app'
import { MantineProvider, createTheme } from '@mantine/core'
import { IBM_Plex_Sans, Schibsted_Grotesk } from 'next/font/google'
import NoSsr from '@/components/NoSsr'
import '@/util/i18n'

const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'] })
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], weight: ['600', '700', '800'] })

const theme = createTheme({
  fontFamily: 'var(--font-body)',
  headings: { fontFamily: 'var(--font-head)' },
  primaryColor: 'blue',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NoSsr>
      <style jsx global>{`
        :root {
          --font-body: ${plex.style.fontFamily}, system-ui, sans-serif;
          --font-head: ${schibsted.style.fontFamily}, system-ui, sans-serif;
        }
      `}</style>
      <MantineProvider theme={theme} defaultColorScheme="auto">
        <Component {...pageProps} />
      </MantineProvider>
    </NoSsr>
  )
}
