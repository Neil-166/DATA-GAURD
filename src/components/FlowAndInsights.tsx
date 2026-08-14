import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BellRing, Check, ChevronRight, CircleHelp, Clock3, FileCheck2, LockKeyhole, MapPin, RefreshCcw, ShieldBan, ShieldCheck, Sparkles, TimerReset, X } from 'lucide-react'
import { getAsset } from '../mockData'
import type { AuditEvent, RequestStatus, Scenario } from '../types'
import { PrivacyRadar } from './PrivacyRadar'
import { ScoreRing } from './ScoreRing'

interface FlowProps { scenario: Scenario; selectedIds: string[]; status: RequestStatus; onRevoke: () => void; onReset: () => void }

export function DataFlow({ scenario, selectedIds, status, onRevoke, onReset }: FlowProps) {
  const live = status === 'active'
  const stopped = status === 'revoked' || status === 'denied'
  return <section className="flow-section panel"><div className="panel-heading compact-heading"><div><p className="section-kicker"><span className={`dot ${live ? 'safe' : 'warning'}`} /> DATA ACCESS FLOW</p><h2>{live ? 'Your data has a visible route.' : stopped ? 'The connection is closed.' : 'Nothing leaves without approval.'}</h2></div>{live && <span className="live-chip"><i /> AUTHORIZED</span>}</div>
    <div className={`flow-visual ${live ? 'flow-live' : ''} ${stopped ? 'flow-stopped' : ''}`}>
      <div className="flow-node person"><span className="node-avatar">AM</span><div><small>MY DATA</small><strong>Aarav Mehta</strong><em>{live ? `${selectedIds.length} minimized fields` : 'Protected vault'}</em></div></div>
      <div className="flow-connector"><span className="data-packet"><i /><i /><i /></span><ArrowRight size={17} /></div>
      <div className="flow-node dataguard"><span className="node-avatar shield"><ShieldCheck size={20} /></span><div><small>PRIVACY BOUNDARY</small><strong>DATAGUARD</strong><em>Policy enforced</em></div></div>
      <div className="flow-connector"><span className="data-packet"><i /><i /><i /></span>{stopped ? <X size={18} /> : <ArrowRight size={17} />}</div>
      <div className={`flow-node receiver ${stopped ? 'blocked' : ''}`}><span className="node-avatar company" style={{ borderColor: scenario.accent }}>{scenario.requesterInitials}</span><div><small>AUTHORIZED AI</small><strong>{scenario.requester}</strong><em>{live ? `Expires in ${scenario.duration} days` : stopped ? 'No access permitted' : 'Awaiting consent'}</em></div></div>
    </div>
    {live && <div className="flow-footer"><span><Check size={14} /> {selectedIds.map(id => getAsset(id).transformedValue).join(' · ')}</span><button className="button button-revoke" onClick={onRevoke}><ShieldBan size={15} /> REVOKE ACCESS</button></div>}
    {stopped && <div className="flow-footer revocation-footer"><span><LockKeyhole size={14} /> DATAGUARD has stopped this route. No further access is permitted.</span><button className="text-button" onClick={onReset}><RefreshCcw size={14} /> RESET DEMO</button></div>}
  </section>
}

interface InspectorProps { assetId: string; scenario: Scenario; selected: boolean; onToggle: () => void }
export function PrivacyInspector({ assetId, scenario, selected, onToggle }: InspectorProps) {
  const asset = getAsset(assetId)
  const field = scenario.requestedFields.find(item => item.assetId === assetId)
  if (!field) return null
  return <aside className="inspector panel"><div className="inspector-label"><span className={`data-icon ${asset.sensitivity}`}>{asset.icon}</span><span>DATA INTELLIGENCE</span></div><h3>{asset.label}</h3><p className="asset-description">{asset.description}</p><div className="inspection-metrics"><div><span>SENSITIVITY</span><strong className={asset.sensitivity}>{asset.sensitivity.toUpperCase()}</strong></div><div><span>REQUESTED</span><strong>{field.necessity.toUpperCase()}</strong></div></div><div className="why-box"><div><CircleHelp size={15} /><strong>WHY DO YOU NEED THIS?</strong></div><p>“{field.reason}”</p></div><div className="transform-box"><span>DATAGUARD RECOMMENDS</span><div><div><small>RAW</small><strong>{asset.rawValue}</strong></div><ArrowRight size={14} /><div className="minimized"><small>MINIMIZED</small><strong>{field.recommendedForm}</strong></div></div></div><button className={`inspector-action ${selected ? 'is-on' : ''}`} onClick={onToggle}>{selected ? <><Check size={15} /> ALLOW MINIMIZED FORM</> : <><X size={15} /> BLOCK THIS FIELD</>}</button></aside>
}

