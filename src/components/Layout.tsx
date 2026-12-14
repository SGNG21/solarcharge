import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { company, depts, sectors, solutions } from '../data'
import { Arrow, Icon } from './ui'

type MenuKey = 'solutions' | 'secteurs' | 'zones' | null
const Chev = () => <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg>

function Mega({ k, close }: { k: MenuKey; close: () => void }) {
  if (k === 'solutions') return <div className="mega" role="region" aria-label="Nos solutions"><div className="wrap mega-in">
    <div className="mega-intro"><span className="eyebrow">Nos solutions</span><h3 style={{ fontSize: 24, marginTop: 10 }}>Produire, recharger, maintenir.</h3><p>Une seule équipe pour l'étude, l'installation et la maintenance de vos infrastructures énergétiques.</p><Link className="more" to="/etude" onClick={close}>Étudier mon projet <Arrow /></Link></div>
    <div className="mega-grid">{solutions.map(s => <Link key={s.slug} className="mega-item" to={`/solutions/${s.slug}`} onClick={close}><span className="ic"><Icon name={s.icon} /></span><span><strong>{s.title}</strong><span>{s.short}</span></span></Link>)}
      <Link className="mega-item" to="/particuliers" onClick={close}><span className="ic"><Icon name="home" /></span><span><strong>Particuliers</strong><span>Borne à domicile et solaire résidentiel</span></span></Link></div>
  </div></div>
  if (k === 'secteurs') return <div className="mega" role="region" aria-label="Vos secteurs"><div className="wrap mega-in">
    <div className="mega-intro"><span className="eyebrow">Vos secteurs</span><h3 style={{ fontSize: 24, marginTop: 10 }}>Des solutions pensées pour votre métier.</h3><p>Contraintes d'exploitation, profils de consommation, obligations réglementaires : chaque secteur a ses priorités.</p></div>
    <div className="mega-grid">{sectors.map(s => <Link key={s.slug} className="mega-item" to={`/secteurs/${s.slug}`} onClick={close}><span className="ic"><Icon name={s.icon} /></span><span><strong>{s.title}</strong><span>{s.needs[0]}</span></span></Link>)}</div>
  </div></div>
  if (k === 'zones') return <div className="mega" role="region" aria-label="Zones d'intervention"><div className="wrap mega-in">
    <div className="mega-intro"><span className="eyebrow">Zones d'intervention</span><h3 style={{ fontSize: 24, marginTop: 10 }}>Depuis Sens, au cœur du triangle Paris–Troyes–Auxerre.</h3><p>Yonne, départements voisins et Île-de-France.</p><Link className="more" to="/zones-intervention" onClick={close}>Voir la carte <Arrow /></Link></div>
    <div className="mega-grid">{depts.filter(d => d.status !== 'option').slice(0, 10).map(d => <Link key={d.code} className="mega-item" to={`/zones-intervention/${d.slug}`} onClick={close}><span className="ic" style={{ font: '700 14px var(--h)' }}>{d.code}</span><span><strong>{d.name}</strong><span>{d.region}</span></span></Link>)}</div>
  </div></div>
  return null
}

