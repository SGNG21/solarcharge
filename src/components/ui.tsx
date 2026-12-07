import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { IconName } from '../data'
import { company } from '../data'

const P: Record<IconName, string> = {
  sun: 'M12 4V2M12 22v-2M4.9 4.9 3.5 3.5M20.5 20.5l-1.4-1.4M4 12H2M22 12h-2M4.9 19.1l-1.4 1.4M20.5 3.5l-1.4 1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
  shield: 'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5zM9 12l2 2 4-4',
  battery: 'M3 7h15a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3zM22 10v4M11 9l-2 3h4l-2 3',
  roof: 'M3 11 12 4l9 7M5 10v10h14V10M9 14h6M9 17h6',
  factory: 'M2 20V9l6 4V9l6 4V5h4l2 15zM6 17h2M11 17h2M16 17h2',
  tractor: 'M3 15V9h6l2 4h5l2-3h2v5M7 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  building: 'M4 21V3h11v18M15 9h5v12M8 7h3M8 11h3M8 15h3M18 13h0M18 17h0M2 21h20',
  cart: 'M3 4h2l2.5 11h11L21 7H6.5M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  truck: 'M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  city: 'M3 21V10l5-3v14M8 21V4l8 4v13M16 21v-9l5 2v7M2 21h20',
  home: 'M3 11 12 4l9 7v9H3zM9 20v-6h6v6',
  chart: 'M3 3v18h18M7 15l4-4 3 3 6-7',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
  map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
}
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name]} /></svg>
}
export const Arrow = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>

export function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }: { children: ReactNode; className?: string; as?: any; delay?: 0 | 1 | 2 | 3 }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`rv ${delay ? 'd' + delay : ''} ${className}`}>{children}</Tag>
}

export function useSeo(title: string, description: string, jsonLd?: object) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name=description]')?.setAttribute('content', description)
    let s = document.getElementById('ld') as HTMLScriptElement | null
    if (jsonLd) {
      if (!s) { s = document.createElement('script'); s.id = 'ld'; s.type = 'application/ld+json'; document.head.appendChild(s) }
      s.textContent = JSON.stringify(jsonLd)
    } else s?.remove()
  }, [title, description, jsonLd])
}

export function Crumbs({ items }: { items: { to?: string; label: string }[] }) {
  return <nav className="crumbs" aria-label="Fil d'Ariane">
    <Link to="/">Accueil</Link>
    {items.map((it, i) => <span key={i} style={{ display: 'contents' }}><span aria-hidden="true">/</span>{it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}</span>)}
  </nav>
}

export function Img({ src, alt, eager, className, credit = true }: { src: string; alt: string; eager?: boolean; className?: string; credit?: boolean }) {
  return <><img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />{credit && <span className="credit">Illustration · à remplacer par vos chantiers</span>}</>
}

export function CtaBand({ title = 'Un projet sur votre site ? Parlons-en sur place.', text = "Visite technique, étude de faisabilité et chiffrage : nous préparons un dossier de décision clair pour votre direction." }: { title?: string; text?: string }) {
  return <section><div className="wrap"><Reveal className="band">
    <span className="eyebrow">Étude de projet</span>
    <h2>{title}</h2><p>{text}</p>
    <div className="cta-row"><Link className="btn btn-p" to="/etude">Étudier mon projet <Arrow /></Link><a className="btn btn-g" href={company.phoneHref}>{company.phone}</a></div>
  </Reveal></div></section>
}
