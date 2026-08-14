import { AnimatePresence, motion } from 'framer-motion'
import { Building2, CircleDollarSign, Cpu, HeartPulse, MapPin, ShieldCheck, UserRound } from 'lucide-react'
import { getAsset } from '../mockData'
import type { DataAsset, Scenario } from '../types'

interface DataUniverseProps {
  scenario: Scenario
  assets: DataAsset[]
  selectedIds: string[]
  selectedAssetId: string
  onSelect: (id: string) => void
  status: 'review' | 'active' | 'denied' | 'revoked'
}

const categoryConfig = {
  financial: { title: 'FINANCIAL', Icon: CircleDollarSign, position: 'left' },
  personal: { title: 'PERSONAL', Icon: UserRound, position: 'top' },
  digital: { title: 'DIGITAL', Icon: Cpu, position: 'right' },
  health: { title: 'HEALTH', Icon: HeartPulse, position: 'bottom-left' },
  education: { title: 'EDUCATION', Icon: Building2, position: 'bottom-right' },
} as const

export function DataUniverse({ scenario, assets, selectedIds, selectedAssetId, onSelect, status }: DataUniverseProps) {
  const requestAssetIds = scenario.requestedFields.map(field => field.assetId)
  const primaryCategories = [...new Set(scenario.requestedFields.map(field => getAsset(field.assetId).category))] as (keyof typeof categoryConfig)[]
  return <section className="universe panel">
    <div className="panel-heading"><div><p className="section-kicker"><span className="dot" /> YOUR DATA UNIVERSE</p><h2>Your personal data, <em>made visible.</em></h2></div><div className="universe-legend"><span><i className="legend-dot selected" /> Selected</span><span><i className="legend-dot" /> Available</span></div></div>
    <div className="universe-stage">
      <div className="universe-grid" /><div className="universe-halo halo-a" /><div className="universe-halo halo-b" />
      <div className="universe-core"><div className="core-shield"><ShieldCheck size={24} /></div><span>MY IDENTITY</span><strong>DATA VAULT</strong><small>{assets.length} protected assets</small></div>
      <svg className="universe-lines" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="50" y1="50" x2="22" y2="56" /><line x1="50" y1="50" x2="48" y2="18" /><line x1="50" y1="50" x2="78" y2="52" /><line x1="50" y1="50" x2="30" y2="83" /><line x1="50" y1="50" x2="72" y2="82" /></svg>
      {primaryCategories.map(category => {
        const config = categoryConfig[category]
        const categoryAssets = assets.filter(asset => asset.category === category && requestAssetIds.includes(asset.id))
        return <div className={`data-cluster ${config.position}`} key={category}><div className="cluster-title"><config.Icon size={13} /> {config.title}</div>{categoryAssets.map((asset, index) => <motion.button key={asset.id} className={`asset-orbit asset-${asset.sensitivity} ${selectedIds.includes(asset.id) ? 'is-selected' : ''} ${selectedAssetId === asset.id ? 'is-focused' : ''}`} onClick={() => onSelect(asset.id)} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * .04 }}><span className="asset-glyph">{asset.icon}</span><span>{asset.label}</span>{selectedIds.includes(asset.id) && <i />}</motion.button>)}</div>
      })}
      <AnimatePresence>{status === 'active' && <motion.div className="active-flow-chip" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><MapPin size={13} /> LIVE FLOW TO {scenario.requester.toUpperCase()}</motion.div>}</AnimatePresence>
    </div>
  </section>
}
