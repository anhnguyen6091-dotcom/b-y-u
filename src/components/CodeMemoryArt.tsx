import type { MemoryItem } from '../data/giftConfig';

interface CodeMemoryArtProps {
  scene: MemoryItem['scene'];
  idPrefix: string;
  caption: string;
}

const STARS = [
  [42, 48, 2],
  [104, 82, 1.5],
  [180, 39, 2],
  [276, 74, 1.5],
  [374, 43, 2],
  [433, 102, 1.5],
  [68, 174, 1.5],
  [408, 222, 2],
] as const;

export function CodeMemoryArt({ scene, idPrefix, caption }: CodeMemoryArtProps) {
  const skyId = `${idPrefix}-sky`;
  const lightId = `${idPrefix}-light`;
  const coatId = `${idPrefix}-coat`;

  return (
    <svg
      viewBox="0 0 480 480"
      role="img"
      aria-label={caption}
      className="memory-art h-full w-full"
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={scene === 'cocoa-date' ? '#301522' : '#230b20'} />
          <stop offset="58%" stopColor={scene === 'winter-walk' ? '#9a3657' : '#762a4c'} />
          <stop offset="100%" stopColor="#e9a47f" />
        </linearGradient>
        <linearGradient id={lightId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="100%" stopColor="#e8a77f" />
        </linearGradient>
        <linearGradient id={coatId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4c8b0" />
          <stop offset="100%" stopColor="#ad5368" />
        </linearGradient>
      </defs>

      <rect width="480" height="480" fill={`url(#${skyId})`} />
      <circle cx="374" cy="106" r="44" fill="#ffe5c5" opacity=".12" />
      <circle cx="374" cy="106" r="26" fill="#ffe7c9" opacity=".7" />

      {STARS.map(([cx, cy, r], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={r}
          fill="#fff1d2"
          opacity=".8"
          className={index % 2 === 0 ? 'svg-twinkle' : undefined}
        />
      ))}

      {scene === 'winter-walk' && (
        <>
          <path d="M0 208h95V95H0zm385-25h95V72h-95z" fill="#3c1730" opacity=".8" />
          {[0, 1, 2, 3].map((index) => (
            <g key={index} fill="#ffd28f" opacity=".75">
              <rect x={16 + index * 19} y="120" width="8" height="13" rx="2" />
              <rect x={398 + index * 18} y="104" width="8" height="13" rx="2" />
            </g>
          ))}
          <path d="M0 321 Q110 287 235 318T480 306v174H0z" fill="#f3d9db" opacity=".82" />
          <path d="M63 295V194m-12 30 12-24 12 24" fill="none" stroke="#432034" strokeWidth="7" strokeLinecap="round" />
          <circle cx="63" cy="190" r="12" fill={`url(#${lightId})`} className="svg-lantern" />
          <path d="M177 328q-4-55 27-72 32 17 28 72z" fill="#641e3b" />
          <circle cx="204" cy="235" r="23" fill="#f0c3a9" />
          <path d="M171 315q-4-53 34-65 37 15 38 65l-18 17h-38z" fill={`url(#${coatId})`} />
          <path d="M198 260l13 0 9 49h-28z" fill="#dd9a74" />
          <path d="M234 336q-4-54 30-73 33 16 31 73z" fill="#273346" />
          <circle cx="264" cy="242" r="22" fill="#dcae94" />
          <path d="M230 320q-2-53 34-64 37 15 40 64l-16 17h-42z" fill="#39425c" />
          <path d="M251 264l13 0 10 49h-28z" fill="#c7777d" />
          <path d="M223 311q15-9 28-4" fill="none" stroke="#ffe1c1" strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      {scene === 'cocoa-date' && (
        <>
          <path d="M0 260h480v220H0z" fill="#401d31" />
          <path d="M44 210h392v16H44z" fill="#d69c7b" />
          <path d="M60 226h360v60H60z" fill="#5a2a3d" />
          <path d="M103 211v-70h22v70m236 0v-70h22v70" fill="#edb18a" />
          <path d="M115 183q-9-24 9-35 16 15 7 35" fill="#ffb365" className="svg-flame" />
          <path d="M354 183q-9-24 9-35 16 15 7 35" fill="#ffb365" className="svg-flame" />
          <path d="M45 333h390v23H45z" fill="#bd846d" />
          <path d="M75 356v83m330-83v83" stroke="#8d554d" strokeWidth="12" />
          <path d="M139 344h89v76q-45 21-89 0z" fill="#f6ded0" />
          <path d="M228 360q35-2 23 30-7 16-23 5" fill="none" stroke="#f6ded0" strokeWidth="10" />
          <path d="M147 344q18-20 36 0 19-20 37 0" fill="#6a3147" />
          <path d="M265 344h89v76q-45 21-89 0z" fill="#edc3b0" />
          <path d="M354 360q35-2 23 30-7 16-23 5" fill="none" stroke="#edc3b0" strokeWidth="10" />
          <path d="M273 344q18-20 36 0 19-20 37 0" fill="#8a455b" />
          <path d="M229 299c-12-20-42-5-27 13l27 23 27-23c15-18-15-33-27-13z" fill="#f58aa0" className="svg-heart-glow" />
        </>
      )}

      {scene === 'christmas-eve' && (
        <>
          <path d="M0 362q111-27 231 3t249-5v120H0z" fill="#e8c7c5" opacity=".88" />
          <path d="M240 82 145 222h190z" fill="#1e634f" />
          <path d="M240 144 116 307h248z" fill="#14513f" />
          <path d="M240 210 91 388h298z" fill="#0d3d34" />
          <path d="M218 376h44v55h-44z" fill="#744331" />
          <path d="M240 56l10 23 25 2-19 16 6 24-22-13-22 13 6-24-19-16 25-2z" fill={`url(#${lightId})`} className="svg-twinkle" />
          <path d="M162 230q78 39 156 0m-194 81q116 48 232 0m-280 53q164 54 328 0" fill="none" stroke="#e8b48d" strokeWidth="6" strokeLinecap="round" />
          {[{ x: 183, y: 233 }, { x: 284, y: 256 }, { x: 136, y: 304 }, { x: 238, y: 324 }, { x: 331, y: 308 }, { x: 182, y: 359 }, { x: 294, y: 365 }].map((led, index) => (
            <circle key={index} cx={led.x} cy={led.y} r="7" fill={index % 2 ? '#f5a2bc' : '#ffe7a4'} className="svg-twinkle" />
          ))}
          <circle cx="85" cy="361" r="18" fill="#dcae94" />
          <path d="M52 446q0-67 34-69 36 3 39 69z" fill="#792b48" />
          <circle cx="396" cy="354" r="18" fill="#edc3a9" />
          <path d="M358 446q2-67 37-70 38 4 41 70z" fill="#39425c" />
        </>
      )}

      {scene === 'cozy-gift' && (
        <>
          <path d="M0 281q100-60 240 0t240 0v199H0z" fill="#512a3d" />
          <path d="M63 272q0-62 52-62h250q52 0 52 62v89H63z" fill="#bd826e" />
          <path d="M42 347q0-22 24-22h348q24 0 24 22v85H42z" fill="#e0b39c" />
          <path d="M147 317q8-56 52-56 40 8 42 57 53-61 99-2l27 76q-116 45-246 0z" fill="#f3ded4" />
          <circle cx="190" cy="257" r="23" fill="#e9c2a9" />
          <path d="M158 304q2-45 32-48 38 4 45 49" fill="#8a455b" />
          <circle cx="293" cy="257" r="23" fill="#d7a98f" />
          <path d="M260 304q3-45 32-48 39 4 45 49" fill="#39425c" />
          <path d="M127 349q111-55 227 0v49q-117 42-227 0z" fill="#eac3b6" />
          <path d="M205 348h75v67h-75z" fill="#c63858" />
          <path d="M235 348h15v67h-15z" fill="#f4d2ab" />
          <path d="M197 337h91v20h-91z" fill="#e45c72" />
          <path d="M241 338c-30-28-52-5-30 7 12 7 21 5 30-7zm0 0c30-28 52-5 30 7-12 7-21 5-30-7z" fill={`url(#${lightId})`} />
          <path d="M90 190v-24m0 12c-17-2-18-17-18-17s17-2 18 17zm0-6c17-2 18-17 18-17s-17-2-18 17z" fill="#ffe7aa" />
        </>
      )}

      <path d="M0 445q105-19 203 0t277-3v38H0z" fill="#fff4e8" opacity=".56" />
      {[30, 108, 168, 319, 378, 455].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy={index % 2 === 0 ? 423 : 452}
          r={index % 3 === 0 ? 3 : 2}
          fill="#fff8eb"
          opacity=".8"
        />
      ))}
    </svg>
  );
}
