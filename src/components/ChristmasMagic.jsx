import React, {
  useEffect,
  useRef,
  useState
} from 'react'

import {
  Tree,
  Snow,
  Pine,
  Lights
} from './Decor.jsx'

import {
  SkyDetails,
  Village,
  ShareInvitation
} from './ChristmasExperience.jsx'

import './ChristmasMagic.css'


/* ========================================
   DETECTAR SECCIONES VISIBLES
======================================== */

function useVisible() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      {
        threshold: 0.05
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}


/* ========================================
   CHIMENEA NAVIDEÑA INTERACTIVA
======================================== */

export function ChristmasFireplace() {
  const [ref, visible] = useVisible()
  const [intense, setIntense] = useState(false)

  const timer = useRef(null)

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  function rekindle() {
    clearTimeout(timer.current)

    setIntense(true)

    timer.current = setTimeout(() => {
      setIntense(false)
    }, 10000)
  }

  return (
    <section
      ref={ref}
      data-visible={visible}
      className="section cm-fireplace-section"
    >

      <div className="inner">

        <header className="heading">

          <p className="eyebrow">
            EL CALOR DE ESTAR JUNTOS
          </p>

          <h2>
            Que nunca falte el calor del hogar
          </h2>

          <div
            className="divider"
            aria-hidden="true"
          >
            <span />
            ✦
            <span />
          </div>

          <p className="lead">
            Los mejores regalos no se envuelven,
            se viven en compañía.
          </p>

        </header>


        {/* CHIMENEA INTERACTIVA */}

        <button
          type="button"
          onClick={rekindle}
          aria-label="Avivar el fuego de la chimenea"
          className={`cm-fireplace ${
            intense
              ? 'cm-fireplace--intense'
              : ''
          }`}
        >

          {/* RESPLANDOR AMBIENTAL */}

          <div className="cm-hearth-glow" />


          {/* GUIRNALDA SUPERIOR */}

          <div className="cm-mantel-decoration">

            {Array.from(
              { length: 11 },
              (_, i) => (

                <span
                  key={i}
                  style={{
                    '--delay': `${-i * .4}s`
                  }}
                />

              )
            )}

          </div>


          {/* REPISA */}

          <div className="cm-mantel" />


          {/* CALCETINES NAVIDEÑOS */}

          <div className="cm-stockings">

            {[
              '#a34549',
              '#477553',
              '#b68a49'
            ].map((color, i) => (

              <svg
                key={color}
                className="cm-stocking"
                viewBox="0 0 65 100"
                style={{
                  '--delay': `${-i * 1.4}s`
                }}
                aria-hidden="true"
              >

                <path
                  d="M18 8H47V54Q47 66 57 71Q70 86 48 94Q31 98 16 82L8 71Q3 58 18 49Z"
                  fill={color}
                  stroke="#e6c48a"
                />

                <rect
                  x="13"
                  y="3"
                  width="39"
                  height="18"
                  rx="5"
                  fill="#fff1d8"
                />

                <path
                  d="M18 38H46M18 44H46"
                  stroke="#e6c48a"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                />

              </svg>

            ))}

          </div>


          {/* ESTRUCTURA DE LADRILLOS */}

          <div className="cm-bricks">

            <div className="cm-fire-opening">

              {/* ILUMINACIÓN INTERIOR */}

              <div className="cm-fire-light" />


              {/* LEÑA */}

              <div className="cm-logs">
                <span />
                <span />
                <span />
              </div>


              {/* LLAMAS */}

              <div className="cm-flames">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>


              {/* BRASAS FLOTANTES */}

              <div className="cm-embers">

                {Array.from(
                  { length: 18 },
                  (_, i) => (

                    <span
                      key={i}
                      style={{
                        '--x':
                          `${12 + i * 17 % 76}%`,

                        '--duration':
                          `${3 + i % 5 * .7}s`,

                        '--delay':
                          `${-i * .83}s`,

                        '--drift':
                          `${
                            (i % 2 ? 1 : -1) *
                            (15 + i % 4 * 10)
                          }px`
                      }}
                    />

                  )
                )}

              </div>

            </div>

          </div>


          {/* BASE DE LA CHIMENEA */}

          <div className="cm-hearth-base" />

        </button>


        {/* MENSAJE INTERACTIVO */}

        <p
          className="cm-fireplace-hint"
          aria-live="polite"
        >
          {intense
            ? 'Que esta llama ilumine nuestros mejores recuerdos.'
            : 'Toca la chimenea para avivar el fuego.'}
        </p>

      </div>

    </section>
  )
}


