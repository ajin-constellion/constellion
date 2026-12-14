/**
 * 2D ink-line vector art for the nine capability verticals.
 *
 * Every scene is drawn on the same 400 x 112 grid with a single ink colour
 * (`currentColor`) so the artwork flips cleanly between black-on-white and
 * white-on-black when a card is hovered. Line weights are fixed with
 * `vector-effect` so the drawings stay crisp at any card width.
 */

const SPARK =
  'M0 -9 C1.4 -2.4 2.4 -1.4 9 0 C2.4 1.4 1.4 2.4 0 9 C-1.4 2.4 -2.4 1.4 -9 0 C-2.4 -1.4 -1.4 -2.4 0 -9 Z'

const gearTeeth = [0, 45, 90, 135, 180, 225, 270, 315]

const scenes = {
  // 01 — legacy monolith decomposed into modular, governed building blocks
  'digital-transformation': (
    <g>
      <g opacity="0.5">
        <rect x="42" y="22" width="96" height="68" />
        <path d="M42 40 H138" />
        <path d="M54 52 H96" />
        <path d="M54 62 H84" />
        <path d="M54 72 H104" />
        <rect x="112" y="50" width="14" height="14" />
      </g>
      <rect x="152" y="28" width="14" height="14" opacity="0.3" />
      <path d="M174 56 H214" strokeDasharray="4 6" opacity="0.6" />
      <path d="M206 50 L214 56 L206 62" />
      <g>
        <rect x="228" y="16" width="82" height="22" />
        <rect x="228" y="45" width="82" height="22" />
        <rect x="228" y="74" width="82" height="22" />
        <rect x="236" y="23" width="8" height="8" fill="currentColor" stroke="none" />
        <rect x="236" y="52" width="8" height="8" fill="currentColor" stroke="none" opacity="0.5" />
        <rect x="236" y="81" width="8" height="8" fill="currentColor" stroke="none" opacity="0.5" />
        <path d="M252 27 H300" opacity="0.4" />
        <path d="M252 56 H300" opacity="0.4" />
        <path d="M252 85 H300" opacity="0.4" />
      </g>
      <path d="M330 16 V96" opacity="0.3" />
      <path d="M325 16 H335 M325 96 H335" opacity="0.3" />
      <path d="M42 104 H124" opacity="0.22" />
      <path d="M42 100 V108 M124 100 V108" opacity="0.22" />
    </g>
  ),

  // 02 — a layered neural graph with one governed endpoint
  'ai-transformation': (
    <g>
      <g opacity="0.3">
        <path d="M50 30 L142 20" />
        <path d="M50 30 L142 56" />
        <path d="M50 82 L142 56" />
        <path d="M50 82 L142 92" />
        <path d="M142 20 L234 38" />
        <path d="M142 56 L234 38" />
        <path d="M142 56 L234 74" />
        <path d="M142 92 L234 74" />
        <path d="M234 38 L314 56" />
        <path d="M234 74 L314 56" />
      </g>
      <g opacity="0.55">
        <circle cx="50" cy="30" r="4.5" />
        <circle cx="50" cy="82" r="4.5" />
        <circle cx="142" cy="20" r="4.5" />
        <circle cx="142" cy="56" r="4.5" />
        <circle cx="142" cy="92" r="4.5" />
        <circle cx="234" cy="38" r="4.5" />
        <circle cx="234" cy="74" r="4.5" />
      </g>
      <circle cx="314" cy="56" r="14" />
      <circle cx="314" cy="56" r="22" strokeDasharray="3 6" opacity="0.3" />
      <circle cx="314" cy="56" r="5" fill="currentColor" stroke="none" />
      <path d="M314 22 V32 M314 80 V90 M280 56 H290 M338 56 H348" opacity="0.45" />
      <g className="va-accent">
        <path d={SPARK} transform="translate(74 96) scale(.75)" fill="currentColor" stroke="none" />
        <path d={SPARK} transform="translate(350 26) scale(.6)" fill="currentColor" stroke="none" />
      </g>
    </g>
  ),

  // 03 — product workbench: an editor, a live cursor and a component system
  'software-product-engineering': (
    <g>
      <rect x="42" y="16" width="188" height="80" />
      <path d="M42 34 H230" />
      <circle cx="52" cy="25" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="61" cy="25" r="2.2" fill="currentColor" stroke="none" opacity="0.45" />
      <circle cx="70" cy="25" r="2.2" fill="currentColor" stroke="none" opacity="0.45" />
      <path d="M54 48 H126" opacity="0.6" />
      <path d="M54 58 H104" opacity="0.6" />
      <path d="M66 68 H148" opacity="0.35" />
      <path d="M66 78 H96" opacity="0.35" />
      <path d="M54 78 H58" opacity="0.6" />
      <path d="M158 54 l16 25 4-10 10-3 Z" fill="currentColor" stroke="none" />
      <g opacity="0.5">
        <rect x="250" y="16" width="36" height="36" />
        <rect x="296" y="16" width="36" height="36" />
        <rect x="250" y="60" width="36" height="36" />
        <rect x="296" y="60" width="36" height="36" />
      </g>
      <path d="M262 34 H274 M268 28 V40" />
      <path d="M308 34 H320 M314 28 V40" opacity="0.45" />
      <path d="M262 78 H274 M268 72 V84" opacity="0.45" />
      <rect x="307" y="71" width="14" height="14" fill="currentColor" stroke="none" opacity="0.85" />
      <path d="M240 34 V78" strokeDasharray="4 6" opacity="0.35" />
    </g>
  ),

  // 04 — a bespoke assistant: concentric aperture, satellites and sparkles
  'bespoke-ai-solutions': (
    <g>
      <circle cx="200" cy="56" r="42" opacity="0.18" />
      <circle cx="200" cy="56" r="30" strokeDasharray="3 5" opacity="0.4" />
      <circle cx="200" cy="56" r="16" />
      <circle cx="200" cy="56" r="5.5" fill="currentColor" stroke="none" />
      <g opacity="0.7">
        <path d="M211 45 L220 36" />
        <path d="M189 45 L180 36" />
        <path d="M211 67 L220 76" />
        <path d="M189 67 L180 76" />
        <rect x="216" y="32" width="8" height="8" fill="currentColor" stroke="none" />
        <rect x="176" y="32" width="8" height="8" opacity="0.4" />
        <rect x="216" y="72" width="8" height="8" opacity="0.4" />
        <rect x="176" y="72" width="8" height="8" opacity="0.4" />
      </g>
      <path d="M146 56 H158 M242 56 H254" opacity="0.35" />
      <path d="M170 26 A44 44 0 0 1 230 26" strokeDasharray="3 7" opacity="0.35" />
      <path d="M170 86 A44 44 0 0 0 230 86" strokeDasharray="3 7" opacity="0.35" />
      <g className="va-accent">
        <path d={SPARK} transform="translate(92 38) scale(.8)" fill="currentColor" stroke="none" />
        <path d={SPARK} transform="translate(312 84) scale(.65)" fill="currentColor" stroke="none" />
      </g>
    </g>
  ),

  // 05 — a shield built from concentric controls, with a keyed core
  'cybersecurity-data-resilience': (
    <g>
      <path d="M200 14 L254 31 V61 C254 82 230 96 200 103 C170 96 146 82 146 61 V31 Z" />
      <path
        d="M200 28 L239 40 V61 C239 75 223 85 200 91 C177 85 161 75 161 61 V40 Z"
        opacity="0.32"
      />
      <circle cx="200" cy="49" r="6.5" />
      <path d="M196.5 55 L193 78 L207 78 L203.5 55 Z" />
      <path d="M200 14 V28" opacity="0.4" />
      <g opacity="0.3">
        <path d="M60 56 H128" strokeDasharray="12 6" />
        <path d="M272 56 H340" strokeDasharray="12 6" />
        <path d="M68 42 H112" strokeDasharray="2 6" />
        <path d="M288 42 H332" strokeDasharray="2 6" />
        <path d="M68 70 H112" strokeDasharray="2 6" />
        <path d="M288 70 H332" strokeDasharray="2 6" />
      </g>
      <path d="M58 56 h3 M339 56 h3" opacity="0.7" />
      <path d="M130 18 v10 M270 18 v10" opacity="0.22" />
      <path d="M130 86 v10 M270 86 v10" opacity="0.22" />
    </g>
  ),

  // 06 — cloud foundation resolving into a layered platform stack
  'cloud-platform-engineering': (
    <g>
      <path d="M56 80 C44 80 36 69 40 57 C44 45 57 40 68 43 C71 28 88 18 104 24 C118 12 142 18 145 36 C164 34 177 47 174 62 C171 73 160 80 148 80 Z" />
      <path d="M58 88 H172" opacity="0.22" />
      <g opacity="0.5">
        <rect x="62" y="88" width="92" height="7" />
        <rect x="62" y="97" width="92" height="7" />
        <rect x="70" y="90" width="5" height="3" fill="currentColor" stroke="none" />
        <rect x="70" y="99" width="5" height="3" fill="currentColor" stroke="none" />
      </g>
      <path d="M198 56 H228" strokeDasharray="4 6" opacity="0.6" />
      <path d="M220 50 L228 56 L220 62" />
      <g>
        <rect x="242" y="18" width="112" height="16" />
        <rect x="242" y="46" width="112" height="16" />
        <rect x="242" y="74" width="112" height="16" />
        <rect x="250" y="23" width="6" height="6" fill="currentColor" stroke="none" />
        <rect x="250" y="51" width="6" height="6" fill="currentColor" stroke="none" opacity="0.5" />
        <rect x="250" y="79" width="6" height="6" fill="currentColor" stroke="none" opacity="0.5" />
        <path d="M264 26 H336" opacity="0.35" />
        <path d="M264 54 H336" opacity="0.35" />
        <path d="M264 82 H336" opacity="0.35" />
      </g>
      <path d="M354 18 V90" opacity="0.3" />
      <path d="M349 18 H359 M349 90 H359" opacity="0.3" />
    </g>
  ),

  // 07 — governed data in, decision-ready signal out
  'data-engineering-intelligence': (
    <g>
      <ellipse cx="78" cy="30" rx="32" ry="9" />
      <path d="M46 30 V70 A32 9 0 0 0 110 70 V30" />
      <path d="M46 43 A32 9 0 0 0 110 43" opacity="0.4" />
      <path d="M46 56 A32 9 0 0 0 110 56" opacity="0.4" />
      <path d="M120 56 H188" strokeDasharray="4 6" opacity="0.55" />
      <path d="M180 50 L188 56 L180 62" />
      <g opacity="0.4">
        <circle cx="134" cy="56" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="152" cy="56" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="170" cy="56" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <rect x="200" y="44" width="24" height="24" />
      <path d="M206 56 H218 M212 50 V62" opacity="0.55" />
      <path d="M230 56 H262" strokeDasharray="4 6" opacity="0.55" />
      <path d="M254 50 L262 56 L254 62" />
      <path d="M278 92 H354" />
      <path d="M278 44 V92" opacity="0.4" />
      <rect x="282" y="62" width="16" height="30" />
      <rect x="306" y="44" width="16" height="48" fill="currentColor" stroke="none" />
      <rect x="330" y="70" width="16" height="22" />
      <path d="M290 54 L314 38 L338 60 L354 48" opacity="0.4" />
      <circle cx="354" cy="48" r="2.6" fill="currentColor" stroke="none" />
      <path d="M278 100 H354" opacity="0.2" />
      <path d="M282 96 V104 M322 96 V104 M354 96 V104" opacity="0.2" />
    </g>
  ),

  // 08 — mechanical system mirrored by its digital twin
  'advanced-engineering-technologies': (
    <g>
      {gearTeeth.map((angle) => (
        <rect
          key={angle}
          x="-4"
          y="-43"
          width="8"
          height="14"
          transform={`translate(120 56) rotate(${angle})`}
        />
      ))}
      <circle cx="120" cy="56" r="30" />
      <circle cx="120" cy="56" r="12" />
      <circle cx="120" cy="56" r="3" fill="currentColor" stroke="none" />
      <path d="M120 36 V44 M120 68 V76 M100 56 H108 M132 56 H140" opacity="0.35" />
      <path d="M156 56 H230" strokeDasharray="4 6" opacity="0.55" />
      <path d="M222 50 L230 56 L222 62" />
      <circle cx="190" cy="56" r="3" fill="currentColor" stroke="none" className="va-accent" />
      <rect x="240" y="34" width="82" height="58" strokeDasharray="3 4" opacity="0.28" />
      <rect x="234" y="28" width="82" height="58" />
      <rect x="242" y="36" width="66" height="42" />
      <path d="M275 28 V14" />
      <path d="M265 17 A15 15 0 0 1 285 17" opacity="0.5" />
      <path d="M257 11 A23 23 0 0 1 293 11" opacity="0.3" />
      <g opacity="0.45">
        <path d="M250 50 H274" />
        <path d="M250 60 H266" />
        <path d="M250 70 H280" />
      </g>
    </g>
  ),

  // 09 — a globe, a hub and an enabled channel network
  'technology-distribution-solutions': (
    <g>
      <circle cx="132" cy="56" r="34" />
      <ellipse cx="132" cy="56" rx="13" ry="34" opacity="0.4" />
      <ellipse cx="132" cy="56" rx="25" ry="34" opacity="0.22" />
      <path d="M100 42 Q132 32 164 42" opacity="0.4" />
      <path d="M98 70 Q132 80 166 70" opacity="0.4" />
      <path d="M132 22 V90" opacity="0.22" />
      <g opacity="0.7">
        <circle cx="112" cy="34" r="2.4" fill="currentColor" stroke="none" className="va-accent" />
        <circle cx="148" cy="46" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="124" cy="76" r="2.4" fill="currentColor" stroke="none" />
      </g>
      <path d="M172 56 H246" strokeDasharray="4 6" opacity="0.55" />
      <path d="M238 50 L246 56 L238 62" />
      <circle cx="262" cy="56" r="44" strokeDasharray="3 7" opacity="0.28" />
      <circle cx="262" cy="56" r="9" />
      <circle cx="262" cy="56" r="3" fill="currentColor" stroke="none" />
      <path d="M270 49 L320 25" opacity="0.5" />
      <path d="M271 58 L337 58" opacity="0.5" />
      <path d="M269 62 L318 87" opacity="0.5" />
      <circle cx="326" cy="22" r="4.5" />
      <circle cx="342" cy="58" r="4.5" />
      <circle cx="324" cy="90" r="4.5" />
      <circle cx="326" cy="22" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="342" cy="58" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="324" cy="90" r="1.6" fill="currentColor" stroke="none" />
      <path d="M352 34 v10 M352 70 v10" opacity="0.18" />
    </g>
  ),
}

export default function VerticalArt({ id, className = '', ...rest }) {
  const scene = scenes[id] ?? scenes['digital-transformation']

  return (
    <svg
      viewBox="0 0 400 112"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {scene}
      {/* registration ticks — the drawing-sheet frame */}
      <g opacity="0.16" strokeWidth="1.2">
        <path d="M14 20 v-6 h6" />
        <path d="M386 92 v6 h-6" />
      </g>
    </svg>
  )
}
