import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cities, depts, distKm, SENS } from '../data'
import { Arrow } from './ui'

/* ---------- Flux énergétiques (schéma animé) ---------- */
type Scn = 'jour' | 'soir' | 'nuit'
const FLOWS: { id: string; d: string; color: string; on: Scn[]; label: string; text: string }[] = [
  { id: 'prod', d: 'M140 120 C 220 120, 260 200, 330 210', color: '#F8C80A', on: ['jour'], label: 'Production', text: 'Les modules convertissent le rayonnement en électricité.' },
  { id: 'auto', d: 'M400 230 C 470 230, 520 150, 600 150', color: '#12B05E', on: ['jour', 'soir'], label: 'Autoconsommation', text: "Le bâtiment consomme d'abord sa propre production." },
  { id: 'irve', d: 'M400 250 C 470 260, 520 330, 600 330', color: '#59D6FF', on: ['jour', 'soir', 'nuit'], label: 'Recharge', text: 'Les bornes absorbent le surplus et pilotent la puissance.' },
  { id: 'stock', d: 'M365 270 C 365 320, 365 340, 365 360', color: '#12B05E', on: ['jour', 'soir', 'nuit'], label: 'Stockage', text: 'La batterie lisse la production vers le soir.' },
  { id: 'grid', d: 'M330 250 C 250 300, 200 330, 140 340', color: '#0AA8EA', on: ['jour', 'nuit'], label: 'Réseau', text: 'Surplus injecté le jour, appoint du réseau la nuit.' },
]
const ACTIVE: Record<Scn, Record<string, boolean>> = {
  jour: { prod: true, auto: true, irve: true, stock: true, grid: true },
  soir: { prod: false, auto: true, irve: true, stock: true, grid: false },
  nuit: { prod: false, auto: false, irve: true, stock: true, grid: true },
}
export function EnergyFlow() {
  const [s, setS] = useState<Scn>('jour')
  const node = (x: number, y: number, label: string, sub: string, color: string) => <g>
    <rect x={x - 62} y={y - 34} width="124" height="68" rx="16" fill="#122339" stroke={color} strokeOpacity=".55" />
    <text x={x} y={y - 4} textAnchor="middle" fill="#fff" style={{ font: '600 14px Sora, sans-serif' }}>{label}</text>
    <text x={x} y={y + 16} textAnchor="middle" fill="#9AA8BC" style={{ font: '12px Inter, sans-serif' }}>{sub}</text>
  </g>
  return <div className="flow-wrap">
    <div className="flow-tabs" role="group" aria-label="Moment de la journée">
      {(['jour', 'soir', 'nuit'] as Scn[]).map(k => <button key={k} aria-pressed={s === k} onClick={() => setS(k)}>{k === 'jour' ? '☀ Journée' : k === 'soir' ? '◐ Fin de journée' : '☾ Nuit'}</button>)}
    </div>
    <svg className="flow-svg" viewBox="0 0 740 400" role="img" aria-label="Schéma des flux d'énergie entre panneaux, bâtiment, bornes, batterie et réseau">
      <defs><radialGradient id="sunG"><stop offset="0" stopColor="#F8C80A" stopOpacity=".9" /><stop offset="1" stopColor="#F8C80A" stopOpacity="0" /></radialGradient></defs>
      <circle cx="90" cy="90" r={s === 'jour' ? 70 : 30} fill="url(#sunG)" style={{ transition: 'r .6s' }} />
      <circle cx="90" cy="90" r="22" fill={s === 'nuit' ? '#C9D4E3' : '#F8C80A'} />
      {FLOWS.map(f => <g key={f.id}><path className="fbase" d={f.d} /><path className="fpath" d={f.d} stroke={f.color} style={{ opacity: ACTIVE[s][f.id] ? 1 : 0.06 }} /></g>)}
      {node(365, 230, 'Onduleur', 'Pilotage', '#12B05E')}
      {node(660, 150, 'Bâtiment', 'Process, bureaux', '#12B05E')}
      {node(660, 330, 'Bornes IRVE', 'Flotte, salariés', '#59D6FF')}
      {node(365, 370, 'Batterie', 'Option', '#12B05E')}
      {node(90, 340, 'Réseau', 'Injection / appoint', '#0AA8EA')}
      {node(90, 180, 'Panneaux', 'Toiture, ombrière', '#F8C80A')}
    </svg>
    <div className="flow-legend">{FLOWS.filter(f => f.id !== 'prod').map(f => <div key={f.id} style={{ opacity: ACTIVE[s][f.id] ? 1 : .45 }}><b style={{ color: f.color }}>{f.label}</b>{f.text}</div>)}</div>
  </div>
}

