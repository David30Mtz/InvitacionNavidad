import React, {
  useEffect,
  useRef,
  useState
} from 'react'

import {
  invitation,
  dateLabel,
  timeLabel,
  confirmationMessage
} from './data/invitation.js'

import {
  Snow,
  Lights,
  Pine,
  Tree,
  Icon,
  Baubles
} from './components/Decor.jsx'

import {
  Village,
  SkyDetails,
  FestiveBand,
  Wishes
} from './components/ChristmasExperience.jsx'

import {
  ChristmasFireplace,
  ChristmasTrain,
  ChristmasFinale
} from './components/ChristmasMagic.jsx'

/* ========================================
   ESCENARIO NAVIDEÑO
======================================== */

function Scene({ children, className = '' }) {
  return (
    <section className={`scene ${className}`}>
      <div className="scene-glow" />

      <SkyDetails />
      <Village />

      <Pine className="pine-left" />
      <Pine className="pine-right" />

      <Lights />
      <Baubles />
      <Snow />

      <div className="scene-content">
        {children}
      </div>
    </section>
  )
}

/* ========================================
   REGALO NAVIDEÑO
======================================== */

function Gift({ opening = false }) {
  return (
    <div
      className={`gift ${opening ? 'gift--opening' : ''}`}
      aria-hidden="true"
    >
      <div className="gift-halo" />

      <div className="gift-sparks" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i
            key={i}
            style={{
              '--angle': `${i * 22.5}deg`,
              '--distance': `${90 + (i % 4) * 28}px`,
              '--delay': `${(i % 4) * .07}s`
            }}
          >
            ✦
          </i>
        ))}
      </div>

      <div className="gift-letter">
        <small>CON MUCHO CARIÑO</small>

        <span>
          Feliz
          <br />
          Navidad
        </span>

        <i>✦</i>
      </div>

      <div className="gift-box">
        <div className="gift-ribbon" />
      </div>

      <div className="gift-lid">
        <div className="gift-ribbon" />

        <div className="gift-bow">
          <i />
          <i />
          <b />
        </div>
      </div>

      <div className="gift-seal">
        ✦
      </div>
    </div>
  )
}

/* ========================================
   ENCABEZADOS
======================================== */

function Heading({ eyebrow, title, children }) {
  return (
    <header className="heading">
      <p className="eyebrow">
        {eyebrow}
      </p>

      <h2>{title}</h2>

      <div className="divider" aria-hidden="true">
        <span />
        ✦
        <span />
      </div>

      {children && (
        <p className="lead">
          {children}
        </p>
      )}
    </header>
  )
}

/* ========================================
   ANIMACIÓN AL DESPLAZARSE
======================================== */

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element || !('IntersectionObserver' in window)) {
      setShown(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setShown(true)
          observer.disconnect()
        }
      },
      {
        threshold: .08
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'shown' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

/* ========================================
   CUENTA REGRESIVA
======================================== */

function Countdown() {
  function remaining() {
    return Math.max(
      0,
      Math.floor(
        (Date.parse(invitation.date) - Date.now()) / 1000
      )
    )
  }

  const [seconds, setSeconds] = useState(remaining)

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(remaining())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const vals = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60
  ]

  return (
    <section className="section countdown dark">
      <Snow />

      <div className="inner">
        <Heading
          eyebrow="La magia se acerca"
          title="Cada segundo cuenta"
        >
          Ya casi llega la noche que estamos esperando.
        </Heading>

        <Reveal className="count-grid">
          {['Días', 'Horas', 'Minutos', 'Segundos'].map(
            (label, i) => (
              <div className="count-tile" key={label}>
                <strong>
                  {String(vals[i]).padStart(2, '0')}
                </strong>

                <span>{label}</span>
              </div>
            )
          )}
        </Reveal>

        <p className="count-note">
          {seconds === 0
            ? '¡Llegó la celebración!'
            : dateLabel}
        </p>
      </div>
    </section>
  )
}

/* ========================================
   GUARDAR FECHA EN CALENDARIO
======================================== */

