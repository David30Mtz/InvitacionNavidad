import React, { useEffect, useId, useRef, useState } from 'react'
import { Tree, Icon, Pine } from './Decor.jsx'

/* ========================================
   CONFIGURACIÓN DEL PUEBLO NAVIDEÑO
======================================== */

const houses = [
  [54, 55, 74, 62, '#8d4545'],
  [137, 34, 90, 86, '#506a59'],
  [242, 64, 66, 55, '#ac7655'],
  [332, 43, 84, 76, '#8a514e'],
  [430, 56, 72, 63, '#546b5b'],
  [530, 28, 86, 91, '#a87555'],
  [630, 60, 66, 59, '#7b4745'],
  [730, 39, 85, 80, '#476451'],
  [835, 55, 74, 64, '#a16f4e'],
  [930, 43, 82, 76, '#804b48']
]

/* ========================================
   PUEBLO NAVIDEÑO
======================================== */

export function Village({ className = '' }) {
  const id = useId().replace(/:/g, '')

  return (
    <svg
      className={`winter-village ${className}`}
      viewBox="0 0 1060 178"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}snow`} x2="0" y2="1">
          <stop stopColor="#d8e0d6" />
          <stop offset="1" stopColor="#719489" />
        </linearGradient>

        <linearGradient id={`${id}window`} x2="0" y2="1">
          <stop stopColor="#fff6c9" />
          <stop offset="1" stopColor="#dfa35a" />
        </linearGradient>
      </defs>

      <path
        d="M0 108 Q110 65 220 96 T440 95 T660 92 T880 94 T1060 80 V178 H0Z"
        fill="#739087"
        opacity=".43"
      />

      {[25, 115, 219, 318, 412, 508, 617, 705, 824, 920, 1030].map(
        (x, i) => (
          <g
            key={x}
            transform={`translate(${x} ${75 + (i % 3) * 11})`}
          >
            <path
              d="M0 -38 -20 2 -10 0 -27 29 -12 26 -33 51 33 51 12 26 27 29 10 0 20 2Z"
              fill="#234d3c"
            />

            <path
              d="M0 -38 -15 -4 3 -12 17 -3Z M-24 27 -6 19 10 24 21 25"
              fill="#c0d0bf"
              opacity=".85"
            />
          </g>
        )
      )}

      {houses.map(([x, y, w, h, c], i) => (
        <g
          key={x}
          transform={`translate(${x} ${y})`}
        >
          <rect
            x={w * .72}
            y="-17"
            width="12"
            height="25"
            rx="1"
            fill="#6c4e44"
          />

          <path
            d={`M-8 3 ${w / 2} -33 ${w + 8} 3Z`}
            fill="#253e34"
          />

          <rect
            width={w}
            height={h}
            rx="2"
            fill={c}
          />

          <path
            d={`M-10 3 ${w / 2} -34 ${w + 10} 3 ${w + 2} 9 ${w / 2} -24 -2 9Z`}
            fill="#eff0df"
          />

          {[.18, .62].map((v, j) => (
            <g
              className="village-window"
              key={v}
              style={{
                animationDelay: `${-(i + j) * .38}s`
              }}
            >
              <rect
                x={w * v}
                y="15"
                width="13"
                height="18"
                rx="2"
                fill={`url(#${id}window)`}
              />

              <path
                d={`M${w * v + 6.5} 16v16m-6 -8h12`}
                stroke="#926e44"
                strokeWidth="1"
              />
            </g>
          ))}

          <rect
            x={w * .43}
            y={h - 24}
            width="16"
            height="24"
            rx="7"
            fill="#283d35"
          />

          <circle
            cx={w * .43 + 12}
            cy={h - 11}
            r="1.3"
            fill="#e7c184"
          />

          <circle
            cx={w / 2}
            cy="7"
            r="5"
            fill="#244f3c"
            stroke="#d4b474"
            strokeWidth="1.5"
          />
        </g>
      ))}

      <path
        d="M0 128 Q100 116 200 132 T410 127 T640 130 T850 125 T1060 131 V178 H0Z"
        fill={`url(#${id}snow)`}
      />

      <path
        d="M0 151 Q140 135 270 152 T540 151 T810 151 T1060 146"
        fill="none"
        stroke="#faf1df"
        strokeOpacity=".4"
        strokeWidth="2"
      />
    </svg>
  )
}

/* ========================================
   CIELO Y TRINEO
======================================== */

