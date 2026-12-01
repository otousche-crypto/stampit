import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check, ChevronDown, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownContent, DropdownLabel, DropdownMenu, DropdownTrigger } from '@/components/ui/dropdown'
import { MenuItem } from '@/components/ui/menu-item'
import { cn } from '@/lib/utils'
import { copyText } from './CopyField'

/** How long "Copied" stays on the button. Not an animation timing. */
const COPIED_MS = 1600

type Option = { value: string; label: string }

/** Sparks of a successful copy: how many, and how long they fly (s). A flourish, off the spring tiers. */
const SPARKS = 12
const SPARK_S = 0.7

/** A burst of sparks from behind the button, in the brand's orange and the text colour. */
function CopyBurst() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10">
      {Array.from({ length: SPARKS }, (_, i) => {
        const angle = (i / SPARKS) * Math.PI * 2 + 0.3
        // Wider than tall, like the button it comes from.
        const reach = i % 2 ? 1 : 0.8
        return (
          <motion.span
            key={i}
            className={cn('absolute size-1.5 rounded-full', i % 3 ? 'bg-[#FF6B35]' : 'bg-foreground')}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(angle) * 120 * reach, y: Math.sin(angle) * 46 * reach, opacity: 0, scale: 0.3 }}
            transition={{ duration: SPARK_S, ease: [0.16, 1, 0.3, 1] }}
          />
        )
      })}
    </span>
  )
}

/**
 * A primary "Copy …" button joined to a chevron that opens a Fluid dropdown.
 * Picking an option selects it and copies its version at once; the main
 * button copies the selected one.
 */
export function SplitCopyButton<T extends string>({
  label,
  icon,
  menuLabel,
  options,
  selected,
  onSelect,
  valueFor,
  blocked = false,
  onBlocked,
}: {
  label: string
  icon: LucideIcon
  menuLabel: string
  options: (Option & { value: T })[]
  /** null: nothing picked yet (the neutral version). */
  selected: T | null
  onSelect: (value: T) => void
  /** The text to copy for an option (or the neutral version). */
  valueFor: (value: T | null) => string
  /** Something must be fixed first: clicks don't copy, they call onBlocked. */
  blocked?: boolean
  onBlocked?: () => void
}) {
  const [copied, setCopied] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), COPIED_MS)
    return () => window.clearTimeout(t)
  }, [copied])

  const copy = async (value: T | null) => {
    if (blocked) {
      onBlocked?.()
      return
    }
    setCopied(await copyText(valueFor(value)))
  }
  const checkedIndex = selected === null ? undefined : options.findIndex((o) => o.value === selected)

  return (
    <div className="relative isolate flex items-stretch gap-px">
      {copied && !reduced && <CopyBurst />}
      <Button
        variant="primary"
        size="compact"
        leadingIcon={copied ? Check : icon}
        className="flex-1 rounded-r-none"
        onClick={() => copy(selected)}
      >
        {copied ? 'Copied' : label}
      </Button>
      <DropdownMenu size="compact">
        <DropdownTrigger
          render={
            <Button variant="primary" size="icon-compact" className="rounded-l-none" aria-label={menuLabel}>
              <ChevronDown />
            </Button>
          }
        />
        <DropdownContent align="end" checkedIndex={checkedIndex}>
          <DropdownLabel>{menuLabel}</DropdownLabel>
          {options.map((option, index) => (
            <MenuItem
              key={option.value}
              index={index}
              label={option.label}
              checked={option.value === selected}
              onSelect={() => {
                onSelect(option.value)
                void copy(option.value)
              }}
            />
          ))}
        </DropdownContent>
      </DropdownMenu>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}
