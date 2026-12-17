import type { SantaPose } from '../data'

interface Props {
  pose: SantaPose
  talking: boolean
}

const RED = '#d42426'
const RED_DARK = '#b51c1e'
const SKIN = '#f8cfae'
const MITTEN = '#1f5f3a'

/** Papá Noel dibujado en SVG, con distintas poses. */
export function Santa({ pose, talking }: Props) {
  const armsUp = pose === 'shout'
  const phone = pose === 'phone'

  return (
    <svg
      className={`santa-svg pose-${pose}`}
      viewBox="0 0 220 280"
      role="img"
      aria-label="Papá Noel"
    >
      {/* cuerpo */}
      <path d="M28 282 Q28 188 110 178 Q192 188 192 282 Z" fill={RED} />
      <rect x="99" y="184" width="22" height="98" fill="#fff" />
      <rect x="32" y="236" width="156" height="18" fill="#2b1d16" />
      <rect x="95" y="231" width="30" height="28" rx="4" fill="none" stroke="#f6c945" strokeWidth="5" />

      {/* brazo izquierdo */}
      {armsUp ? (
        <g className="arm-wave-left">
          <path d="M48 204 Q14 168 30 126" stroke={RED_DARK} strokeWidth="26" strokeLinecap="round" fill="none" />
          <circle cx="30" cy="122" r="15" fill={MITTEN} />
        </g>
      ) : (
        <g>
          <path d="M48 204 Q20 236 36 262" stroke={RED_DARK} strokeWidth="26" strokeLinecap="round" fill="none" />
          <circle cx="36" cy="266" r="15" fill={MITTEN} />
        </g>
      )}

      {/* brazo derecho */}
      {armsUp ? (
        <g className="arm-wave-right">
          <path d="M172 204 Q206 168 190 126" stroke={RED_DARK} strokeWidth="26" strokeLinecap="round" fill="none" />
          <circle cx="190" cy="122" r="15" fill={MITTEN} />
        </g>
      ) : phone ? null : (
        <g>
          <path d="M172 204 Q200 236 184 262" stroke={RED_DARK} strokeWidth="26" strokeLinecap="round" fill="none" />
          <circle cx="184" cy="266" r="15" fill={MITTEN} />
        </g>
      )}

      {/* cabeza */}
      <circle cx="70" cy="120" r="9" fill={SKIN} />
      <circle cx="150" cy="120" r="9" fill={SKIN} />
      <circle cx="110" cy="116" r="40" fill={SKIN} />

      {/* barba */}
      <path d="M66 116 Q62 196 110 204 Q158 196 154 116 Q142 152 110 150 Q78 152 66 116 Z" fill="#fff" />
      <circle cx="74" cy="160" r="12" fill="#fff" />
      <circle cx="146" cy="160" r="12" fill="#fff" />
      <circle cx="92" cy="190" r="12" fill="#fff" />
      <circle cx="128" cy="190" r="12" fill="#fff" />

      {/* mejillas */}
      <circle cx="84" cy="124" r="8" fill="#f29b9b" opacity="0.6" />
      <circle cx="136" cy="124" r="8" fill="#f29b9b" opacity="0.6" />

      {/* ojos */}
      {pose === 'shout' ? (
        <g stroke="#2b2b2b" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M88 108 Q95 100 102 108" />
          <path d="M118 108 Q125 100 132 108" />
        </g>
      ) : (
        <g>
          <ellipse cx="95" cy="106" rx="4.5" ry={pose === 'ring' || phone ? 6.5 : 5} fill="#2b2b2b" />
          <ellipse cx="125" cy="106" rx="4.5" ry={pose === 'ring' || phone ? 6.5 : 5} fill="#2b2b2b" />
          <circle cx="96.5" cy="104" r="1.5" fill="#fff" />
          <circle cx="126.5" cy="104" r="1.5" fill="#fff" />
        </g>
      )}

      {/* cejas */}
      <g stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none">
        {phone ? (
          <>
            <path d="M86 94 Q95 98 104 92" />
            <path d="M116 92 Q125 98 134 94" />
          </>
        ) : (
          <>
            <path d="M86 96 Q95 89 104 95" />
            <path d="M116 95 Q125 89 134 96" />
          </>
        )}
      </g>

      {/* boca */}
      <ellipse
        className={talking ? 'mouth talking' : 'mouth'}
        cx="110"
        cy="146"
        rx={pose === 'shout' ? 11 : 7}
        ry={pose === 'shout' ? 11 : 5}
        fill="#7a2a2a"
      />

      {/* nariz y bigote */}
      <circle cx="110" cy="124" r="8" fill="#e98b80" />
      <path d="M110 132 Q94 122 80 136 Q96 144 110 137 Q124 144 140 136 Q126 122 110 132 Z" fill="#fff" />

      {/* gorro */}
      <path
        d="M72 84 C 74 40, 118 16, 160 38 C 174 46, 182 60, 182 74 L 168 76 C 162 64, 152 58, 146 60 L 148 84 Z"
        fill={RED}
      />
      <rect x="64" y="76" width="92" height="22" rx="11" fill="#fff" />
      <circle cx="181" cy="78" r="13" fill="#fff" />

      {/* brazo con teléfono, por delante de la cara */}
      {phone && (
        <g className="arm-phone">
          <path d="M172 206 Q214 176 168 134" stroke={RED_DARK} strokeWidth="26" strokeLinecap="round" fill="none" />
          <rect x="150" y="86" width="20" height="44" rx="5" fill="#222" transform="rotate(14 160 108)" />
          <rect x="153" y="91" width="14" height="30" rx="2" fill="#4fc3f7" transform="rotate(14 160 108)" />
          <circle cx="166" cy="132" r="15" fill={MITTEN} />
        </g>
      )}
    </svg>
  )
}
