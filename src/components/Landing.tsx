import { motion } from 'framer-motion'
import { ArrowRight, Eye, LockKeyhole, ScanSearch, ShieldCheck, Sparkles } from 'lucide-react'

interface LandingProps { onEnter: () => void }

export function Landing({ onEnter }: LandingProps) {
  return <main className="landing">
    <nav className="landing-nav"><div className="brand"><span className="brand-mark"><ShieldCheck size={17} /></span>DATAGUARD</div><span className="nav-chip"><span className="pulse-dot" /> SYNTHETIC DEMO</span></nav>
    <section className="hero-grid">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><Sparkles size={14} /> PRIVACY INTELLIGENCE LAYER</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>AI should work for you.<br /><em>Not own your data.</em></motion.h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }}>DATAGUARD lets you see what AI systems ask for, minimize what they receive, and revoke access whenever you choose.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }}>
          <button className="button button-primary" onClick={onEnter}>TAKE CONTROL OF MY DATA <ArrowRight size={16} /></button>
          <button className="button button-ghost" onClick={onEnter}><ScanSearch size={16} /> SIMULATE A REQUEST</button>
        </motion.div>
        <div className="hero-principles"><span><LockKeyhole size={14} /> CONTROL</span><span><ScanSearch size={14} /> MINIMIZE</span><span><Eye size={14} /> CONSENT</span><span><ShieldCheck size={14} /> REVOKE</span></div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .1, duration: .7 }}>
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="visual-topline"><span>LIVE PRIVACY SIMULATION</span><span className="status-safe">PROTECTED</span></div>
        <div className="guard-path">
          <div className="path-node user-node"><span>YOU</span><strong>MY DATA</strong><small>11 fields</small></div>
          <div className="path-line"><i /><i /><i /></div>
          <div className="path-node guard-node"><ShieldCheck size={27} /><strong>DATAGUARD</strong><small>privacy boundary</small></div>
          <div className="path-line reduced"><i /><i /><i /></div>
          <div className="path-node ai-node"><span>AI</span><strong>FINANCE AI</strong><small>3 fields shared</small></div>
        </div>
        <div className="comparison-card"><div><small>BEFORE</small><strong>11 fields exposed</strong><span className="risk-red">Risk 78</span></div><div className="compare-arrow">→</div><div><small>WITH DATAGUARD</small><strong>3 fields shared</strong><span className="risk-green">Risk 26</span></div></div>
        <div className="exposure-badge"><span>64%</span>LESS DATA<br />EXPOSED</div>
      </motion.div>
    </section>
    <footer className="landing-footer">DATAGUARD IS A SIMULATED PRIVACY DECISION ENGINE — NOT A CERTIFIED PRIVACY STANDARD.</footer>
  </main>
}