/* ---------- Carte des zones d'intervention ---------- */
const COLORS: Record<string, string> = { '89': '#F8C80A', '10': '#12B05E', '21': '#12B05E', '45': '#12B05E', '77': '#0AA8EA', '58': '#7FD6FF', '75': '#7FD6FF', '78': '#7FD6FF', '91': '#7FD6FF', '92': '#7FD6FF', '93': '#7FD6FF', '94': '#7FD6FF', '95': '#7FD6FF', '51': '#9AA8BC' }
export function ZoneMap() {
  const [sel, setSel] = useState<string>('89')
  const [hover, setHover] = useState<string | null>(null)
  const W = 760, H = 620
  const proj = useMemo(() => {
    const lat0 = 47.9, k = Math.cos(lat0 * Math.PI / 180)
    const minLon = 1.6, maxLon = 5.4, minLat = 46.8, maxLat = 49.35
    const sx = (W - 60) / ((maxLon - minLon) * k), sy = (H - 60) / (maxLat - minLat), s = Math.min(sx, sy)
    return (lat: number, lon: number) => ({ x: 30 + (lon - minLon) * k * s, y: H - 30 - (lat - minLat) * s, s: s })
  }, [])
  const sens = proj(SENS.lat, SENS.lon)
  const centroids = useMemo(() => depts.map(d => { const cs = cities.filter(c => c.dept === d.code); const ps = cs.map(c => proj(c.lat, c.lon)); return { code: d.code, x: ps.reduce((a, p) => a + p.x, 0) / ps.length, y: ps.reduce((a, p) => a + p.y, 0) / ps.length + 40 } }).filter(d => d.code !== '75' && d.code !== '92' && d.code !== '93' && d.code !== '94'), [proj])
  const zoom = useMemo(() => {
    const ps = [...cities.filter(c => c.dept === sel).map(c => proj(c.lat, c.lon)), sens]
    const x0 = Math.min(...ps.map(p => p.x)), x1 = Math.max(...ps.map(p => p.x)), y0 = Math.min(...ps.map(p => p.y)), y1 = Math.max(...ps.map(p => p.y))
    const k = Math.max(1, Math.min(2.6, W / (x1 - x0 + 220), H / (y1 - y0 + 180)))
    return { k, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }
  }, [sel, proj, sens])
  const labelSide = useMemo(() => {
    const k = zoom.k, rects: number[][] = [], side = new Map<string, 'l' | 'r' | 'h'>()
    const sp = proj(SENS.lat, SENS.lon); rects.push([sp.x * k + 10, sp.y * k - 26, sp.x * k + 110, sp.y * k - 6])
    const sel_ = cities.filter(c => c.dept === sel && c.slug !== 'sens').sort((a, b) => (b.page ? 2 : b.hub ? 1 : 0) - (a.page ? 2 : a.hub ? 1 : 0))
    const pts = sel_.map(c => { const p = proj(c.lat, c.lon); return [p.x * k, p.y * k] })
    const hit = (r: number[]) => rects.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]) || pts.some(([x, y]) => x > r[0] - 6 && x < r[2] + 6 && y > r[1] - 4 && y < r[3] + 4)
    sel_.forEach(c => { const p = proj(c.lat, c.lon), x = p.x * k, y = p.y * k, w = c.name.length * 6.3
      const R = [x + 9, y - 8, x + 11 + w, y + 8], L = [x - 11 - w, y - 8, x - 9, y + 8]
      if (!hit(R)) { rects.push(R); side.set(c.slug, 'r') } else if (!hit(L)) { rects.push(L); side.set(c.slug, 'l') } else side.set(c.slug, 'h') })
    return side
  }, [sel, proj, zoom])
  const kmPx = proj(48, 3).s / 111
  const d = depts.find(x => x.code === sel)!
  const list = cities.filter(c => c.dept === sel)
  return <div className="map-shell">
    <div className="map-box" style={{ minHeight: 420 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Carte des zones d'intervention autour de Sens"><g style={{ transform: `translate(${W / 2}px, ${H / 2}px) scale(${zoom.k}) translate(${-zoom.cx}px, ${-zoom.cy}px)`, transition: 'transform .9s cubic-bezier(.2,.7,.2,1)' }}>
        {[50, 100, 150, 200].map(r => <g key={r}><circle className="ring" vectorEffect="non-scaling-stroke" cx={sens.x} cy={sens.y} r={r * kmPx} /><text className="ring-t" x={sens.x + r * kmPx * 0.71 + 4} y={sens.y - r * kmPx * 0.71} style={{ fontSize: 10 / zoom.k }}>{r} km</text></g>)}
        {cities.map(c => { const p = proj(c.lat, c.lon); const on = c.dept === sel; return <line key={'l' + c.slug} x1={sens.x} y1={sens.y} x2={p.x} y2={p.y} stroke={COLORS[c.dept]} strokeOpacity={on ? .45 : .06} vectorEffect="non-scaling-stroke" strokeWidth={on ? 1.4 : 1} strokeDasharray={on ? '0' : '2 6'} style={{ transition: 'stroke-opacity .4s' }} /> })}
        {centroids.map(d => <text key={d.code} x={d.x} y={d.y} textAnchor="middle" style={{ font: `700 ${34 / zoom.k}px Sora, sans-serif`, fill: d.code === sel ? '#ffffff' : '#9AB6D6', opacity: d.code === sel ? .22 : .08, transition: 'opacity .4s', pointerEvents: 'none' }}>{d.code}</text>)}
        {cities.map(c => { const p = proj(c.lat, c.lon); const on = c.dept === sel; const hv = hover === c.slug; const sd = labelSide.get(c.slug); const left = sd === 'l'; const show = c.slug !== 'sens' && (hv || (on ? sd !== 'h' : !!c.hub)); return <g key={c.slug} onMouseEnter={() => setHover(c.slug)} onMouseLeave={() => setHover(null)} onClick={() => setSel(c.dept)}>
          <circle className="node" cx={p.x} cy={p.y} r={(on ? 7 : 4.5) / zoom.k} fill={COLORS[c.dept]} fillOpacity={on ? 1 : .55} stroke="#0B1220" strokeWidth={2 / zoom.k} />
          {show && <text className="city-label" x={left ? p.x - 10 / zoom.k : p.x + 10 / zoom.k} y={p.y + 4 / zoom.k} textAnchor={left ? 'end' : 'start'} style={{ opacity: on || hv ? 1 : .5, fontSize: 11 / zoom.k }}>{c.name}{hv ? ` · ${distKm(SENS, c)} km` : ''}</text>}
        </g> })}
        <circle cx={sens.x} cy={sens.y} r="26" fill="#F8C80A" fillOpacity=".12"><animate attributeName="r" values="14;34;14" dur="3s" repeatCount="indefinite" /></circle>
        <circle cx={sens.x} cy={sens.y} r={9 / zoom.k} fill="#F8C80A" stroke="#fff" strokeWidth={2.5 / zoom.k} />
        <text x={sens.x + 14 / zoom.k} y={sens.y - 12 / zoom.k} fill="#fff" style={{ font: `700 ${14 / zoom.k}px Sora, sans-serif` }}>Sens · siège</text>
      </g></svg>
    </div>
    <div className="map-side">
      <span className="eyebrow">Choisissez un département</span>
      <div className="dchips">{depts.map(x => <button key={x.code} className={`dchip ${x.status !== 'declare' ? 'cible' : ''}`} aria-pressed={sel === x.code} onClick={() => setSel(x.code)}>{x.code}</button>)}</div>
      <h3 style={{ color: '#fff', fontSize: 26, marginBottom: 4 }}>{d.name} <span style={{ color: '#9AA8BC', fontWeight: 500 }}>({d.code})</span></h3>
      <p style={{ fontSize: 14.5, margin: '0 0 10px' }}>{d.region} · {d.status === 'declare' ? 'zone d\'intervention déclarée' : d.status === 'cible' ? 'zone cible' : 'extension envisagée'}{d.status !== 'declare' && <span className="val">à confirmer</span>}</p>
      <ul className="list" style={{ marginBottom: 16 }}>{list.map(c => <li key={c.slug} style={{ padding: '10px 0' }}><span style={{ display: 'flex', justifyContent: 'space-between', width: '100%', color: '#D6E0EC' }}><span>{c.page ? <Link to={`/zones-intervention/${d.slug}/${c.slug}`} style={{ color: '#fff', fontWeight: 600 }}>{c.name}</Link> : c.name}{c.hub && <small style={{ display: 'block', color: '#9AA8BC' }}>{c.hub}</small>}</span><span style={{ color: '#9AA8BC', fontSize: 14 }}>{distKm(SENS, c)} km</span></span></li>)}</ul>
      <Link className="btn btn-g" to={`/zones-intervention/${d.slug}`}>Page {d.name} <Arrow /></Link>
      <div className="legend"><span><i style={{ background: '#F8C80A' }} />Siège</span><span><i style={{ background: '#12B05E' }} />Déclaré</span><span><i style={{ background: '#7FD6FF' }} />Cible à confirmer</span></div>
    </div>
  </div>
}

/* ---------- Pré-diagnostic photovoltaïque ---------- */
export function PvSim() {
  const [surface, setSurface] = useState(2000)
  const [conso, setConso] = useState(400)
  // Hypothèses affichées : ~0,17 kWc/m² de toiture exploitable, ~1 150 kWh/kWc/an dans l'Yonne (ordre de grandeur PVGIS, à recalculer par site)
  const kwc = Math.min(500, Math.round(surface * 0.17))
  const prod = Math.round(kwc * 1150 / 1000)
  const cover = Math.min(100, Math.round(prod / Math.max(conso, 1) * 100))
  return <div className="sim">
    <div>
      <h3>Pré-diagnostic de toiture</h3>
      <p className="note" style={{ fontSize: 14.5 }}>Un ordre de grandeur pour préparer l'échange. Seule l'étude sur site permet de dimensionner votre installation.</p>
      <div className="field" style={{ marginTop: 20 }}><label htmlFor="s1">Surface de toiture exploitable : <b>{surface.toLocaleString('fr-FR')} m²</b></label><input id="s1" type="range" min={200} max={6000} step={100} value={surface} onChange={e => setSurface(+e.target.value)} /></div>
      <div className="field" style={{ marginTop: 14 }}><label htmlFor="s2">Consommation annuelle du site : <b>{conso.toLocaleString('fr-FR')} MWh</b></label><input id="s2" type="range" min={50} max={3000} step={50} value={conso} onChange={e => setConso(+e.target.value)} /></div>
      <p className="note" style={{ marginTop: 14 }}>Hypothèses : environ 0,17 kWc par m² de toiture exploitable, plafond de 500 kWc, productible d'environ 1 150 kWh/kWc/an dans l'Yonne (ordre de grandeur issu de PVGIS, variable selon orientation, inclinaison et ombrages). Aucune rentabilité n'est garantie.</p>
    </div>
    <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
      <div className="kpi-row"><div className="kpi"><div className="n">{kwc} kWc</div><div className="l">Puissance indicative</div></div><div className="kpi"><div className="n">{prod.toLocaleString('fr-FR')} MWh</div><div className="l">Production annuelle estimée</div></div></div>
      <div className="kpi" style={{ background: 'linear-gradient(135deg,#0B8A47,#0784BB)' }}><div className="n">≈ {cover} %</div><div className="l" style={{ color: '#E3F7EC' }}>de la consommation annuelle couverte en volume (hors analyse de simultanéité)</div></div>
      <Link className="btn btn-p" to="/etude">Demander l'étude de mon site <Arrow /></Link>
    </div>
  </div>
}