interface TimelineProps { events: AuditEvent[]; status: RequestStatus; selectedEventId: string | null; onSelectEvent: (id: string) => void; onOpenReceipt: () => void }
export function ConsentTimeline({ events, status, selectedEventId, onSelectEvent, onOpenReceipt }: TimelineProps) {
  const selectedEvent = events.find(event => event.id === selectedEventId)
  return <section className="timeline panel"><div className="panel-heading compact-heading"><div><p className="section-kicker"><span className="dot violet-dot" /> CONSENT TIMELINE</p><h2>Your decisions are <em>understandable.</em></h2></div><button className="text-button" onClick={onOpenReceipt}><FileCheck2 size={14} /> VIEW RECEIPT</button></div><div className="timeline-events">{events.map(event => <button className={`timeline-event ${selectedEventId === event.id ? 'selected-event' : ''}`} key={event.id} onClick={() => onSelectEvent(event.id)}><span className={`event-dot ${event.type}`} /><time>{event.time}</time><div><strong>{event.title}</strong><p>{event.detail}</p></div><ChevronRight size={15} /></button>)}{selectedEvent && <div className="timeline-detail"><span>EVENT DETAIL · {selectedEvent.time}</span><strong>{selectedEvent.title}</strong><p>{selectedEvent.detail} This audit event is kept in this local synthetic demo.</p></div>}{status === 'active' && <div className="expiry-note"><TimerReset size={15} /><div><strong>AUTO-EXPIRY SCHEDULED</strong><span>Access ends in {status === 'active' ? '30 days' : '—'} unless you revoke sooner.</span></div></div>}</div></section>
}

export function PrivacyHealth({ score, selectedCount, status }: { score: number; selectedCount: number; status: RequestStatus }) {
  const privacyScore = status === 'active' ? Math.max(55, 92 - selectedCount * 7) : status === 'revoked' ? 94 : Math.max(46, 86 - selectedCount * 3)
  return <section className="privacy-health panel"><div className="panel-heading compact-heading"><div><p className="section-kicker"><span className="dot safe" /> PRIVACY HEALTH</p><h2>Control stays measurable.</h2></div><ScoreRing score={privacyScore} label="YOUR SCORE" size="sm" /></div><div className="health-content"><PrivacyRadar score={privacyScore} compact /><div className="health-stats"><div><span>ACTIVE PERMISSIONS</span><strong>{status === 'active' ? '1' : '0'}</strong></div><div><span>DATA MINIMIZED</span><strong>{selectedCount ? `${Math.round((1 - selectedCount / 11) * 100)}%` : '100%'}</strong></div><div><span>THIRD-PARTY ACCESS</span><strong>{status === 'active' ? 'LIMITED' : 'NONE'}</strong></div></div></div></section>
}

interface ReceiptProps { open: boolean; onClose: () => void; scenario: Scenario; selectedIds: string[]; status: RequestStatus }
export function PrivacyReceipt({ open, onClose, scenario, selectedIds, status }: ReceiptProps) {
  if (!open) return null
  const blocked = scenario.requestedFields.filter(field => !selectedIds.includes(field.assetId))
  return <AnimatePresence><motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><motion.article className="receipt-modal" initial={{ opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 22 }} onClick={event => event.stopPropagation()}><button className="modal-close" onClick={onClose}><X size={17} /></button><div className="receipt-mark"><ShieldCheck size={22} /></div><p className="section-kicker">DATAGUARD PRIVACY RECEIPT</p><h2>{status === 'revoked' ? 'Access revoked.' : 'Limited access approved.'}</h2><p className="receipt-description">A plain-language record of the decision made through DATAGUARD.</p><div className="receipt-grid"><div><span>REQUESTER</span><strong>{scenario.requester}</strong></div><div><span>PURPOSE</span><strong>{scenario.purpose}</strong></div><div><span>DURATION</span><strong>{status === 'revoked' ? 'Ended early' : `${scenario.duration} days`}</strong></div><div><span>STATUS</span><strong className={status === 'revoked' ? 'coral' : 'mint'}>{status === 'revoked' ? 'REVOKED' : 'ACTIVE'}</strong></div></div><div className="receipt-list"><div><span><Check size={13} /> DATA SHARED</span><p>{selectedIds.length ? selectedIds.map(id => getAsset(id).transformedValue).join(' · ') : 'Nothing shared'}</p></div><div><span><X size={13} /> DATA BLOCKED</span><p>{blocked.map(item => getAsset(item.assetId).label).join(' · ')}</p></div></div><div className="receipt-foot"><Clock3 size={14} /> Decision recorded locally in this synthetic demo.</div></motion.article></motion.div></AnimatePresence>
}
