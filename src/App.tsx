import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, ArrowLeft, ChevronRight, FileCheck2, LayoutDashboard, Menu, PanelRightOpen, Play, RotateCcw, ShieldCheck, Sparkles, X } from 'lucide-react'
import { dataAssets, scenarios } from './mockData'
import { analyzeRequest, minimizedSelection } from './privacyEngine'
import type { AuditEvent, PrivacyMode, RequestStatus, ScenarioId } from './types'
import { Landing } from './components/Landing'
import { DataUniverse } from './components/DataUniverse'
import { PermissionBuilder, RequestAnalysis } from './components/RequestAnalysis'
import { ConsentTimeline, DataFlow, PrivacyHealth, PrivacyInspector, PrivacyReceipt } from './components/FlowAndInsights'

const initialEvents: AuditEvent[] = [
  { id: 'request', time: '10:32', title: 'AI Financial Assistant requested data', detail: 'A simulated request for 11 personal data fields.', type: 'request' },
  { id: 'analysis', time: '10:33', title: 'DATAGUARD completed its analysis', detail: '5 necessary · 3 optional · 3 excessive fields identified.', type: 'analysis' },
]

function App() {
  const [entered, setEntered] = useState(false)
  const [scenarioId, setScenarioId] = useState<ScenarioId>('finance')
  const [selectedIds, setSelectedIds] = useState<string[]>(scenarios[0].requestedFields.map(field => field.assetId))
  const [focusedAssetId, setFocusedAssetId] = useState('transactions')
  const [status, setStatus] = useState<RequestStatus>('review')
  const [privacyMode, setPrivacyMode] = useState<PrivacyMode>('balanced')
  const [minimized, setMinimized] = useState(false)
  const [events, setEvents] = useState<AuditEvent[]>(initialEvents)
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [receiptOpen, setReceiptOpen] = useState(false)
  const [judgeOpen, setJudgeOpen] = useState(false)
  const [judgeStep, setJudgeStep] = useState(0)
  const [mobileMenu, setMobileMenu] = useState(false)
  const scenario = scenarios.find(item => item.id === scenarioId)!
  const risk = useMemo(() => analyzeRequest(scenario, selectedIds, privacyMode), [scenario, selectedIds, privacyMode])

  const appendEvent = (event: AuditEvent) => setEvents(current => [...current, event])
  const selectScenario = (id: ScenarioId) => {
    const next = scenarios.find(item => item.id === id)!
    setScenarioId(id); setSelectedIds(next.requestedFields.map(field => field.assetId)); setFocusedAssetId(next.requestedFields[0].assetId); setStatus('review'); setMinimized(false); setSelectedEventId(null); setEvents([
      { id: `request-${id}`, time: 'NOW', title: `${next.requester} requested data`, detail: `A synthetic request for ${next.requestedFields.length} fields.`, type: 'request' },
      { id: `analysis-${id}`, time: 'NOW', title: 'DATAGUARD completed its analysis', detail: `${next.requestedFields.filter(f => f.necessity === 'required').length} necessary · ${next.requestedFields.filter(f => f.necessity === 'optional').length} optional · ${next.requestedFields.filter(f => f.necessity === 'excessive').length} excessive.`, type: 'analysis' },
    ])
  }
  const toggleField = (id: string) => {
    if (status !== 'review') return
    setSelectedIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }
  const minimize = () => {
    const next = minimizedSelection(scenario)
    setSelectedIds(next); setMinimized(true); setFocusedAssetId(next[0]);
    appendEvent({ id: `min-${Date.now()}`, time: '10:34', title: 'You minimized the request', detail: `${scenario.requestedFields.length - next.length} fields removed before sharing.`, type: 'analysis' })
  }
  const changeMode = (mode: PrivacyMode) => {
    setPrivacyMode(mode)
    if (status !== 'review') return
    if (mode === 'strict') { setSelectedIds(minimizedSelection(scenario)); setMinimized(true) }
    if (mode === 'flexible') { setSelectedIds(scenario.requestedFields.filter(field => field.necessity !== 'excessive').map(field => field.assetId)); setMinimized(false) }
  }
  const approve = () => { setStatus('active'); appendEvent({ id: `approve-${Date.now()}`, time: '10:35', title: 'You approved limited access', detail: `${selectedIds.length} minimized fields shared for ${scenario.duration} days.`, type: 'approval' }); appendEvent({ id: `shared-${Date.now()}`, time: '10:35', title: `${scenario.requester} received authorized data`, detail: 'Only the approved minimized representations crossed the boundary.', type: 'share' }); setReceiptOpen(true) }
  const deny = () => { setStatus('denied'); appendEvent({ id: `deny-${Date.now()}`, time: '10:35', title: 'You denied the request', detail: 'No personal data was shared.', type: 'revoke' }) }
  const revoke = () => { setStatus('revoked'); appendEvent({ id: `revoke-${Date.now()}`, time: '11:10', title: 'You revoked access', detail: `${scenario.requester} can no longer access your data.`, type: 'revoke' }); setReceiptOpen(true) }
  const reset = () => { setSelectedIds(scenario.requestedFields.map(field => field.assetId)); setFocusedAssetId(scenario.requestedFields[0].assetId); setStatus('review'); setMinimized(false); setPrivacyMode('balanced'); setEvents(initialEvents); setSelectedEventId(null); setJudgeStep(0); setReceiptOpen(false) }

  const guideSteps = [
    { code: '01', title: 'DATA REQUEST', description: 'See exactly what the AI asks for.', action: () => setFocusedAssetId('location') },
    { code: '02', title: 'PRIVACY ANALYSIS', description: 'Understand what is necessary and what is excessive.', action: () => setFocusedAssetId('transactions') },
    { code: '03', title: 'MINIMIZE DATA', description: 'Remove unnecessary data in one decision.', action: minimize },
    { code: '04', title: 'APPROVE ACCESS', description: 'Only selected minimized data is shared.', action: approve },
    { code: '05', title: 'REVOKE ACCESS', description: 'End the data route whenever you want.', action: revoke },
  ]
  const nextJudge = () => { const current = guideSteps[judgeStep]; current.action(); if (judgeStep < guideSteps.length - 1) setJudgeStep(step => step + 1); else setJudgeOpen(false) }

  if (!entered) return <Landing onEnter={() => setEntered(true)} />
  return <div className="app-shell">
    <header className="topbar"><div className="topbar-left"><button className="mobile-menu-button" onClick={() => setMobileMenu(true)}><Menu size={20} /></button><div className="brand"><span className="brand-mark"><ShieldCheck size={17} /></span>DATAGUARD</div><span className="topbar-divider" /><span className="topbar-page"><LayoutDashboard size={14} /> PRIVACY CONTROL CENTER</span></div><div className="topbar-right"><button className="judge-button" onClick={() => setJudgeOpen(true)}><Play size={13} /> JUDGE MODE</button><button className="reset-button" onClick={reset}><RotateCcw size={14} /> RESET</button><span className="user-avatar">AM</span></div></header>
    <aside className={`sidebar ${mobileMenu ? 'mobile-open' : ''}`}><div className="sidebar-mobile-head"><span>DATAGUARD</span><button onClick={() => setMobileMenu(false)}><X size={18} /></button></div><div className="side-label">SIMULATE A REQUEST</div>{scenarios.map(item => <button className={`scenario-button ${item.id === scenarioId ? 'active' : ''}`} key={item.id} onClick={() => { selectScenario(item.id); setMobileMenu(false) }}><span className="scenario-icon" style={{ color: item.accent }}>{item.requesterInitials}</span><div><strong>{item.name}</strong><small>{item.requester}</small></div>{item.id === scenarioId && <ChevronRight size={15} />}</button>)}<div className="sidebar-spacer" /><div className="side-label">SYSTEM STATUS</div><div className="system-card"><div><i /><span>PRIVACY ENGINE</span></div><strong>ONLINE</strong><small>Offline synthetic demo</small></div></aside>
    <main className="dashboard"><section className="dashboard-intro"><div><p className="eyebrow"><Sparkles size={13} /> PRIVACY DECISION ENGINE</p><h1>Know what AI needs.<br /><em>Decide what it gets.</em></h1></div><div className="intro-status"><span>PERSONAL PRIVACY SCORE</span><strong>{status === 'revoked' ? '94' : minimized ? '86' : '63'} <small>/ 100</small></strong><i>{status === 'revoked' ? 'STRONG' : minimized ? 'STRONG' : 'NEEDS ATTENTION'}</i></div></section>
      <div className="dashboard-grid"><DataUniverse scenario={scenario} assets={dataAssets} selectedIds={selectedIds} selectedAssetId={focusedAssetId} onSelect={setFocusedAssetId} status={status} /><RequestAnalysis scenario={scenario} risk={risk} selectedIds={selectedIds} status={status} minimized={minimized} privacyMode={privacyMode} onMinimize={minimize} onApprove={approve} onDeny={deny} onModeChange={changeMode} /><div className="inspector-wrap"><PrivacyInspector assetId={focusedAssetId} scenario={scenario} selected={selectedIds.includes(focusedAssetId)} onToggle={() => toggleField(focusedAssetId)} /></div><PermissionBuilder scenario={scenario} selectedIds={selectedIds} focusedAssetId={focusedAssetId} onFocus={setFocusedAssetId} onToggle={toggleField} /><DataFlow scenario={scenario} selectedIds={selectedIds} status={status} onRevoke={revoke} onReset={reset} /><ConsentTimeline events={events} status={status} selectedEventId={selectedEventId} onSelectEvent={setSelectedEventId} onOpenReceipt={() => setReceiptOpen(true)} /><PrivacyHealth score={status === 'revoked' ? 94 : minimized ? 86 : 63} selectedCount={selectedIds.length} status={status} /></div>
      <footer className="app-footer">DATAGUARD privacy risk is an explainable simulation using synthetic data — not an official or certified privacy standard.</footer>
    </main>
    <AnimatePresence>{judgeOpen && <motion.aside className="judge-panel" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 32 }}><button className="judge-close" onClick={() => setJudgeOpen(false)}><X size={17} /></button><div className="judge-eyebrow"><Activity size={14} /> 3-MINUTE DEMO</div><h2>Judge mode</h2><p>Follow the guided story. Every step operates the product.</p><div className="judge-steps">{guideSteps.map((step, index) => <button className={`${index === judgeStep ? 'current' : ''} ${index < judgeStep ? 'done' : ''}`} key={step.code} onClick={() => setJudgeStep(index)}><span>{index < judgeStep ? '✓' : step.code}</span><div><strong>{step.title}</strong><small>{step.description}</small></div></button>)}</div><button className="button button-primary judge-next" onClick={nextJudge}>{judgeStep === guideSteps.length - 1 ? 'COMPLETE TOUR' : `SHOW STEP ${guideSteps[judgeStep + 1]?.code ?? '05'}`} <ChevronRight size={16} /></button></motion.aside>}</AnimatePresence>
    <PrivacyReceipt open={receiptOpen} onClose={() => setReceiptOpen(false)} scenario={scenario} selectedIds={selectedIds} status={status} />
    {mobileMenu && <button className="menu-scrim" onClick={() => setMobileMenu(false)} aria-label="Close menu" />}
  </div>
}

export default App
