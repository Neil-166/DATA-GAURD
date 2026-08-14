interface ScoreRingProps { score: number; label?: string; size?: 'sm' | 'lg' }
export function ScoreRing({ score, label = 'PRIVACY RISK', size = 'lg' }: ScoreRingProps) {
  const radius = 43
  const circumference = 2 * Math.PI * radius
  return <div className={`score-ring ${size}`}><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r={radius} className="score-track" /><circle cx="55" cy="55" r={radius} className="score-progress" style={{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - score / 100) }} /></svg><div className="score-number"><strong>{score}</strong><small>/ 100</small><span>{label}</span></div></div>
}
