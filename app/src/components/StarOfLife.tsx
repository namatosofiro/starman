interface Props {
  className?: string
  size?: number
}

export default function StarOfLife({ className = '', size = 28 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Three overlapping rectangles forming the 6-pointed star */}
      <rect x="43" y="7" width="14" height="86" rx="5" fill="#1a56a0" />
      <rect x="43" y="7" width="14" height="86" rx="5" fill="#1a56a0" transform="rotate(60 50 50)" />
      <rect x="43" y="7" width="14" height="86" rx="5" fill="#1a56a0" transform="rotate(120 50 50)" />

      {/* Rod of Asclepius — staff */}
      <line x1="50" y1="26" x2="50" y2="78" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
      {/* Top crossbar */}
      <line x1="44" y1="29" x2="56" y2="29" stroke="white" strokeWidth="3" strokeLinecap="round" />
      {/* Snake body */}
      <path
        d="M50,36 Q59,41 50,48 Q41,55 50,62 Q59,67 54,74"
        stroke="white"
        strokeWidth="2.8"
        fill="none"
        strokeLinecap="round"
      />
      {/* Snake head */}
      <circle cx="54" cy="74" r="2.5" fill="white" />
    </svg>
  )
}
