interface Props { areaSqm: number; annualRainMm: number; tankPct: number; className?: string }

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const CX = 180, EAVE = 150, GROUND = 280
const TANK = { x: 376, y: 172, w: 78, h: 108 }

/** Illustration only: roof width follows area, rain follows the location, tank level follows demand met. */
export default function RoofScene({ areaSqm, annualRainMm, tankPct, className = '' }: Props) {
  const roofW = 150 + 160 * clamp01((Math.sqrt(areaSqm) - 5) / 20)
  const left = CX - roofW / 2, right = CX + roofW / 2
  const wallL = left + 18, wallW = roofW - 36
  const drops = Math.round(12 + 34 * clamp01((annualRainMm - 500) / 2500))
  const pct = Math.round(clamp01(tankPct / 100) * 100)
  return (
    <svg viewBox="0 0 480 296" className={`block w-full ${className}`} role="img"
      aria-label={`House collecting rain into a tank. The tank is ${pct} percent full, the share of the household's yearly water the roof can supply.`}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFF0F5" /><stop offset="1" stopColor="#F0FDFA" /></linearGradient>
        <clipPath id="tank-clip"><rect x={TANK.x + 3} y={TANK.y + 3} width={TANK.w - 6} height={TANK.h - 6} rx="7" /></clipPath>
      </defs>
      <rect width="480" height="296" fill="url(#sky)" />
      <g fill="#fff"><ellipse cx="96" cy="34" rx="58" ry="17" /><ellipse cx="136" cy="25" rx="36" ry="19" /><ellipse cx="330" cy="40" rx="64" ry="16" /><ellipse cx="300" cy="29" rx="34" ry="18" /></g>
      <g stroke="#0891B2" strokeWidth="2" strokeLinecap="round" opacity="0.55">
        {Array.from({ length: drops }, (_, i) => {
          const x = (i * 137.5) % 470 + 5, phase = (i * 0.618) % 1
          return <line key={i} className="rain-drop" x1={x} x2={x - 2} y1={phase * 220} y2={phase * 220 + 11} style={{ animationDelay: `${-phase * 1.1}s` }} />
        })}
      </g>
      <rect y={GROUND} width="480" height="16" fill="#99D5C3" />
      <rect x={wallL} y={EAVE} width={wallW} height={GROUND - EAVE} fill="#fff" />
      <rect x={CX - 17} y={GROUND - 62} width="34" height="62" rx="3" fill="#0F766E" />
      <circle cx={CX + 9} cy={GROUND - 30} r="2.5" fill="#CCFBF1" />
      {[wallL + wallW * 0.17, wallL + wallW * 0.83].map((x) => (
        <g key={x} stroke="#0F766E" strokeWidth="2"><rect x={x - 13} y={190} width="26" height="28" rx="2" fill="#CFFAFE" /><path d={`M${x} 190v28M${x - 13} 204h26`} /></g>
      ))}
      <polygon points={`${left},${EAVE} ${CX},72 ${right},${EAVE}`} fill="#115E59" />
      <rect x={left - 4} y={EAVE - 2} width={roofW + 8} height="9" rx="4" fill="#475569" />
      <path d={`M${right} ${EAVE + 3}H${TANK.x + TANK.w / 2}V${TANK.y}`} fill="none" stroke="#475569" strokeWidth="9" strokeLinejoin="round" />
      <path className="pipe-flow" d={`M${right} ${EAVE + 3}H${TANK.x + TANK.w / 2}V${TANK.y}`} fill="none" stroke="#67E8F9" strokeWidth="3" strokeLinejoin="round" />
      <rect x={TANK.x} y={TANK.y} width={TANK.w} height={TANK.h} rx="10" fill="#fff" stroke="#475569" strokeWidth="3" />
      <g clipPath="url(#tank-clip)">
        <rect className="tank-water" x={TANK.x + 3} y={TANK.y + 3} width={TANK.w - 6} height={TANK.h - 6} fill="#22B8D1" style={{ transform: `scaleY(${pct / 100})` }} />
      </g>
      <rect x={TANK.x + 11} y={TANK.y + 38} width={TANK.w - 22} height="30" rx="15" fill="#fff" />
      <text x={TANK.x + TANK.w / 2} y={TANK.y + 60} textAnchor="middle" fontSize="20" fontWeight="800" fill="#134E4A">{pct}%</text>
    </svg>
  )
}