export function SkyDetails() {
  return (
    <div className="christmas-sky" aria-hidden="true">
      <div className="sky-moon" />

      {Array.from({ length: 19 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37.1 + 9) % 100}%`,
            top: `${(i * 19.3 + 5) % 75}%`,
            animationDelay: `${-i * .38}s`
          }}
        />
      ))}

      <svg className="sleigh" viewBox="0 0 260 75">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 49h52q9 0 12-9l7-19H57l-9 18H17l-8-13H2l5 23ZM8 57h59q9 0 14-6M19 49v8m40-8v8M78 36 99 20m-19 23 27-13" />

          {[102, 151, 200].map(x => (
            <g
              key={x}
              transform={`translate(${x} 8)`}
            >
              <path d="M0 27q8-8 18-5l8-13 10-2 8 5-4 5-10-2-5 13-8 9H5ZM7 34l-6 12m16-12 12 9m-7-27-2-12 7 4 2-7m8 8 3-7 4 5" />
            </g>
          ))}
        </g>

        <path
          d="M12 27h30l-4 11H19Z"
          fill="#e6c48a"
          opacity=".85"
        />

        <circle
          cx="35"
          cy="18"
          r="5"
          fill="currentColor"
        />

        <path
          d="M29 17l8-12 4 12Z"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}

/* ========================================
   SEPARADOR NAVIDEÑO
======================================== */

export function FestiveBand() {
  return (
    <div className="festive-band" aria-hidden="true">
      <span>✦</span>
      <span>Amor</span>
      <i />
      <span>Familia</span>
      <i />
      <span>Gratitud</span>
      <span>✦</span>
    </div>
  )
}

/* ========================================
   DESEOS NAVIDEÑOS
======================================== */

const wishes = [
  {
    title: 'Amor',
    symbol: '♡',
    color: '#a7474d',
    message:
      'Que nunca nos falte un abrazo, una sonrisa y alguien con quien compartir la vida.'
  },
  {
    title: 'Paz',
    symbol: '✦',
    color: '#b08b4b',
    message:
      'Que esta Navidad nos regale tranquilidad y un hogar lleno de armonía.'
  },
  {
    title: 'Esperanza',
    symbol: '❄',
    color: '#477953',
    message:
      'Que cada luz encendida sea un nuevo motivo para soñar con un año mejor.'
  }
]

/* Partículas distribuidas sin cálculos
   aleatorios durante cada render. */

const globeParticles = Array.from(
  { length: 48 },
  (_, i) => ({
    id: i,
    x: (i * 37.71 + 7) % 100,
    size: 2 + (i % 4) * .85,
    duration: 5 + (i % 7) * .8,
    delay: -(i * 1.37),
    drift: (i % 2 === 0 ? 1 : -1) * (12 + i % 5 * 5)
  })
)

/* ========================================
   ESFERA INTERACTIVA
======================================== */

export function Wishes() {
  const [activeWish, setActiveWish] = useState(null)
  const [magic, setMagic] = useState(false)
  const [interaction, setInteraction] = useState(0)

  const magicTimer = useRef(null)

  useEffect(() => {
    return () => clearTimeout(magicTimer.current)
  }, [])

  function selectWish(index) {
    clearTimeout(magicTimer.current)

    setActiveWish(index)
    setMagic(true)
    setInteraction(previous => previous + 1)

    magicTimer.current = setTimeout(() => {
      setMagic(false)
    }, 12000)
  }

  return (
    <section className="section christmas-wishes-v3">

      <Pine className="pine-bottom" />

      <div className="inner">

        <header className="heading">

          <p className="eyebrow">
            UN PEQUEÑO MOMENTO DE MAGIA
          </p>

          <h2>Tres deseos de Navidad</h2>

          <div className="divider" aria-hidden="true">
            <span />
            ✦
            <span />
          </div>

          <p className="lead">
            Cada esfera guarda un deseo especial.
            Elige uno y deja que la magia cobre vida.
          </p>

        </header>

        <div className="magic-globe-layout">

          {/* ESFERA DE CRISTAL */}

          <div
            className={`magic-globe ${
              magic ? 'magic-globe--active' : ''
            }`}
            aria-hidden="true"
          >

            <div className="magic-globe__glass">

              {/* ILUMINACIÓN AMBIENTAL */}

              <div className="magic-globe__ambient" />

              <div className="magic-globe__moon" />

              {/* ESTRELLAS DEL FONDO */}

              <div className="magic-globe__sky">
                {Array.from({ length: 15 }, (_, i) => (
                  <span
                    key={i}
                    style={{
                      left: `${(i * 29 + 12) % 90}%`,
                      top: `${(i * 17 + 5) % 55}%`,
                      animationDelay: `${-i * .45}s`
                    }}
                  />
                ))}
              </div>

              {/* PAISAJE INTERIOR */}

              <div className="magic-globe__mountains" />

              <div className="magic-globe__ground" />

              {/* ÁRBOL NAVIDEÑO */}

              <div className="magic-globe__tree">

                <Tree />

              </div>

              {/* ESTRELLA DORADA */}

              <div className="magic-globe__star">

                <div className="magic-globe__star-halo" />

                <span className="magic-globe__star-core">
                  ★
                </span>

                <div className="magic-globe__star-rays" />

              </div>

              {/* NIEVE PERMANENTE */}

              <div className="magic-globe__snow">

                {globeParticles.map(particle => (
                  <span
                    key={particle.id}
                    className="magic-globe__flake"
                    style={{
                      '--x': `${particle.x}%`,
                      '--size': `${particle.size}px`,
                      '--duration': `${particle.duration}s`,
                      '--delay': `${particle.delay}s`,
                      '--drift': `${particle.drift}px`
                    }}
                  />
                ))}

              </div>

              {/* NIEVE ADICIONAL AL TOCAR UN DESEO */}

              <div className="magic-globe__extra-snow">

                {globeParticles.slice(0, 32).map(particle => (
                  <span
                    key={particle.id}
                    className="magic-globe__flake"
                    style={{
                      '--x': `${(particle.x + 19) % 100}%`,
                      '--size': `${particle.size + .5}px`,
                      '--duration': `${particle.duration * .55}s`,
                      '--delay': `${particle.delay}s`,
                      '--drift': `${particle.drift * 2}px`
                    }}
                  />
                ))}

              </div>

              {/* DESTELLOS AL SELECCIONAR */}

              {magic && (
                <div
                  key={interaction}
                  className="magic-globe__burst"
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        '--angle': `${i * 30}deg`,
                        '--distance': `${55 + (i % 3) * 22}px`,
                        '--delay': `${i * .035}s`
                      }}
                    >
                      ✦
                    </span>
                  ))}
                </div>
              )}

              {/* REFLEJOS DEL CRISTAL */}

              <div className="magic-globe__reflection" />

              <div className="magic-globe__shine" />

            </div>

            {/* BASE DE LA ESFERA */}

            <div className="magic-globe__base">

              <div className="magic-globe__base-border" />

              <span>✦</span>

              <p>FELICES FIESTAS</p>

              <span>✦</span>

            </div>

          </div>

          {/* PANEL DE DESEOS */}

          <div className="magic-wishes-panel">

            <div className="magic-wishes-options">

              {wishes.map((wish, index) => (
                <button
                  key={wish.title}
                  type="button"
                  aria-pressed={activeWish === index}
                  className={`magic-wish ${
                    activeWish === index
                      ? 'magic-wish--selected'
                      : ''
                  }`}
                  style={{
                    '--wish-color': wish.color
                  }}
                  onClick={() => selectWish(index)}
                >

                  <div className="magic-wish__ornament">
                    <span>{wish.symbol}</span>
                  </div>

                  <span className="magic-wish__label">
                    {wish.title}
                  </span>

                </button>
              ))}

            </div>

            <div
              className="magic-wish-message"
              aria-live="polite"
              aria-atomic="true"
            >

              <div
                key={interaction}
                className="magic-wish-message__content"
              >

                <span className="magic-wish-message__spark">
                  ✦
                </span>

                <h3>
                  {activeWish === null
                    ? 'Elige un deseo'
                    : wishes[activeWish].title}
                </h3>

                <p>
                  {activeWish === null
                    ? 'La magia de la Navidad está en las pequeñas cosas.'
                    : wishes[activeWish].message}
                </p>

              </div>

            </div>

            <p className="magic-wishes-hint">
              {magic
                ? 'Que la magia permanezca contigo...'
                : 'Toca cualquiera de las tres esferas.'}
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

/* ========================================
   COMPARTIR INVITACIÓN
======================================== */

export function ShareInvitation() {
  const [status, setStatus] = useState('')

  async function share() {
    const url = window.location.href.split('#')[0]

    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          text: '¡Celebremos juntos esta Navidad!',
          url
        })

        setStatus('')

      } else if (navigator.clipboard) {

        await navigator.clipboard.writeText(url)

        setStatus('¡Enlace copiado!')

      } else {

        setStatus(
          'Copia el enlace desde la barra de tu navegador.'
        )

      }

    } catch (e) {

      if (e.name !== 'AbortError') {
        setStatus(
          'Copia el enlace desde la barra de tu navegador.'
        )
      }

    }
  }

  return (
    <div className="share-invite">

      <button
        className="button button-gold"
        type="button"
        onClick={share}
      >
        <Icon name="send" size={17} />

        Compartir invitación
      </button>

      <p className="share-status" role="status">
        {status}
      </p>

    </div>
  )
}