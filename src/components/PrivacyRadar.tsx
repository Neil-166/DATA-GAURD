interface PrivacyRadarProps { score: number; compact?: boolean }

export function PrivacyRadar({ score, compact }: PrivacyRadarProps) {
  const values = [score, Math.min(98, score + 4), Math.max(10, score - 12), Math.max(12, score - 18), Math.min(94, score + 1), Math.max(14, score - 8)]
  const labels = ['MINIMIZE', 'CONSENT', 'ACCESS', 'EXPOSURE', 'DURATION', 'SHARING']
  const points = values.map((value, index) => {
    const angle = (-90 + index * 60) * Math.PI / 180
    const radius = 42 * value / 100
    return `${50 + Math.cos(angle) * radius},${50 + Math.sin(angle) * radius}`
  }).join(' ')
  const rings = [16, 29, 42].map((radius, ring) => <polygon key={ring} points={Array.from({ length: 6 }, (_, index) => {
    const angle = (-90 + index * 60) * Math.PI / 180
    return `${50 + Math.cos(angle) * radius},${50 + Math.sin(angle) * radius}`
  }).join(' ')} className="radar-ring" />)
  return <div className={compact ? 'radar compact-radar' : 'radar'}><svg viewBox="0 0 100 100" aria-label="Privacy radar chart">{rings}{Array.from({ length: 6 }, (_, index) => { const angle = (-90 + index * 60) * Math.PI / 180; return <line key={index} x1="50" y1="50" x2={50 + Math.cos(angle) * 42} y2={50 + Math.sin(angle) * 42} className="radar-axis" /> })}<polygon points={points} className="radar-shape" /></svg>{!compact && <div className="radar-labels">{labels.map(label => <span key={label}>{label}</span>)}</div>}</div>
}
