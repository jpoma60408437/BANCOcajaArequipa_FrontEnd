/**
 * Logo de marca de Caja Arequipa.
 * Isotipo: monograma "CA" sobre fondo verde institucional, inspirado
 * en la identidad de Caja Arequipa (verde + amarillo).
 *
 * @param {Object} props
 * @param {number}  [props.size=44]          Tamaño del isotipo en px.
 * @param {boolean} [props.wordmark=true]    Mostrar el texto "Caja Arequipa".
 * @param {'dark'|'light'} [props.variant='dark'] Color del texto.
 * @param {string}  [props.subtitle='BANCA POR INTERNET'] Texto secundario bajo el nombre.
 */

export default function Logo({
  size = 44,
  wordmark = true,
  variant = 'dark',
  subtitle = 'BANCA POR INTERNET',
}) {
  const textColor = variant === 'light' ? '#ffffff' : '#00723a'
  const subColor = variant === 'light' ? 'rgba(255,255,255,.85)' : '#6b7b73'
  const nameSize = Math.round(size * 0.5)
  const subSize = Math.max(9, Math.round(size * 0.23))

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Caja Arequipa"
        role="img"
      >
        <rect x="2" y="2" width="44" height="44" rx="10" fill="#009045" />
        <path
          d="M24 10 L36 17.5 V32.5 L24 40 L12 32.5 V17.5 Z"
          fill="none"
          stroke="#ffc20e"
          strokeWidth="2.5"
        />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fontFamily="Segoe UI, Roboto, Arial, sans-serif"
          fontWeight="800"
          fontSize="15"
          fill="#ffffff"
        >
          CA
        </text>
      </svg>

      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.04 }}>
          <span
            style={{
              fontWeight: 800,
              fontSize: nameSize,
              color: textColor,
              letterSpacing: '-0.5px',
            }}
          >
            Caja Arequipa
          </span>
          {subtitle && (
            <span
              style={{
                fontSize: subSize,
                fontWeight: 700,
                color: subColor,
                letterSpacing: '1.2px',
              }}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  )
}
