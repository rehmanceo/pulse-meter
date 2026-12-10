import { pageConfig } from '@/uptime.config'

export default function Footer() {
  if (pageConfig.customFooter === '') return null
  return (
    <footer className="mx-footer">
      <div className="mx-container">
        {pageConfig.customFooter ? (
          <div dangerouslySetInnerHTML={{ __html: pageConfig.customFooter }} />
        ) : (
          <>© {new Date().getFullYear()} Megatrix</>
        )}
      </div>
    </footer>
  )
}
