import type { SVGProps } from 'react'

/**
 * Small line-icon set (stroke-based, inherits currentColor).
 * Using real icons instead of emoji/symbols keeps the UI feeling crafted.
 */

export type IconName =
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'arrow-right'
  | 'check'
  | 'mower'
  | 'leaf'
  | 'scissors'
  | 'snowflake'
  | 'calendar'
  | 'medal'
  | 'shield'
  | 'sparkle'
  | 'star'
  | 'menu'
  | 'close'
  | 'quote'

const paths: Record<IconName, JSX.Element> = {
  phone: (
    <path d="M6.5 3.5c.4 0 .8.3 1 .7l1 2.4c.2.5.1 1-.3 1.4l-1 1a11 11 0 0 0 4.6 4.6l1-1c.4-.4.9-.5 1.4-.3l2.4 1c.4.2.7.6.7 1v2.7c0 .8-.7 1.5-1.5 1.4A14 14 0 0 1 3.4 5.5 1.4 1.4 0 0 1 4.8 4h1.7Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4-4.5 7-8 7-11a7 7 0 1 0-14 0c0 3 3 6.5 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  mower: (
    <>
      <path d="M3 16h9l2-6h4" />
      <path d="M17 10V6h3" />
      <circle cx="6.5" cy="18.5" r="2" />
      <circle cx="16" cy="18.5" r="2" />
    </>
  ),
  leaf: (
    <>
      <path d="M4 20c0-8 6-14 16-14 0 10-6 14-14 14" />
      <path d="M6 18C9 13 13 10 17 9" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8 8l12 8M8 16 20 8" />
    </>
  ),
  snowflake: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5" />
      <path d="M12 6l2-2M12 6l-2-2M12 18l2 2M12 18l-2 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="14" r="5" />
      <path d="M9 9 7 3h10l-2 6M12 12.5l1 2 2 .2-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 14.7l2-.2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" />,
  star: <path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.2l5.9-.8Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M6 18 18 6" />,
  quote: (
    <path d="M9 7c-2.5 1-4 3-4 6v4h5v-5H7c0-2 .8-3.5 2.5-4L9 7Zm9 0c-2.5 1-4 3-4 6v4h5v-5h-3c0-2 .8-3.5 2.5-4L18 7Z" />
  ),
}

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName
  size?: number
}

export default function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
