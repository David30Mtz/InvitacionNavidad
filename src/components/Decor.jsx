import React, { useId } from 'react'

/* ========================================
   PARTÍCULAS DE NIEVE
======================================== */

const flakes = Array.from(
  { length: 38 },
  (_, i) => ({
    x: (i * 37.73) % 100,
    s: 2 + (i * 7 % 5),
    d: 7 + (i * 11 % 12),
    delay: -(i * 1.73 % 17),
    drift: (i % 2 ? 1 : -1) * (22 + i % 45)
  })
)

export function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <i
          key={i}
          style={{
            '--x': `${f.x}%`,
            '--s': `${f.s}px`,
            '--d': `${f.d}s`,
            '--delay': `${f.delay}s`,
            '--drift': `${f.drift}px`
          }}
        />
      ))}
    </div>
  )
}


/* ========================================
   GUIRNALDA DE LUCES
======================================== */

export function Lights() {
  return (
    <div className="lights" aria-hidden="true">

      <svg
        viewBox="0 0 1000 90"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 -7 Q125 115 250 20 T500 20 T750 20 T1020 -7"
          fill="none"
          stroke="#71907a"
          strokeWidth="2"
        />
      </svg>

      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${i * 100 / 23}%`,

            top: `${
              12 + 34 * Math.abs(
                Math.sin(i * Math.PI / 6)
              )
            }px`,

            '--delay': `${(i % 6) * -.63}s`,

            '--bulb': [
              '#ffe5a0',
              '#e9a656',
              '#ed8777',
              '#b3d4a5'
            ][i % 4]
          }}
        />
      ))}

    </div>
  )
}


/* ========================================
   RAMAS DE PINO
======================================== */

export function Pine({ className = '' }) {
  const id = useId().replace(/:/g, '')

  return (
    <svg
      className={`pine ${className}`}
      aria-hidden="true"
      viewBox="0 0 420 290"
    >

      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop stopColor="#78947c" />
          <stop offset=".5" stopColor="#365c46" />
          <stop offset="1" stopColor="#102d24" />
        </linearGradient>
      </defs>

      {[0, 1, 2, 3, 4, 5, 6].map(n => (
        <g
          key={n}
          transform={`
            translate(${n * 30 - 30} ${n * 16 - 12})
            rotate(${n * 8 - 20})
          `}
        >

          <path
            d="M0 0 Q100 28 180 108"
            fill="none"
            stroke="#87714b"
            strokeWidth="3"
          />

          {Array.from({ length: 13 }, (_, i) => {
            const x = 15 + i * 12
            const y = .003 * x * x + .17 * x

            return (
              <g
                key={i}
                stroke={`url(#${id})`}
                strokeWidth="2.4"
                strokeLinecap="round"
              >

                <path
                  d={`
                    M${x} ${y} q${-15 - i} -28 -45 -38
                    M${x} ${y} q10 -28 32 -36
                    M${x} ${y} q-22 7 -44 3
                    M${x} ${y} q4 25 28 37
                  `}
                />

                <path
                  opacity=".7"
                  d={`
                    M${x} ${y} l-38 -22
                    M${x} ${y} l20 -35
                    M${x} ${y} l-34 15
                    M${x} ${y} l11 34
                  `}
                />

              </g>
            )
          })}

        </g>
      ))}

      {/* ESFERAS ROJAS ENTRE LAS RAMAS */}

      {[
        [50, 110],
        [112, 68],
        [154, 139],
        [202, 105]
      ].map(([x, y], i) => (
        <g key={i}>

          <circle
            cx={x}
            cy={y}
            r={10 + i % 2 * 3}
            fill="#9d3035"
          />

          <circle
            cx={x - 3}
            cy={y - 4}
            r="3"
            fill="#e6a49a"
            opacity=".7"
          />

        </g>
      ))}

    </svg>
  )
}


/* ========================================
   ÁRBOL DE NAVIDAD
======================================== */

