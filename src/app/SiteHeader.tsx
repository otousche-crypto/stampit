import { Link, useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { CHANNELS } from '@/badge/channels'
import { GITHUB_URL } from '@/config/site'
import type { IconComponentProps } from '@/lib/icon-context'
import { fontWeights } from '@/lib/font-weight'
import { typeClass } from '@/lib/type-scale'
import { cn } from '@/lib/utils'
import { AppearanceSwitch } from './AppearanceSwitch'

/** Height of the fixed header; pages leave this much room at the top. */
export const HEADER_HEIGHT = 'h-14'

function GithubIcon({ size = 16, className }: IconComponentProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
      <path d={CHANNELS.github.icon.d} />
    </svg>
  )
}

/** Stampit · Light / Dark · GitHub, fixed on top of every page while scrolling. */
export function SiteHeader() {
  const { pathname } = useLocation()
  return (
    <header
      className={cn(
        // Fully transparent; the bar itself lets clicks through, only its items catch them.
        'pointer-events-none fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6',
        HEADER_HEIGHT,
      )}
    >
      <Link
        to="/"
        onClick={() => pathname === '/' && window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={cn('group pointer-events-auto flex items-center gap-2 justify-self-start rounded-md px-1 text-foreground', typeClass('title'))}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {/* The favicon's mark; its arrow leans out on hover. */}
        <svg viewBox="0 0 32 32" width={20} height={20} aria-hidden="true" className="shrink-0">
          <rect width="32" height="32" rx="16" fill="#FF6B35" />
          <path
            d="M11 21 21 11M13 11h8v8"
            fill="none"
            stroke="#fff"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 ease-out group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
          />
        </svg>
        Stampit
      </Link>
      <AppearanceSwitch />
      <Button asChild variant="ghost" size="compact" leadingIcon={GithubIcon} className="pointer-events-auto justify-self-end">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          {/* Icon only on phones, where the Light / Dark switch takes the middle. */}
          <span className="max-sm:sr-only">View on GitHub</span>
        </a>
      </Button>
    </header>
  )
}