function saveDate() {
  const start = new Date(invitation.date)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')

  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')

  const esc = s => String(s)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
  const data = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Red Orbe Studio//Navidad//ES',
    'BEGIN:VEVENT',
    `UID:navidad-${start}@redorbe.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `SUMMARY:${esc(invitation.title)}`,
    `LOCATION:${esc(invitation.venue + ', ' + invitation.address)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    ''
  ].join('\r\n')

  const url = URL.createObjectURL(
    new Blob(
      [data],
      {
        type: 'text/calendar;charset=utf-8'
      }
    )
  )

  const a = document.createElement('a')

  a.href = url
  a.download = 'Cena-navideña.ics'

  document.body.append(a)
  a.click()
  a.remove()

  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 1000)
}

/* ========================================
   DETALLES DEL EVENTO
======================================== */

function Details() {
  const date = new Date(invitation.date)

  const dateFormat = options =>
    new Intl.DateTimeFormat('es-MX', {
      timeZone: 'America/Mexico_City',
      ...options
    }).format(date)

  return (
    <section className="section paper">
      <div className="inner">
        <Heading
          eyebrow="Reserva la noche"
          title="Nos vemos en Navidad"
        >
          Una mesa, una familia y muchos motivos para celebrar.
        </Heading>

        <Reveal className="details-card">
          <div className="date-medallion">
            <span>
              {dateFormat({ month: 'long' })}
            </span>

            <strong>
              {dateFormat({ day: 'numeric' })}
            </strong>

            <span>
              {dateFormat({ weekday: 'long' })}
            </span>
          </div>

          <div className="detail-list">
            <div>
              <Icon name="calendar" />

              <p>
                <small>Fecha</small>
                <strong>{dateLabel}</strong>
              </p>
            </div>

            <div>
              <Icon name="clock" />

              <p>
                <small>Hora</small>
                <strong>{timeLabel}</strong>
              </p>
            </div>

            <div>
              <Icon name="pin" />

              <p>
                <small>Lugar</small>
                <strong>{invitation.venue}</strong>
                <span>{invitation.address}</span>
              </p>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className="button button-green"
              onClick={saveDate}
            >
              <Icon name="calendar" size={18} />
              Guardar fecha
            </button>

            {invitation.mapUrl && (
              <a
                className="button button-outline"
                href={invitation.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="pin" size={18} />
                Ver ubicación
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ========================================
   AGENDA NAVIDEÑA
======================================== */

function Agenda() {
  const icons = [
    'spark',
    'heart',
    'gift',
    'spark'
  ]

  return (
    <section className="section agenda paper">
      <div className="inner">
        <Heading
          eyebrow="Una noche especial"
          title="Nuestra celebración"
        />

        <div className="timeline">
          {invitation.agenda.map((item, i) => (
            <Reveal
              className="timeline-item"
              key={item.title}
            >
              <div className="timeline-dot">
                <Icon
                  name={icons[i % icons.length]}
                  size={22}
                />
              </div>

              <article>
                <p className="eyebrow">
                  {item.time}
                </p>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="dress">
          <Icon name="spark" size={30} />

          <h3>Código de vestimenta</h3>

          <p>{invitation.dress}</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ========================================
   CONFIRMACIÓN DE ASISTENCIA
======================================== */

function RSVP() {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState('')
  const [guests, setGuests] = useState('1')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const guestOptions = [1, 2, 3, 4, 5, 6]

  const validPhone =
    /^\d{10,15}$/.test(invitation.whatsapp)

  const demoMode =
    invitation.demo || !validPhone

  function reset() {
    setError('')
    setMessage('')
    setCopied(false)
  }

  function submit(e) {
    e.preventDefault()

    if (!name.trim()) {
      setError('Escribe tu nombre.')
      return
    }

    if (!attendance) {
      setError('Selecciona si podrás asistir.')
      return
    }

    if (
      attendance === 'yes' &&
      !guestOptions.includes(Number(guests))
    ) {
      setError('Selecciona entre 1 y 6 personas.')
      return
    }

    const text = confirmationMessage(
      name,
      attendance,
      guests
    )

    setError('')
    setMessage(text)

    if (!demoMode) {
      window.open(
        `https://wa.me/${invitation.whatsapp}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer'
      )
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)

      setCopied(true)
      setError('')
    } catch {
      setCopied(false)

      setError(
        'Selecciona el texto para copiarlo manualmente.'
      )
    }
  }

  return (
    <section className="section rsvp dark">
      <Snow />

      <div className="inner">
        <Heading
          eyebrow="Tu presencia es nuestro regalo"
          title="¿Nos acompañas?"
        >
          Confirma tu asistencia para preparar una noche inolvidable.
        </Heading>

        <Reveal className="rsvp-card">
          <form onSubmit={submit} noValidate>

            <label htmlFor="name">
              Tu nombre
            </label>

            <input
              id="name"
              value={name}
              placeholder="Escribe tu nombre completo"
              autoComplete="name"
              maxLength={120}
              onChange={e => {
                setName(e.target.value)
                reset()
              }}
            />

            <fieldset>
              <legend>¿Podrás asistir?</legend>

              {[
                ['yes', 'Sí, con mucho gusto'],
                ['no', 'No podré acompañarlos']
              ].map(([value, label]) => (
                <label
                  key={value}
                  className={`option ${
                    attendance === value
                      ? 'selected'
                      : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value={value}
                    checked={attendance === value}
                    onChange={() => {
                      setAttendance(value)
                      setGuests('1')
                      reset()
                    }}
                  />

                  {label}
                </label>
              ))}
            </fieldset>

            {attendance === 'yes' && (
              <div className="guests">
                <label htmlFor="guests">
                  Número de asistentes
                </label>

                <select
                  id="guests"
                  value={guests}
                  onChange={e => {
                    setGuests(e.target.value)
                    reset()
                  }}
                >
                  {guestOptions.map(n => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'persona' : 'personas'}
                    </option>
                  ))}
                </select>

                <p className="note">
                  Inclúyete en el total de asistentes.
                </p>
              </div>
            )}

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            <button
              className="button button-red submit"
              type="submit"
            >
              <Icon name="send" size={18} />

              {demoMode
                ? 'Preparar confirmación'
                : 'Confirmar por WhatsApp'}
            </button>

            {demoMode && (
              <p className="note centered">
                Modo demostración · no se envía a ningún número.
              </p>
            )}

            {message && (
              <div
                className="message-preview"
                role="status"
              >
                <pre>{message}</pre>

                <button
                  type="button"
                  className="button button-outline"
                  onClick={copy}
                >
                  {copied ? '¡Copiado!' : 'Copiar mensaje'}
                </button>

                {!demoMode && (
                  <a
                    href={`https://wa.me/${invitation.whatsapp}?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir WhatsApp de nuevo
                  </a>
                )}
              </div>
            )}

          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ========================================
   APLICACIÓN PRINCIPAL
======================================== */

export default function App() {
  const [step, setStep] = useState('intro')
  const [playing, setPlaying] = useState(false)
  const [transition, setTransition] = useState(false)

  const audio = useRef(null)
  const timer = useRef(null)
  const transitionTimer = useRef(null)
  const openingLock = useRef(false)

  const year = new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    timeZone: 'America/Mexico_City'
  }).format(new Date(invitation.date))

  useEffect(() => {
    return () => {
      clearTimeout(timer.current)
      clearTimeout(transitionTimer.current)
    }
  }, [])

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    })
  }, [step])

  /* APERTURA CINEMATOGRÁFICA */

  function open() {
    if (step !== 'intro' || openingLock.current) {
      return
    }

    openingLock.current = true

    setStep('opening')

    if (audio.current) {
      audio.current.volume = .3
      audio.current.play().catch(() => {})
    }

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduced) {
      setStep('content')
      return
    }

    // Primero dejamos que el regalo se abra
    // y la carta salga completamente.

    transitionTimer.current = setTimeout(() => {
      setTransition(true)
    }, 2500)

    // Cambiamos de pantalla cuando el destello
    // dorado ya cubrió toda la escena.

    timer.current = setTimeout(() => {
      setStep('content')
    }, 3400)
  }

  /* SALTAR ANIMACIÓN */

  function skip() {
    clearTimeout(timer.current)
    clearTimeout(transitionTimer.current)

    setTransition(false)
    setStep('content')
  }

  /* CONTROL DE MÚSICA */

  function toggleMusic() {
    if (!audio.current) return

    if (audio.current.paused) {
      audio.current.play().catch(() => {})
    } else {
      audio.current.pause()
    }
  }

  return (
    <>
      {/* REPRODUCTOR DE MÚSICA */}

      {invitation.music && (
        <audio
          ref={audio}
          src={invitation.music}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
      )}

      {/* INTRO Y APERTURA DEL REGALO */}

      {step !== 'content' ? (
        <Scene
          className={`intro ${
            step === 'opening'
              ? 'intro--opening'
              : ''
          }`}
        >
          <p className="eyebrow intro-kicker">
            UNA INVITACIÓN MUY ESPECIAL · {year}
          </p>

          <div className="intro-title">
            <p>Que comience la magia</p>

            <h1>
              Una Navidad
              <br />
              <em>para recordar</em>
            </h1>
          </div>

          <Gift opening={step === 'opening'} />

          {step === 'intro' ? (
            <>
              <button
                type="button"
                className="button button-gold open-button"
                onClick={open}
              >
                <Icon name="gift" size={21} />

                Abrir mi regalo

                <span>✦</span>
              </button>

              <p className="intro-hint">
                Un pequeño detalle, una gran celebración.
              </p>
            </>
          ) : (
            <button
              type="button"
              className="skip"
              onClick={skip}
            >
              Saltar animación
            </button>
          )}

          <p className="intro-brand">
            RED ORBE STUDIO
            {' '}
            <span>✧</span>
            {' '}
            INVITACIONES DIGITALES
          </p>
        </Scene>
      ) : (

        /* CONTENIDO DE LA INVITACIÓN */

        <main>

          {/* PORTADA */}

          <Scene className="hero">
            <p className="eyebrow">
              CELEBREMOS JUNTOS · {invitation.host.toUpperCase()}
            </p>

            <h1>
              La magia de
              <br />
              <em>la Navidad</em>
            </h1>

            <Tree />

            <div className="hero-date">
              <span />

              {dateLabel}

              <span />
            </div>

            <p className="hero-copy">
              La mejor parte de estas fiestas es compartirlas contigo.
            </p>

            <a
              className="scroll"
              href="#bienvenida"
              aria-label="Ver invitación"
            >
              <Icon name="arrow" size={21} />
            </a>
          </Scene>

          {/* BIENVENIDA */}

          <section
            id="bienvenida"
            className="section welcome paper"
          >
            <Pine className="pine-bottom" />

            <div className="inner">
              <Heading
                eyebrow="De corazón a corazón"
                title="Estás invitado"
              />

              <Reveal className="welcome-card">
                <span className="quote">
                  “
                </span>

                <p>{invitation.message}</p>

                <div className="divider">
                  <span />
                  ✦
                  <span />
                </div>

                <em>
                  Con cariño, {invitation.host.toLowerCase()}.
                </em>
              </Reveal>
            </div>
          </section>

                  {/* SEPARADOR NAVIDEÑO */}

          <FestiveBand />

          {/* CHIMENEA INTERACTIVA */}

          <ChristmasFireplace />

          {/* CUENTA REGRESIVA */}

          <Countdown />

          {/* TREN NAVIDEÑO */}

          <ChristmasTrain />

          {/* DETALLES DEL EVENTO */}

          <Details />

          {/* PROGRAMA DE CELEBRACIÓN */}

          <Agenda />

          {/* ESFERA DE LOS DESEOS */}

          <Wishes />

          {/* CONFIRMACIÓN DE ASISTENCIA */}

          <RSVP />

          {/* GRAN FINAL CINEMATOGRÁFICO */}

          <ChristmasFinale />

        </main>

      )}

      {transition && (
        <div
          className={`christmas-transition ${
            step === 'content'
              ? 'christmas-transition--out'
              : 'christmas-transition--in'
          }`}
          aria-hidden="true"
          onAnimationEnd={event => {
            if (event.target === event.currentTarget && step === 'content') {
              setTransition(false)
            }
          }}
        >
          <div className="christmas-transition__star">
            ✦
          </div>
        </div>
      )}

      {/* BOTÓN FLOTANTE DE MÚSICA */}

      {invitation.music && step !== 'intro' && (
        <button
          className="music-toggle"
          type="button"
          onClick={toggleMusic}
          aria-label={
            playing
              ? 'Pausar música'
              : 'Reproducir música'
          }
        >
          <Icon name="music" size={21} />

          <span>
            {playing ? 'Ⅱ' : '▶'}
          </span>
        </button>
      )}
    </>
  )
}