export function Tree() {
  const uid = useId().replace(/:/g, '')

  const ornaments = Array.from(
    { length: 27 },
    (_, i) => {
      const y = 72 + (i * 31 % 166)
      const w = (y - 37) * .59

      return {
        x: 160 + (
          (i * 53 % 100) / 100 * 2 - 1
        ) * w,

        y,

        r: 3 + i % 4
      }
    }
  )

  const presents = [
    [35, 276, 55, 42, '#97343b'],
    [218, 269, 60, 49, '#8c9e79'],
    [82, 287, 43, 35, '#c19754']
  ]

  return (
    <svg
      className="tree"
      viewBox="0 0 320 340"
      role="img"
      aria-label="Árbol de Navidad iluminado"
    >

      {/* DEGRADADOS */}

      <defs>

        <linearGradient
          id={`${uid}tree`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop stopColor="#4c8060" />
          <stop offset=".45" stopColor="#214c38" />
          <stop offset="1" stopColor="#102b22" />
        </linearGradient>

        <linearGradient id={`${uid}gold`}>
          <stop stopColor="#fff2b4" />
          <stop offset="1" stopColor="#c18c45" />
        </linearGradient>

        <radialGradient id={`${uid}halo`}>
          <stop
            stopColor="#eccc87"
            stopOpacity=".18"
          />

          <stop
            offset="1"
            stopColor="#eccc87"
            stopOpacity="0"
          />
        </radialGradient>

      </defs>


      {/* HALO AMBIENTAL */}

      <ellipse
        cx="160"
        cy="165"
        rx="155"
        ry="160"
        fill={`url(#${uid}halo)`}
      />


      {/* SOMBRA DEL ÁRBOL */}

      <ellipse
        cx="160"
        cy="304"
        rx="123"
        ry="15"
        fill="#030f0c"
        opacity=".5"
      />


      {/* TRONCO */}

      <rect
        x="147"
        y="237"
        width="26"
        height="61"
        rx="4"
        fill="#735138"
      />


      {/* CAPAS DEL PINO */}

      {[0, 1, 2, 3].map(i => (
        <path
          key={i}
          d={`
            M160 ${35 + i * 47}
            Q${141 - i * 11} ${83 + i * 48}
            ${100 - i * 21} ${116 + i * 49}
            Q160 ${137 + i * 49}
            ${220 + i * 21} ${116 + i * 49}
            Q${179 + i * 11} ${83 + i * 48}
            160 ${35 + i * 47}Z
          `}
          fill={`url(#${uid}tree)`}
          stroke="#668c68"
          strokeOpacity=".45"
          strokeWidth="1.5"
        />
      ))}


      {/* GUIRNALDAS DORADAS */}

      {[0, 1, 2, 3].map(i => (
        <path
          key={i}
          className="tree-garland"
          d={`
            M${116 - i * 18} ${105 + i * 47}
            Q160 ${140 + i * 47}
            ${206 + i * 18} ${99 + i * 47}
          `}
          fill="none"
          stroke={`url(#${uid}gold)`}
          strokeWidth="2.5"
          strokeDasharray="1 5"
          strokeLinecap="round"
          style={{
            animationDelay: `${-i * .9}s`
          }}
        />
      ))}


      {/* LUCES DEL ÁRBOL */}

      {ornaments.map((o, i) => (
        <circle
          key={i}
          className="tree-light"
          cx={o.x}
          cy={o.y}
          r={o.r}
          fill={[
            '#f8d68d',
            '#bb4c4a',
            '#f6efd3'
          ][i % 3]}
          style={{
            animationDelay: `${-i * .47}s`
          }}
        />
      ))}


      {/* REGALOS NAVIDEÑOS */}

      {presents.map(([x, y, w, h, c], i) => (
        <g key={i} className="tree-present">

          {/* CAJA */}

          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="2"
            fill={c}
          />

          {/* TAPA */}

          <rect
            x={x - 3}
            y={y - 4}
            width={w + 6}
            height="10"
            rx="2"
            fill={c}
            stroke="#f4d6a0"
            strokeOpacity=".4"
          />

          {/* LISTÓN */}

          <path
            className="tree-present-ribbon"
            d={`
              M${x + w / 2} ${y - 4}v${h + 4}
              M${x} ${y + h / 2}h${w}
            `}
            stroke="#e7c784"
            strokeWidth="7"
          />

          {/* MOÑO */}

          <path
            d={`
              M${x + w / 2} ${y - 4}
              q-25 -24 -18 -24
              q18 -4 18 24
              q18 -28 22 -19
              q5 14 -22 19
            `}
            fill="none"
            stroke="#e7c784"
            strokeWidth="3"
          />

        </g>
      ))}


      {/* =====================================
          ESTRELLA MÁGICA

          Se dibuja al final para permanecer
          POR DELANTE de todos los regalos,
          luces y ramas durante su recorrido.
      ===================================== */}

      <path
        className="tree-star"
        d="m160 8 6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z"
        fill={`url(#${uid}gold)`}
      />

    </svg>
  )
}


/* ========================================
   ICONOS GENERALES
======================================== */

export function Icon({ name, size = 24 }) {

  const paths = {

    calendar: (
      <>
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="2"
        />

        <path d="M7 3v4m10-4v4M3 10h18" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l4 2" />
      </>
    ),

    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),

    gift: (
      <>
        <rect
          x="3"
          y="8"
          width="18"
          height="4"
          rx="1"
        />

        <path d="M5 12v9h14v-9M12 8v13M12 8C3 8 5 0 10 4l2 4c9 0 7-8 2-4l-2 4" />
      </>
    ),

    music: (
      <>
        <path d="M9 18V5l12-2v13M9 9l12-2" />

        <ellipse cx="6" cy="18" rx="3" ry="2" />

        <ellipse cx="18" cy="16" rx="3" ry="2" />
      </>
    ),

    send: (
      <path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2" />
    ),

    arrow: (
      <path d="M12 4v16m-6-6 6 6 6-6" />
    ),

    heart: (
      <path d="M20 5a5 5 0 0 0-8 2 5 5 0 0 0-8-2C-1 10 5 16 12 21c7-5 13-11 8-16Z" />
    ),

    spark: (
      <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z" />
    )

  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.spark}
    </svg>
  )
}


