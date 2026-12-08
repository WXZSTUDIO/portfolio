type Props = { variant: 'a' | 'b' | 'c' }

// Illustrated executive busts — deliberately geometric, never initials.
export default function Portrait({ variant }: Props) {
  const skin = variant === 'a' ? '#E9C6A6' : variant === 'b' ? '#C9956A' : '#D9B08C'
  const cloth = variant === 'a' ? '#0F766E' : variant === 'b' ? '#16181D' : '#C26D3D'
  const hair = variant === 'a' ? '#2C2724' : variant === 'b' ? '#171513' : '#4A3A30'
  const bg = variant === 'a' ? '#E6E2D8' : variant === 'b' ? '#EDEAE2' : '#E3DED3'

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="合作方角色插画头像">
      <rect width="120" height="120" fill={bg} />
      <circle cx="60" cy="46" r="26" fill={hair} />
      <ellipse cx="60" cy="52" rx="20" ry="24" fill={skin} />
      <path d="M40 46 Q60 30 80 46 Q74 36 60 36 Q46 36 40 46Z" fill={hair} />
      <circle cx="53" cy="52" r="1.6" fill="#16181D" />
      <circle cx="67" cy="52" r="1.6" fill="#16181D" />
      <path d="M55 64 Q60 68 65 64" fill="none" stroke="#8A5A47" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22 120 Q24 84 60 82 Q96 84 98 120Z" fill={cloth} />
      <path d="M50 82 L60 96 L70 82" fill="none" stroke="#F6F4EF" strokeWidth="2" opacity="0.85" />
      {variant === 'c' && <circle cx="92" cy="30" r="9" fill="#C26D3D" opacity="0.25" />}
    </svg>
  )
}
