import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, CheckCircle2, ShieldAlert, Sparkles, WandSparkles } from 'lucide-react'
import { getAsset } from '../mockData'
import { fieldStatus } from '../privacyEngine'
import type { PrivacyMode, RequestStatus, RiskResult, Scenario } from '../types'
import { ScoreRing } from './ScoreRing'

interface RequestAnalysisProps {
  scenario: Scenario
  risk: RiskResult
  selectedIds: string[]
  status: RequestStatus
  minimized: boolean
  privacyMode: PrivacyMode
  onMinimize: () => void
  onApprove: () => void
  onDeny: () => void
  onModeChange: (mode: PrivacyMode) => void
}

export function RequestAnalysis({ scenario, risk, selectedIds, status, minimized, privacyMode, onMinimize, onApprove, onDeny, onModeChange }: RequestAnalysisProps) {
  const total = scenario.requestedFields.length
  const removed = total - selectedIds.length
  return <section className="request-analysis panel">
    <div className="panel-heading compact-heading"><div><p className="section-kicker"><span className="dot warning" /> DATA ACCESS REQUEST</p><h2>{scenario.requester}</h2><p className="muted">{scenario.purpose}</p></div><div className="company-avatar" style={{ borderColor: scenario.accent }}>{scenario.requesterInitials}</div></div>
    <div className="analysis-summary"><div><strong>{total}</strong><span>REQUESTED</span></div><ArrowRight size={16} /><div><strong className="mint">{risk.requiredFields.length}</strong><span>NECESSARY</span></div><div><strong className="lavender">{risk.optionalFields.length}</strong><span>OPTIONAL</span></div><div><strong className="coral">{risk.excessiveFields.length}</strong><span>EXCESSIVE</span></div></div>
    <div className="risk-card"><div><div className="risk-title"><ShieldAlert size={15} /> DATAGUARD PRIVACY RISK <span>SIMULATION</span></div><div className={`risk-level risk-${risk.level.toLowerCase()}`}>{risk.level} RISK</div><p>{risk.level === 'HIGH' || risk.level === 'CRITICAL' ? 'This request asks for more context than its purpose can justify.' : 'The currently selected data is proportionate to the stated purpose.'}</p></div><ScoreRing score={risk.score} size="sm" /></div>
    <div className="risk-breakdown">{risk.breakdown.map(item => <div className="risk-row" key={item.label}><span>{item.label}</span><div className="risk-bar"><i className={item.tone} style={{ width: `${Math.min(100, item.value * 2.5)}%` }} /></div><strong>{item.value}%</strong></div>)}</div>
    <div className="mode-card"><div><div className="mode-head"><span>PRIVACY MODE</span><strong>{privacyMode.toUpperCase()}</strong></div><input aria-label="Privacy mode" type="range" min="0" max="2" value={privacyMode === 'flexible' ? 0 : privacyMode === 'balanced' ? 1 : 2} onChange={event => onModeChange((['flexible', 'balanced', 'strict'] as PrivacyMode[])[Number(event.target.value)])} /><div className="range-labels"><span>FLEXIBLE</span><span>BALANCED</span><span>STRICT</span></div></div></div>
    <div className="recommendation"><WandSparkles size={16} /><div><span>DATAGUARD RECOMMENDS</span><p>{minimized ? `You removed ${removed} unnecessary fields. Only purpose-linked, minimized data is selected.` : 'Share a smaller, safer set of data that is still useful for this service.'}</p></div></div>
    {status === 'review' && <div className="analysis-actions"><button className="button button-minimize" onClick={onMinimize}><Sparkles size={15} /> {minimized ? 'MINIMIZED' : 'MINIMIZE MY DATA'}</button><div><button className="button button-primary small" onClick={onApprove} disabled={!selectedIds.length}><CheckCircle2 size={15} /> APPROVE</button><button className="text-button deny" onClick={onDeny}>DENY REQUEST</button></div></div>}
    {status === 'active' && <div className="decision-banner approved"><CheckCircle2 size={16} /><div><strong>LIMITED ACCESS APPROVED</strong><span>{selectedIds.length} minimized fields · {scenario.duration} days</span></div></div>}
    {status === 'denied' && <div className="decision-banner denied"><ShieldAlert size={16} /><div><strong>REQUEST DENIED</strong><span>No data left DATAGUARD.</span></div></div>}
    {status === 'revoked' && <div className="decision-banner revoked"><ShieldAlert size={16} /><div><strong>ACCESS REVOKED</strong><span>{scenario.requester} can no longer access your data.</span></div></div>}
  </section>
}

export function PermissionBuilder({ scenario, selectedIds, focusedAssetId, onFocus, onToggle }: { scenario: Scenario; selectedIds: string[]; focusedAssetId: string; onFocus: (id: string) => void; onToggle: (id: string) => void }) {
  return <section className="permission-builder panel"><div className="panel-heading compact-heading"><div><p className="section-kicker"><span className="dot violet-dot" /> PERMISSION BUILDER</p><h2>Choose what crosses the boundary.</h2></div><span className="selection-count">{selectedIds.length} / {scenario.requestedFields.length} SELECTED</span></div><div className="permission-grid">{scenario.requestedFields.map(field => { const asset = getAsset(field.assetId); const selected = selectedIds.includes(field.assetId); return <motion.article layout key={field.assetId} onClick={() => onFocus(field.assetId)} className={`permission-card ${selected ? 'allowed' : ''} ${focusedAssetId === field.assetId ? 'focused' : ''}`}><div className="card-top"><span className={`data-icon ${asset.sensitivity}`}>{asset.icon}</span><span className={`necessity-pill ${field.necessity}`}>{fieldStatus(field)}</span></div><h3>{asset.label}</h3><p>Sensitivity <strong className={asset.sensitivity}>{asset.sensitivity}</strong></p><div className="permission-card-bottom"><button className={`mini-toggle ${selected ? 'on' : ''}`} onClick={event => { event.stopPropagation(); onToggle(field.assetId) }} aria-label={`Toggle ${asset.label}`}><i /></button><span>{selected ? 'ALLOW' : 'BLOCK'}</span></div></motion.article> })}</div></section>
}
