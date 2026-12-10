import { useMantineColorScheme, useComputedColorScheme } from '@mantine/core'
import { IconMoon, IconSun } from '@tabler/icons-react'
import { pageConfig } from '@/uptime.config'
import { PageConfigLink } from '@/types/config'
import { useTranslation } from 'react-i18next'
import Logo from './Logo'

export default function Header({ style }: { style?: React.CSSProperties }) {
  const { t } = useTranslation('common')
  const { setColorScheme } = useMantineColorScheme()
  const scheme = useComputedColorScheme('light')

  const linkToElement = (link: PageConfigLink, i: number) => (
    <a
      key={i}
      href={link.link}
      target={link.link.startsWith('/') ? undefined : '_blank'}
      rel={link.link.startsWith('/') ? undefined : 'noopener'}
      className={link.highlight ? 'mx-primary' : undefined}
    >
      {link.label}
    </a>
  )

  const links = [{ label: t('Incidents'), link: '/incidents' }, ...(pageConfig.links || [])]

  return (
    <header className="mx-header" style={style}>
      <div className="mx-header-inner">
        <a href={pageConfig.homeUrl ?? '/'} aria-label="Megatrix">
          <Logo height={28} />
        </a>
        <nav className="mx-nav">
          {links.map(linkToElement)}
          <button
            className="mx-icon-btn"
            aria-label={scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={() => setColorScheme(scheme === 'dark' ? 'light' : 'dark')}
          >
            {scheme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}
          </button>
        </nav>
      </div>
    </header>
  )
}
