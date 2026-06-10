import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
  /** 'color' usa verde+azul (sobre fondo claro). 'white' es monocromo blanco. */
  variant?: 'color' | 'white'
  animated?: boolean
}

/**
 * Logo Dr. InmunoLab recreado en SVG vectorial a partir del logo original.
 * "Dr." en verde + isotipo (tubo) + "inmuno" en verde + "lab" en azul.
 */
export default function Logo({ className = '', variant = 'color', animated = true }: LogoProps) {
  const green = variant === 'white' ? '#ffffff' : '#1FA64A'
  const blue = variant === 'white' ? '#ffffff' : '#0098DA'

  const Tube = animated ? motion.g : 'g'
  const tubeProps = animated
    ? {
        initial: { y: -2 },
        animate: { y: [-2, 2, -2] },
        transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' as const },
      }
    : {}

  return (
    <svg
      viewBox="0 0 260 64"
      className={className}
      role="img"
      aria-label="Dr. InmunoLab"
      fill="none"
    >
      {/* "Dr." */}
      <text
        x="0"
        y="46"
        fontFamily="Plus Jakarta Sans, Poppins, sans-serif"
        fontWeight="800"
        fontSize="38"
        fill={green}
      >
        Dr.
      </text>

      {/* Isotipo: tubo de ensayo con burbujas, hace de "i" */}
      <Tube {...(tubeProps as object)}>
        <circle cx="64" cy="10" r="5" fill={blue} />
        <circle cx="73" cy="7" r="2.4" fill={blue} />
        <circle cx="75" cy="16" r="4" fill={blue} />
        <circle cx="61" cy="20" r="2.2" fill={blue} />
        <rect x="60" y="24" width="13" height="3.4" rx="1.7" fill={blue} />
        <path d="M61.5 27.4 h10 v16 a5 5 0 0 1 -10 0 z" fill={blue} />
        <circle cx="66" cy="36" r="1.4" fill="#fff" />
        <circle cx="64" cy="41" r="1" fill="#fff" />
      </Tube>

      {/* "nmuno" */}
      <text
        x="80"
        y="46"
        fontFamily="Plus Jakarta Sans, Poppins, sans-serif"
        fontWeight="800"
        fontSize="38"
        fill={green}
      >
        nmuno
      </text>
      {/* "lab" en azul */}
      <text
        x="206"
        y="46"
        fontFamily="Plus Jakarta Sans, Poppins, sans-serif"
        fontWeight="800"
        fontSize="38"
        fill={blue}
      >
        lab
      </text>
    </svg>
  )
}