/* ========================================
   RUEDAS DEL TREN
======================================== */

function TrainWheel({
  x,
  y,
  radius = 13
}) {

  return (
    <g transform={`translate(${x} ${y})`}>

      <g className="cm-train-wheel">

        <circle
          r={radius}
          fill="#54262d"
          stroke="#e6c48a"
          strokeWidth="2"
        />

        {[0, 60, 120].map(angle => (

          <path
            key={angle}
            d={`M-${radius} 0H${radius}`}
            transform={`rotate(${angle})`}
            stroke="#e6c48a"
            strokeWidth="2"
          />

        ))}

        <circle
          r="4"
          fill="#e6c48a"
        />

      </g>

    </g>
  )
}


/* ========================================
   TREN NAVIDEÑO ANIMADO
======================================== */

export function ChristmasTrain() {
  const [ref, visible] = useVisible()

  const presents = [
    [25, 55, 34, 36, '#b68a49'],
    [61, 43, 36, 48, '#477553'],
    [99, 62, 31, 29, '#a54d52']
  ]

  return (
    <div
      ref={ref}
      data-visible={visible}
      className="cm-train-section"
      aria-hidden="true"
    >

      {/* ESTRELLAS DE FONDO */}

      <div className="cm-train-stars">

        {Array.from(
          { length: 15 },
          (_, i) => (

            <span
              key={i}
              style={{
                left: `${i * 31 % 100}%`,
                top: `${i * 19 % 65}%`,
                '--delay': `${-i * .5}s`
              }}
            >
              ✦
            </span>

          )
        )}

      </div>


      {/* TEXTO */}

      <p className="cm-train-caption">
        La magia está en camino...
      </p>


      {/* VÍAS */}

      <div className="cm-train-track" />


      {/* TREN */}

      <div className="cm-train-runner">

        <svg
          className="cm-train-svg"
          viewBox="0 0 550 180"
        >

          {/* VAPOR DE LA LOCOMOTORA */}

          <g className="cm-train-steam">

            {[0, 1, 2, 3, 4].map(i => (

              <circle
                key={i}
                cx="475"
                cy="46"
                r={9 + i * 2}
                fill="#fff7e7"
                style={{
                  '--delay': `${-i * .65}s`
                }}
              />

            ))}

          </g>


          {/* PRIMER VAGÓN */}

          <rect
            x="20"
            y="91"
            width="118"
            height="45"
            rx="5"
            fill="#90343d"
            stroke="#e6c48a"
            strokeWidth="2"
          />


          {/* REGALOS DEL TREN */}

          {presents.map(
            ([x, y, w, h, color], i) => (

              <g key={i}>

                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="2"
                  fill={color}
                  stroke="#e6c48a"
                />

                <path
                  d={`
                    M${x + w / 2} ${y}v${h}
                    M${x} ${y + h / 2}h${w}
                  `}
                  stroke="#f5d699"
                  strokeWidth="5"
                />

                <path
                  d={`
                    M${x + w / 2} ${y}
                    q-16 -18 -13 -5
                    q2 6 13 5
                    q16 -18 13 -5
                    q-2 6 -13 5
                  `}
                  fill="none"
                  stroke="#e6c48a"
                  strokeWidth="3"
                />

              </g>

            )
          )}

          <TrainWheel
            x={46}
            y={139}
          />

          <TrainWheel
            x={112}
            y={139}
          />


          {/* CONEXIÓN */}

          <path
            d="M138 122H158"
            stroke="#e6c48a"
            strokeWidth="5"
          />


          {/* SEGUNDO VAGÓN */}

          <rect
            x="158"
            y="80"
            width="125"
            height="56"
            rx="5"
            fill="#315b40"
            stroke="#e6c48a"
            strokeWidth="2"
          />


          {/* VENTANAS ILUMINADAS */}

          {[174, 211, 248].map((x, i) => (

            <rect
              key={x}
              className="cm-train-window"
              x={x}
              y="91"
              width="22"
              height="26"
              rx="3"
              fill="#ffe5a0"
              style={{
                '--delay': `${-i * .7}s`
              }}
            />

          ))}

          <TrainWheel
            x={184}
            y={139}
          />

          <TrainWheel
            x={257}
            y={139}
          />


          {/* CONEXIÓN CON LOCOMOTORA */}

          <path
            d="M283 122H310"
            stroke="#e6c48a"
            strokeWidth="5"
          />


          {/* CABINA */}

          <rect
            x="310"
            y="61"
            width="78"
            height="75"
            rx="5"
            fill="#90343d"
            stroke="#e6c48a"
            strokeWidth="2"
          />

          <rect
            x="300"
            y="53"
            width="98"
            height="12"
            rx="5"
            fill="#b68a49"
          />

          <rect
            className="cm-train-window"
            x="327"
            y="75"
            width="43"
            height="34"
            rx="4"
            fill="#ffe5a0"
          />


          {/* CUERPO DE LA LOCOMOTORA */}

          <rect
            x="387"
            y="89"
            width="119"
            height="47"
            rx="22"
            fill="#315b40"
            stroke="#e6c48a"
            strokeWidth="2"
          />

          <path
            d="M414 90V135M458 90V135"
            stroke="#e6c48a"
            strokeWidth="5"
          />


          {/* CHIMENEA */}

          <rect
            x="462"
            y="45"
            width="26"
            height="45"
            rx="3"
            fill="#85343a"
            stroke="#e6c48a"
          />

          <rect
            x="455"
            y="40"
            width="40"
            height="12"
            rx="4"
            fill="#b68a49"
          />


          {/* FARO DELANTERO */}

          <circle
            className="cm-train-headlight"
            cx="508"
            cy="103"
            r="9"
            fill="#fff5cb"
            stroke="#e6c48a"
            strokeWidth="3"
          />

          <path
            d="M505 122L530 145H500Z"
            fill="#90343d"
            stroke="#e6c48a"
          />


          {/* RUEDAS */}

          <TrainWheel
            x={339}
            y={139}
            radius={18}
          />

          <TrainWheel
            x={389}
            y={139}
            radius={18}
          />

          <TrainWheel
            x={442}
            y={139}
          />

          <TrainWheel
            x={484}
            y={139}
          />

        </svg>

      </div>

    </div>
  )
}