/* ========================================
   ESFERAS NAVIDEÑAS SUSPENDIDAS
======================================== */

export function Baubles() {
  const id = useId().replace(/:/g, '')

  const ornaments = [
    [45, 126, 23, 'r'],
    [116, 78, 15, 'g'],
    [955, 126, 23, 'g'],
    [884, 78, 15, 'r']
  ]

  return (
    <svg
      className="baubles"
      viewBox="0 0 1000 220"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >

      <defs>

        <radialGradient
          id={id + 'r'}
          cx="30%"
          cy="22%"
        >
          <stop stopColor="#e9a79c" />
          <stop offset=".45" stopColor="#ac4249" />
          <stop offset="1" stopColor="#63242e" />
        </radialGradient>

        <radialGradient
          id={id + 'g'}
          cx="28%"
          cy="20%"
        >
          <stop stopColor="#fff3c6" />
          <stop offset=".5" stopColor="#cda15d" />
          <stop offset="1" stopColor="#8b602f" />
        </radialGradient>

      </defs>


      {ornaments.map(([x, y, r, c], i) => (
        <g
          key={i}
          className="hanging-bauble"
          style={{
            '--swing-duration': `${5 + i * .8}s`,
            '--swing-delay': `${-i * 1.3}s`
          }}
        >

          {/* HILO */}

          <path
            d={`M${x} 0V${y - r - 7}`}
            stroke="#d9b878"
            strokeOpacity=".6"
          />


          {/* SOPORTE */}

          <rect
            x={x - 5}
            y={y - r - 7}
            width="10"
            height="8"
            rx="2"
            fill="#d3b17a"
          />


          {/* ESFERA */}

          <circle
            cx={x}
            cy={y}
            r={r}
            fill={`url(#${id + c})`}
            stroke="#edd09a"
            strokeOpacity=".55"
          />


          {/* DECORACIÓN DORADA */}

          <path
            d={`
              M${x - r + 3} ${y}
              Q${x} ${y + r * .8}
              ${x + r - 3} ${y}
            `}
            stroke="#f9df9f"
            strokeWidth="1"
            strokeDasharray="2 3"
            fill="none"
            opacity=".8"
          />


          {/* REFLEJO */}

          <ellipse
            className="bauble-reflection"
            cx={x - r * .35}
            cy={y - r * .44}
            rx={r * .15}
            ry={r * .08}
            transform={`
              rotate(
                -40
                ${x - r * .35}
                ${y - r * .44}
              )
            `}
            fill="#fff"
            opacity=".55"
          />

        </g>
      ))}

    </svg>
  )
}