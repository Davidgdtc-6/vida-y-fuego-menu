/*
 * Hand-drawn illustrations for the category index. Each glyph combines a
 * single line stroke with very light fills so the tiles stay warm, friendly
 * and consistent with the editorial menu style.
 */
const GLYPHS = {
  entradas: (
    <g>
      <ellipse cx="60" cy="77" rx="39" ry="13" fill="currentColor" fillOpacity=".1" />
      <ellipse cx="60" cy="73" rx="31" ry="9" />
      <ellipse cx="60" cy="72" rx="20" ry="4.5" strokeOpacity=".5" />
      <rect
        x="39"
        y="55"
        width="17"
        height="9.5"
        rx="4.7"
        transform="rotate(-12 47.5 59.7)"
        fill="currentColor"
        fillOpacity=".15"
      />
      <rect
        x="60"
        y="53"
        width="17"
        height="9.5"
        rx="4.7"
        transform="rotate(9 68.5 57.7)"
        fill="currentColor"
        fillOpacity=".15"
      />
      <circle cx="84" cy="62" r="5" fill="currentColor" fillOpacity=".15" />
      <path d="M51 40c3-4 2-7 0-10M65 37c3-4 2-7 0-10" strokeOpacity=".45" />
    </g>
  ),
  ensaladas: (
    <g>
      <path
        d="M27 64h66c0 18-14 29-33 29S27 82 27 64Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M21 64h78" />
      <path
        d="M35 63c1-8 8-14 17-17 1 9-5 16-14 18"
        fill="currentColor"
        fillOpacity=".14"
      />
      <path
        d="M48 56c2-9 10-16 20-17-1 10-8 17-18 19"
        fill="currentColor"
        fillOpacity=".14"
      />
      <path
        d="M64 57c5-6 12-9 20-8-3 8-9 13-17 15"
        fill="currentColor"
        fillOpacity=".14"
      />
      <circle cx="46" cy="53" r="4" fill="currentColor" fillOpacity=".22" />
      <circle cx="68" cy="49" r="3.4" fill="currentColor" fillOpacity=".22" />
      <path d="M39 45c3-4 2-8 0-11" strokeOpacity=".4" />
    </g>
  ),
  bowl: (
    <g>
      <path
        d="M28 60h64c0 19-14 31-32 31S28 79 28 60Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M21 60h78" />
      <path
        d="M38 60c0-8 10-13 22-13s22 5 22 13"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M45 49c4-4 10-6 15-6s11 2 15 6" strokeOpacity=".5" />
      <circle cx="48" cy="52" r="4" fill="currentColor" fillOpacity=".2" />
      <path
        d="M61 45c4-3 9-3 13 0-1 5-7 7-13 0Z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path d="M50 32c-2-4 2-7 0-10M66 30c-2-4 2-7 0-10" strokeOpacity=".45" />
    </g>
  ),
  compartir: (
    <g>
      <ellipse cx="60" cy="74" rx="41" ry="16" fill="currentColor" fillOpacity=".1" />
      <path d="M22 74h76" />
      <path d="M30 74c0-10 13-18 30-18s30 8 30 18" />
      <path d="M37 69c5-4 12-6 23-6s18 2 23 6" strokeOpacity=".5" />
      <path d="M30 62l-7-5M90 62l7-5" />
      <path
        d="M47 51c-3-5 3-8 0-12M60 49c-3-5 3-8 0-12M73 51c-3-5 3-8 0-12"
        strokeOpacity=".45"
      />
    </g>
  ),
  burgers: (
    <g>
      <path
        d="M29 50c0-14 14-24 31-24s31 10 31 24H29Z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M27 57h66" />
      <path d="M30 63h60l-5 8H35l-5-8Z" fill="currentColor" fillOpacity=".16" />
      <path
        d="M37 76h46c-2 8-10 13-23 13S39 84 37 76Z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <circle cx="49" cy="42" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="62" cy="38" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="74" cy="44" r="1.4" fill="currentColor" stroke="none" />
    </g>
  ),
  risotto: (
    <g>
      <path
        d="M28 61h64c0 19-14 31-32 31S28 80 28 61Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M21 61h78" />
      <path d="M37 61c8-7 16 3 24-2s15 3 24-3" strokeOpacity=".6" />
      <path d="M43 45c-3-6 3-9 0-14M59 41c-3-6 3-9 0-14" strokeOpacity=".45" />
      <circle cx="76" cy="50" r="2.4" fill="currentColor" stroke="none" />
      <path d="M45 54c4-3 8-3 12 0" strokeOpacity=".4" />
    </g>
  ),
  pastas: (
    <g>
      <ellipse cx="60" cy="76" rx="38" ry="14" fill="currentColor" fillOpacity=".1" />
      <ellipse cx="60" cy="72" rx="29" ry="9" />
      <path d="M39 69c4-10 14-14 24-11s14 12 8 17-18 3-24-2 0-11 8-11 10 5 8 8" />
      <path d="M80 25v37M76 25v14M84 25v14M76 39h8" />
    </g>
  ),
  carnes: (
    <g>
      <path
        d="M25 59c0-15 14-26 33-26s37 11 37 26-16 30-37 30S25 74 25 59Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M41 59c0-8 8-14 18-14 11 0 19 6 19 14s-8 15-19 15c-10 0-18-7-18-15Z" />
      <path d="M49 51l-6 16M60 48l-6 20M71 52l-6 16" strokeOpacity=".45" />
      <path
        d="M88 21c-6 5-6 11 0 15 6-4 6-10 0-15Z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path d="M94 17c-2 3-2 6 0 8 2-2 2-5 0-8Z" fill="currentColor" fillOpacity=".15" />
    </g>
  ),
  extras: (
    <g>
      <path
        d="M35 57h38l-4 30H39l-4-30Z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M38 57l2-16 6 10 4-18 5 16 5-15 5 16 6-12 2 19" />
      <path d="M30 92h50" />
      <path
        d="M79 72h16c0 6-4 10-8 10s-8-4-8-10Z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M77 72h20" />
    </g>
  ),
  bebidas: (
    <g>
      <path
        d="M36 45h40l-5 43c-.5 5-5 8-15 8s-14.5-3-15-8l-5-43Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M30 45h52" />
      <path d="M68 24l-5 21" />
      <path d="M77 50a8 8 0 1 0 8 8" />
      <path d="M77 50l8 8" strokeOpacity=".5" />
      <circle cx="49" cy="60" r="2" fill="currentColor" fillOpacity=".22" />
      <circle cx="60" cy="67" r="1.6" fill="currentColor" fillOpacity=".22" />
      <circle cx="54" cy="76" r="1.3" fill="currentColor" fillOpacity=".22" />
    </g>
  ),
  postres: (
    <g>
      <path d="M28 82 60 37l32 45H28Z" fill="currentColor" fillOpacity=".1" />
      <path d="M38 71h44M47 57h26" />
      <path d="M60 37V27" />
      <circle cx="60" cy="23" r="4" fill="currentColor" fillOpacity=".2" />
      <path d="M25 88h70" />
      <path d="M45 82c2-5 6-8 11-10" strokeOpacity=".35" />
    </g>
  ),
  bar: (
    <g>
      <path d="M27 31h66L60 66 27 31Z" fill="currentColor" fillOpacity=".1" />
      <path d="M60 66v25M43 94h34" />
      <circle cx="73" cy="43" r="3" fill="currentColor" fillOpacity=".22" />
      <path d="M73 40v-7" />
      <path d="M42 44h36" strokeOpacity=".4" />
    </g>
  ),
  cocteles: (
    <g>
      <path
        d="M31 41h58c0 15-13 24-29 24S31 56 31 41Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M60 65v25M43 93h34" />
      <path d="M45 41l8-15M53 41l8-15" />
      <path d="M83 29a9 9 0 1 0 9 9" />
      <path d="M83 29l9 9" strokeOpacity=".5" />
      <circle cx="49" cy="49" r="2" fill="currentColor" fillOpacity=".2" />
      <circle cx="59" cy="55" r="1.5" fill="currentColor" fillOpacity=".2" />
    </g>
  ),
  sangrias: (
    <g>
      <path
        d="M38 28h44l-6 28c-2 8-8 12-16 12s-14-4-16-12l-6-28Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M60 68v22M43 92h34" />
      <circle cx="52" cy="43" r="5" fill="currentColor" fillOpacity=".18" />
      <path d="M57 39l9 9" />
      <circle cx="70" cy="48" r="3" fill="currentColor" fillOpacity=".22" />
      <path d="M34 35l-5-4M86 35l5-4" strokeOpacity=".4" />
    </g>
  ),
  vinos: (
    <g>
      <path
        d="M35 94V57c0-4 3-7 6-9V27h11v21c3 2 6 5 6 9v37H35Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M41 27h11M41 48h11" />
      <path
        d="M78 45h19l-2 15c-1 6-4 9-7 9s-7-3-8-9l-2-15Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M87 69v20M78 91h18" />
    </g>
  ),
  cervezas: (
    <g>
      <path d="M30 41h44v50H30V41Z" fill="currentColor" fillOpacity=".1" />
      <path d="M74 51h7c7 0 7 12 0 12h-7" />
      <path
        d="M30 41c5-11 34-11 44 0"
        fill="currentColor"
        fillOpacity=".12"
      />
      <circle cx="42" cy="30" r="4" fill="currentColor" fillOpacity=".16" />
      <circle cx="55" cy="27" r="4.5" fill="currentColor" fillOpacity=".16" />
      <circle cx="66" cy="31" r="3.5" fill="currentColor" fillOpacity=".16" />
      <path d="M42 55v21M54 55v21M66 55v21" strokeOpacity=".4" />
    </g>
  ),
  micheladas: (
    <g>
      <path
        d="M34 43h42l-5 47H39l-5-47Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M34 43c6-8 30-8 42 0" />
      <path d="M40 56h30" strokeOpacity=".5" />
      <path d="M80 37a8 8 0 1 0 8 8" />
      <path d="M80 37l8 8" strokeOpacity=".5" />
      <path
        d="M86 57c6 0 9 6 6 11-4-1-7-5-6-11Z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path d="M91 55l2-3" strokeOpacity=".55" />
    </g>
  ),
  shots: (
    <g>
      <path
        d="M36 37h31l-4 38H40l-4-38Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M38 52h27" strokeOpacity=".5" />
      <path
        d="M74 47h17l-3 28H77l-3-28Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M75 58h15" strokeOpacity=".5" />
      <path d="M31 92h60" />
      <path d="M93 30v8M89 34h8" strokeOpacity=".45" />
    </g>
  ),
  tequilas: (
    <g>
      <path
        d="M45 93V57c0-4 4-7 6-11V28h13v18c2 4 6 7 6 11v37H45Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M52 28h12M52 93V66h12v27" />
      <path
        d="M91 75c-8-3-12-10-11-18 8-1 15 5 16 13-2 3-3 4-5 5Z"
        fill="currentColor"
        fillOpacity=".14"
      />
      <path d="M86 55c-2 6-1 11 1 15" />
      <path d="M58 38h5" strokeOpacity=".5" />
    </g>
  ),
  whiskeys: (
    <g>
      <path
        d="M32 51h56l-5 29c-1 8-10 12-23 12s-22-4-23-12l-5-29Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M35 65h50" strokeOpacity=".5" />
      <rect
        x="47"
        y="56"
        width="12"
        height="10"
        rx="2"
        transform="rotate(-10 53 61)"
        fill="currentColor"
        fillOpacity=".16"
      />
      <rect
        x="62"
        y="57"
        width="10"
        height="9"
        rx="2"
        transform="rotate(9 67 61.5)"
        fill="currentColor"
        fillOpacity=".16"
      />
      <path d="M43 42c-3-5 3-8 0-13M60 39c-3-5 3-8 0-13" strokeOpacity=".45" />
      <path d="M26 94h68" />
    </g>
  ),
}

export default function CategoryGlyph({ type, className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {GLYPHS[type] ?? GLYPHS.entradas}
    </svg>
  )
}