/* ========================================
   CONFIGURACIÓN DE FUEGOS ARTIFICIALES
======================================== */

const fireworks = [

  {
    x: 16,
    y: 22,
    delay: 0,
    color: '#ffe5a0'
  },

  {
    x: 80,
    y: 18,
    delay: .6,
    color: '#f4c2ae'
  },

  {
    x: 35,
    y: 12,
    delay: 1.4,
    color: '#fff5d3'
  },

  {
    x: 65,
    y: 32,
    delay: 2,
    color: '#e6c48a'
  },

  {
    x: 10,
    y: 40,
    delay: 2.8,
    color: '#e6c48a'
  },

  {
    x: 90,
    y: 42,
    delay: 3.4,
    color: '#c1dbb8'
  },

  {
    x: 50,
    y: 15,
    delay: 4.2,
    color: '#ffe5a0'
  }

]


/* ========================================
   GRAN FINAL CINEMATOGRÁFICO

   Sustituye las dos despedidas anteriores
   por una única experiencia navideña.
======================================== */

export function ChristmasFinale() {

  const [ref, visible] = useVisible()

  const [cycle, setCycle] = useState(0)
  const [started, setStarted] = useState(false)

  const played = useRef(false)


  /* ACTIVAR ESPECTÁCULO AL ENTRAR */

  useEffect(() => {

    if (visible && !played.current) {
      played.current = true
      setStarted(true)
    }

  }, [visible])


  /* REPETIR FUEGOS ARTIFICIALES */

  function replay() {
    setStarted(true)

    setCycle(previous => previous + 1)
  }


  return (
    <footer
      ref={ref}
      data-visible={visible}
      className="cm-finale cm-grand-finale"
    >

      {/* =================================
          ESCENARIO NAVIDEÑO
      ================================= */}

      <SkyDetails />

      <Snow />

      <Pine className="pine-left" />

      <Pine className="pine-right" />

      <Lights />

      <Village />


      {/* =================================
          ESTRELLAS AMBIENTALES
      ================================= */}

      <div
        className="cm-finale-sky"
        aria-hidden="true"
      >

        {Array.from(
          { length: 30 },
          (_, i) => (

            <span
              key={i}
              style={{
                left:
                  `${(i * 37.13) % 100}%`,

                top:
                  `${(i * 23.71) % 100}%`,

                '--delay':
                  `${-i * .47}s`
              }}
            >
              ✦
            </span>

          )
        )}

      </div>


      {/* =================================
          ESPECTÁCULO DE FUEGOS ARTIFICIALES
      ================================= */}

      {started && (

        <div
          key={cycle}
          className="cm-fireworks"
          aria-hidden="true"
        >

          {fireworks.map((firework, index) => (

            <div
              key={index}
              className="cm-firework"
              style={{

                left:
                  `${firework.x}%`,

                top:
                  `${firework.y}%`,

                '--delay':
                  `${firework.delay}s`,

                '--color':
                  firework.color

              }}
            >

              {Array.from(
                { length: 24 },
                (_, i) => (

                  <span
                    key={i}
                    style={{

                      '--angle':
                        `${i * 15}deg`,

                      '--distance':
                        `${
                          45 + i % 3 * 20
                        }px`

                    }}
                  />

                )
              )}

            </div>

          ))}

        </div>

      )}


      {/* =================================
          CONTENIDO PRINCIPAL
      ================================= */}

      <div className="cm-finale-content">

        <p className="eyebrow">
          DE NUESTRO CORAZÓN AL TUYO
        </p>


        {/* ÁRBOL NAVIDEÑO ILUMINADO */}

        <div className="cm-finale-tree">

          <Tree />

        </div>


        {/* TÍTULO PRINCIPAL */}

        <h2 className="cm-finale-title">

          ¡Feliz

          <br />

          <em>Navidad!</em>

        </h2>


        {/* SEPARADOR DORADO */}

        <div
          className="divider"
          aria-hidden="true"
        >

          <span />

          ✦

          <span />

        </div>


        {/* MENSAJE DE DESPEDIDA */}

        <p className="cm-finale-message">

          Que cada luz sea una esperanza,
          cada abrazo un recuerdo y cada Navidad
          una nueva oportunidad para estar juntos.

        </p>


        {/* REPETIR EL ESPECTÁCULO */}

        <button
          type="button"
          className="cm-replay-button"
          onClick={replay}
        >

          <span aria-hidden="true">
            ✦
          </span>

          Volver a encender la magia

        </button>


        {/* COMPARTIR INVITACIÓN */}

        <div className="cm-finale-share">

          <ShareInvitation />

        </div>


        {/* FIRMA RED ORBE STUDIO */}

        <div className="cm-finale-brand">

          <span aria-hidden="true">
            ✧
          </span>

          <p>
            Diseñado con cariño
          </p>

          <strong>
            RED ORBE STUDIO
          </strong>

          <small>
            INVITACIONES DIGITALES
          </small>

        </div>

      </div>

    </footer>
  )
}