export default function Layout() {
  const [open, setOpen] = useState<MenuKey>(null)
  const [mob, setMob] = useState(false)
  const hdr = useRef<HTMLElement>(null)
  const loc = useLocation()
  useEffect(() => { setOpen(null); setMob(false); window.scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => {
    const set = () => { const r = hdr.current?.getBoundingClientRect(); if (r) document.documentElement.style.setProperty('--mega-top', r.bottom + 'px') }
    set(); window.addEventListener('scroll', set, { passive: true }); window.addEventListener('resize', set)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('scroll', set); window.removeEventListener('resize', set); window.removeEventListener('keydown', esc) }
  }, [])
  const btn = (k: Exclude<MenuKey, null>, label: string) => <div onMouseEnter={() => setOpen(k)} onMouseLeave={() => setOpen(null)}>
    <button className="nav-btn" aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)}>{label}<Chev /></button>
    {open === k && <Mega k={k} close={() => setOpen(null)} />}
  </div>
  return <>
    <a href="#main" className="sr">Aller au contenu</a>
    <div className="ribbon">Maquette de présentation réalisée par <b>Polivia</b> · contenus et visuels à valider avant mise en ligne</div>
    <header className="hdr" ref={hdr}><div className="wrap hdr-in">
      <Link to="/" className="brand" aria-label="SolarCharge, accueil"><img src="/logo-solarcharge.png" alt="" width="42" height="42" /><span>SOLAR<em>CHARGE</em></span></Link>
      <nav className="nav" aria-label="Navigation principale">
        {btn('solutions', 'Solutions')}{btn('secteurs', 'Secteurs')}{btn('zones', "Zones d'intervention")}
        <div><NavLink className="nav-btn" to="/ressources/loi-aper-solarisation-parkings">Ressources</NavLink></div>
        <div><NavLink className="nav-btn" to="/a-propos">À propos</NavLink></div>
      </nav>
      <Link className="btn btn-p" to="/etude">Étudier mon projet</Link>
      <button className="burger" aria-label="Ouvrir le menu" onClick={() => setMob(true)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg></button>
    </div></header>
    {mob && <div className="mnav" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="top"><Link to="/" className="brand"><img src="/logo-solarcharge.png" alt="" width="38" height="38" /><span>SOLAR<em>CHARGE</em></span></Link><button className="burger" style={{ display: 'grid' }} aria-label="Fermer le menu" onClick={() => setMob(false)}>✕</button></div>
      <details open><summary>Solutions <span>+</span></summary>{solutions.map(s => <Link key={s.slug} to={`/solutions/${s.slug}`}>{s.title}</Link>)}<Link to="/particuliers">Particuliers</Link></details>
      <details><summary>Secteurs <span>+</span></summary>{sectors.map(s => <Link key={s.slug} to={`/secteurs/${s.slug}`}>{s.title}</Link>)}</details>
      <details><summary>Zones d'intervention <span>+</span></summary><Link to="/zones-intervention">Carte des zones</Link>{depts.filter(d => d.page).map(d => <Link key={d.code} to={`/zones-intervention/${d.slug}`}>{d.name} ({d.code})</Link>)}</details>
      <details><summary>Entreprise <span>+</span></summary><Link to="/a-propos">À propos</Link><Link to="/ressources/loi-aper-solarisation-parkings">Guide loi APER</Link><Link to="/plan-du-site">Plan du site</Link></details>
      <div className="cta-row"><Link className="btn btn-p" to="/etude" style={{ flex: 1 }}>Étudier mon projet</Link><a className="btn btn-g" href={company.phoneHref} style={{ flex: 1 }}>Appeler</a></div>
    </div>}
    <main id="main"><Outlet /></main>
    <footer className="ftr"><div className="wrap">
      <div className="ftr-grid">
        <div><Link to="/" className="brand" style={{ color: '#fff' }}><img src="/logo-solarcharge.png" alt="" width="42" height="42" /><span>SOLAR<em>CHARGE</em></span></Link>
          <p style={{ marginTop: 16, maxWidth: 300 }}>Photovoltaïque, ombrières, bornes de recharge et maintenance pour les professionnels de l'Yonne, des départements voisins et d'Île-de-France.</p>
          <p style={{ margin: 0 }}>{company.address}<br /><a href={company.phoneHref} style={{ display: 'inline' }}>{company.phone}</a></p></div>
        <div><h4>Solutions</h4>{solutions.map(s => <Link key={s.slug} to={`/solutions/${s.slug}`}>{s.title}</Link>)}</div>
        <div><h4>Secteurs</h4>{sectors.map(s => <Link key={s.slug} to={`/secteurs/${s.slug}`}>{s.title}</Link>)}</div>
        <div><h4>Territoires</h4>{depts.filter(d => d.page).map(d => <Link key={d.code} to={`/zones-intervention/${d.slug}`}>{d.name}</Link>)}<Link to="/zones-intervention/yonne-89/sens">Sens</Link><Link to="/zones-intervention/yonne-89/auxerre">Auxerre</Link></div>
        <div><h4>Entreprise</h4><Link to="/a-propos">À propos</Link><Link to="/etude">Demande d'étude</Link><Link to="/ressources/loi-aper-solarisation-parkings">Guide loi APER</Link><Link to="/particuliers">Particuliers</Link><Link to="/plan-du-site">Plan du site</Link></div>
      </div>
      <div className="ftr-bottom"><span>© 2026 SolarCharge · SIRET {company.siret}</span><span>Mentions légales · Confidentialité · Site réalisé par Polivia · Maquette non indexée</span></div>
    </div></footer>
  </>
}
