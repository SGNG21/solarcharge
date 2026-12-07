import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Hot, Mode } from './EnergyScene'
import { Arrow } from './ui'

const TIPS: Record<string, { t: string; d: string; to: string }> = {
  pv: { t: 'Centrale en toiture', d: "Les toitures industrielles produisent l'électricité consommée sur site en journée.", to: '/solutions/photovoltaique-entreprises' },
  ombriere: { t: 'Ombrière photovoltaïque', d: 'Le parking produit, protège les véhicules et répond à la loi APER.', to: '/solutions/ombrieres-photovoltaiques' },
  irve: { t: 'Bornes de recharge', d: 'Les véhicules se rechargent en priorité avec la production solaire.', to: '/solutions/bornes-recharge-irve' },
  stockage: { t: 'Stockage', d: 'La batterie stocke le surplus de journée et le restitue le soir.', to: '/solutions/autoconsommation-stockage' },
  reseau: { t: 'Réseau public', d: 'Le surplus est injecté, le réseau prend le relais la nuit.', to: '/solutions/autoconsommation-stockage' },
}

function webglOk() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false } }

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const api = useRef<{ setMode: (m: Mode) => void; dispose: () => void } | null>(null)
  const [hots, setHots] = useState<Hot[]>([])
  const [mode, setMode] = useState<Mode>('day')
  const [tip, setTip] = useState<string | null>('irve')
  const [gl, setGl] = useState(true)
  const [vw, setVw] = useState(() => window.innerWidth)
  const vh = canvas.current?.parentElement?.clientHeight ?? 800
  useEffect(() => { const r = () => setVw(window.innerWidth); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r) }, [])

  useEffect(() => {
    if (!webglOk()) { setGl(false); return }
    let alive = true
    const start = () => import('./EnergyScene').then(m => { if (alive && canvas.current) api.current = m.createScene(canvas.current, setHots) })
    const idle = (window as any).requestIdleCallback ? (window as any).requestIdleCallback(start, { timeout: 600 }) : setTimeout(start, 120)
    return () => { alive = false; (window as any).cancelIdleCallback?.(idle); api.current?.dispose() }
  }, [])
  useEffect(() => { api.current?.setMode(mode) }, [mode])

  return <section className="hero" aria-label="SolarCharge, présentation">
    {gl ? <canvas ref={canvas} aria-hidden="true" /> : <img src="https://images.unsplash.com/photo-1786913507836-ee983eac9351?auto=format&fit=crop&w=1800&q=70" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .55 }} />}
    <div className="hero-shade" />
    {hots.filter(h => h.visible && (vw < 720 ? h.y > vh * 0.68 : h.x > vw * 0.5)).map(h => <div key={h.id} className="hotspot" style={{ left: h.x, top: h.y }}>
      <button aria-label={TIPS[h.id].t} aria-expanded={tip === h.id} onClick={() => setTip(tip === h.id ? null : h.id)}>+</button>
      {tip === h.id && <div className="tip" role="note"><strong>{TIPS[h.id].t}</strong>{TIPS[h.id].d} <Link to={TIPS[h.id].to} style={{ color: '#7FD6FF', fontWeight: 600 }}>En savoir plus</Link></div>}
    </div>)}
    <div className="wrap" style={{ width: '100%' }}><div className="hero-in">
      <span className="eyebrow">Photovoltaïque · IRVE · Maintenance</span>
      <h1 style={{ marginTop: 18, fontSize: "clamp(2.3rem,4.6vw,3.9rem)" }}>Faites de votre énergie un <span className="grad">avantage stratégique.</span></h1>
      <p className="lead">SolarCharge conçoit, installe et maintient les centrales photovoltaïques, ombrières et bornes de recharge des entreprises, industriels et collectivités. Depuis Sens, pour l'Yonne, les départements voisins et l'Île-de-France.</p>
      <div className="cta-row"><Link className="btn btn-p" to="/etude">Étudier mon projet <Arrow /></Link><Link className="btn btn-g" to="/solutions/photovoltaique-entreprises">Découvrir nos solutions</Link></div>
      <div className="hero-chips"><span className="chip">Bureau d'études intégré</span><span className="chip">Installations de 0 à 500 kWc</span><span className="chip">AC · DC · poids lourds</span><span className="chip">Maintenance préventive et corrective</span></div>
    </div></div>
    {gl && <div className="scene-ui" role="group" aria-label="Simulation jour et nuit">
      <button aria-pressed={mode === 'day'} onClick={() => setMode('day')}>☀ Jour : production solaire</button>
      <button aria-pressed={mode === 'night'} onClick={() => setMode('night')}>☾ Nuit : stockage et réseau</button>
    </div>}
  </section>
}
