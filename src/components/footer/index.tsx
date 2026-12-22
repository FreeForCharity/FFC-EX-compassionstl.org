'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { MANAGE_THIS_SITE_TEXT, manageThisSiteHref } from '@/lib/manage-this-site'

/**
 * Per-page footer lines, matching the source site: each page carries its own
 * one-line footer. Pages without a specific line (policy pages, 404) fall
 * back to the homepage line.
 */
function footerContent(pathname: string | null, year: number): React.ReactNode {
  switch (pathname) {
    case '/resources':
      return (
        <>
          CompassionSTL – Resources compiled from community agencies. Always call ahead to confirm
          services.
        </>
      )
    case '/social-workers':
      return <>CompassionSTL – Building a network of care for families and individuals.</>
    case '/education-career':
      return <>CompassionSTL – Empowering your future through education and career resources.</>
    case '/disclaimer':
      return <>CompassionSTL – Use information wisely.</>
    default:
      return (
        <>
          CompassionSTL © {year} – Connecting neighbors with care.
          <br />
          For emergencies, call 911.
        </>
      )
  }
}

const Footer: React.FC = () => {
  const pathname = usePathname()
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])
  return (
    <footer className="cstl-footer">
      <p>{footerContent(pathname, currentYear)}</p>
      <p className="cstl-footer-credits">
        Website hosted by{' '}
        <a href="https://freeforcharity.org" target="_blank" rel="noopener noreferrer">
          Free For Charity
        </a>
        {manageThisSiteHref() && (
          <>
            {' | '}
            {/* FFC footer standard: "Manage this site" goes to this site's own
                  repository README, which explains how the charity's team edits
                  the site. Keep it when customizing. */}
            <a href={manageThisSiteHref() ?? undefined} rel="noopener">
              {MANAGE_THIS_SITE_TEXT}
            </a>
          </>
        )}{' '}
        |{' '}
        <a
          href="https://github.com/FreeForCharity/FFC-EX-compassionstl.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Source code on GitHub
        </a>{' '}
        |{' '}
        {/* Persistent consent re-entry point (withdrawing consent must stay
            as easy as giving it): reopens the preferences modal the
            cookie-consent banner registers on window. */}
        <button
          type="button"
          aria-haspopup="dialog"
          className="cstl-footer-cookie-prefs"
          onClick={() => window.openCookiePreferences?.()}
        >
          Cookie Preferences
        </button>
      </p>
    </footer>
  )
}

export default Footer
