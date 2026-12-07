import { Link, Navigate, useParams } from 'react-router-dom'
import StudyForm from '../components/StudyForm'
import { PvSim, ZoneMap } from '../components/Widgets'
import { Arrow, Check, Crumbs, CtaBand, Icon, Img, Reveal, useSeo } from '../components/ui'
import { cities, cityContent, company, deptContent, depts, distKm, img, photos, sectors, SENS, solutions } from '../data'

function PageHero({ photo, crumbs, eyebrow, title, lead, children }: { photo: string; crumbs: { to?: string; label: string }[]; eyebrow: string; title: string; lead: string; children?: React.ReactNode }) {
  return <section className="phero"><img className="bg" src={img(photo, 1800, 70)} alt="" fetchPriority="high" /><div className="wrap">
    <Crumbs items={crumbs} /><span className="eyebrow">{eyebrow}</span><h1 style={{ marginTop: 16, maxWidth: 860, fontSize: 'clamp(2.1rem,4.6vw,3.8rem)' }}>{title}</h1><p className="lead">{lead}</p>
    <div className="cta-row">{children ?? <><Link className="btn btn-p" to="/etude">Étudier mon projet <Arrow /></Link><a className="btn btn-g" href={company.phoneHref}>{company.phone}</a></>}</div>
  </div></section>
}
const Faq = ({ items }: { items: { q: string; a: string }[] }) => <div className="faq">{items.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
const faqLd = (items: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })

/* ---------------- Solution ---------------- */
export function SolutionPage() {
  const { slug } = useParams(); const s = solutions.find(x => x.slug === slug)
  useSeo(s ? `${s.title} — SolarCharge | Yonne, Île-de-France` : 'SolarCharge', s?.lead ?? '', s ? faqLd(s.faq) : undefined)
  if (!s) return <Navigate to="/404" replace />
  const rel = sectors.filter(x => x.solutions.includes(s.slug))
  return <>
    <PageHero photo={s.photo} crumbs={[{ label: 'Solutions' }, { label: s.title }]} eyebrow={s.kicker} title={s.title} lead={s.lead} />
    <section><div className="wrap layout">
      <div>
        <Reveal><h2>Ce que nous prenons en charge</h2></Reveal>
        <div className="grid g2" style={{ marginTop: 24 }}>{s.points.map((p, i) => <Reveal key={p.t} className="card" delay={(i % 2) as 0 | 1}><h3>{p.t}</h3><p style={{ margin: 0 }}>{p.d}</p></Reveal>)}</div>
        {s.slug === 'photovoltaique-entreprises' && <Reveal><div style={{ marginTop: 56 }}><PvSim /></div></Reveal>}
        <Reveal><h2 style={{ marginTop: 64 }}>Livrables</h2><ul className="list">{s.deliverables.map(d => <li key={d}><Check /><div><strong>{d}</strong></div></li>)}</ul></Reveal>
        <Reveal><h2 style={{ marginTop: 64 }}>Questions fréquentes</h2><Faq items={s.faq} /></Reveal>
        <Reveal><h2 style={{ marginTop: 64, fontSize: 24 }}>Secteurs concernés</h2><div className="links">{rel.map(r => <Link key={r.slug} to={`/secteurs/${r.slug}`}>{r.title}</Link>)}</div>
          <h2 style={{ marginTop: 32, fontSize: 24 }}>Où intervenons-nous ?</h2><div className="links">{depts.filter(d => d.page).map(d => <Link key={d.code} to={`/zones-intervention/${d.slug}`}>{s.title.split(' ')[0]} {d.name}</Link>)}</div></Reveal>
      </div>
      <aside className="toc"><div className="aside-card"><span className="eyebrow">Étude gratuite<span className="val">à confirmer</span></span><h3 style={{ marginTop: 12 }}>Un projet de {s.title.toLowerCase()} ?</h3><p>Visite technique, étude et proposition chiffrée pour votre direction.</p><Link className="btn btn-p" style={{ width: '100%' }} to={`/etude?type=${s.slug}`}>Étudier mon projet</Link><a className="btn btn-g" style={{ width: '100%', marginTop: 10 }} href={company.phoneHref}>{company.phone}</a></div>
        <div className="card" style={{ marginTop: 18 }}><h3 style={{ fontSize: 16 }}>Autres solutions</h3>{solutions.filter(x => x.slug !== s.slug).map(x => <Link key={x.slug} to={`/solutions/${x.slug}`} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', textDecoration: 'none', fontSize: 15 }}><Icon name={x.icon} size={18} />{x.title}</Link>)}</div></aside>
    </div></section>
    <CtaBand />
  </>
}

/* ---------------- Secteur ---------------- */
export function SectorPage() {
  const { slug } = useParams(); const s = sectors.find(x => x.slug === slug)
  useSeo(s ? `${s.title} : photovoltaïque et bornes de recharge — SolarCharge` : 'SolarCharge', s?.pitch ?? '')
  if (!s) return <Navigate to="/404" replace />
  const sol = solutions.filter(x => s.solutions.includes(x.slug))
  return <>
    <PageHero photo={s.photo} crumbs={[{ label: 'Secteurs' }, { label: s.title }]} eyebrow="Votre secteur" title={`${s.title} : énergie solaire et recharge électrique`} lead={s.pitch} />
    <section><div className="wrap split" style={{ alignItems: 'start' }}>
      <Reveal><span className="eyebrow">Vos enjeux</span><h2 style={{ marginTop: 14 }}>Ce que nous entendons le plus souvent</h2><ul className="list">{s.needs.map(n => <li key={n}><Check /><div><strong>{n}</strong></div></li>)}</ul></Reveal>
      <Reveal delay={1}><span className="eyebrow">Nos réponses</span><h2 style={{ marginTop: 14 }}>Solutions adaptées</h2><div className="grid" style={{ gap: 14 }}>{sol.map(x => <Link key={x.slug} className="card" to={`/solutions/${x.slug}`} style={{ display: 'flex', gap: 16 }}><span className="ic"><Icon name={x.icon} /></span><span><h3 style={{ fontSize: 18, marginBottom: 4 }}>{x.title}</h3><p style={{ margin: 0 }}>{x.short}</p></span></Link>)}</div></Reveal>
    </div></section>
    <section className="sec-paper"><div className="wrap"><Reveal className="sec-head"><h2>Études de cas</h2><p>Vos réalisations dans ce secteur seront présentées ici, avec l'accord de vos clients : contexte, puissance, mise en service et résultats mesurés.</p></Reveal>
      <div className="grid g3">{sectors.filter(x => x.slug !== s.slug).slice(0, 3).map(x => <Link key={x.slug} className="photo-card" style={{ minHeight: 280 }} to={`/secteurs/${x.slug}`}><Img src={img(x.photo, 800)} alt="" credit={false} /><div className="in"><h3 style={{ fontSize: 20 }}>{x.title}</h3><p>Voir ce secteur</p></div></Link>)}</div></div></section>
    <CtaBand />
  </>
}

/* ---------------- Zones ---------------- */
export function ZonesPage() {
  useSeo("Zones d'intervention — SolarCharge | Yonne, Aube, Loiret, Seine-et-Marne, Île-de-France", "Carte des zones d'intervention de SolarCharge depuis Sens : Yonne, départements voisins et Île-de-France.")
  return <>
    <PageHero photo={photos.farmField} crumbs={[{ label: "Zones d'intervention" }]} eyebrow="Territoires" title="Nos zones d'intervention" lead="Notre siège est à Sens. Nous intervenons dans l'Yonne, dans les départements voisins et en Île-de-France pour les projets professionnels." />
    <section className="sec-dark"><div className="wrap"><ZoneMap /></div></section>
    <section><div className="wrap"><Reveal className="sec-head"><h2>Départements</h2><p>Les zones marquées « à confirmer » font partie du périmètre visé et seront validées avec SolarCharge avant publication.</p></Reveal>
      <div className="grid g3">{depts.map(d => <Link key={d.code} className="card" to={`/zones-intervention/${d.slug}`}><span className="ic" style={{ font: '700 15px var(--h)', marginBottom: 12 }}>{d.code}</span><h3>{d.name}{d.status !== 'declare' && <span className="val">à confirmer</span>}</h3><p style={{ margin: 0 }}>{d.region} · {cities.filter(c => c.dept === d.code).map(c => c.name).slice(0, 3).join(', ')}</p></Link>)}</div></div></section>
    <CtaBand />
  </>
}

export function DeptPage() {
  const { dept } = useParams(); const d = depts.find(x => x.slug === dept)
  const c = d ? deptContent[d.code] : undefined
  useSeo(d ? `Photovoltaïque et bornes de recharge pour entreprises en ${d.name} (${d.code}) — SolarCharge` : 'SolarCharge', c?.intro ?? '')
  if (!d) return <Navigate to="/404" replace />
  const list = cities.filter(x => x.dept === d.code)
  if (!c) return <>
    <PageHero photo={photos.farmSky} crumbs={[{ to: '/zones-intervention', label: "Zones d'intervention" }, { label: `${d.name} (${d.code})` }]} eyebrow={d.region} title={`Photovoltaïque et IRVE en ${d.name} (${d.code})`} lead="Cette page départementale fait partie de l'architecture prévue. Son contenu local sera rédigé une fois la zone confirmée." />
    <section><div className="wrap"><div className="card"><h3>Page en préparation<span className="val">{d.status === 'declare' ? 'contenu à rédiger' : 'zone à confirmer'}</span></h3><p>Structure prévue : enjeux économiques du département, pôles d'activités, solutions disponibles, réalisations locales, FAQ spécifique et pages villes prioritaires.</p><div className="links">{list.map(x => <span key={x.slug} style={{ fontSize: 14, padding: '8px 13px', borderRadius: 999, background: 'var(--paper)', border: '1px solid var(--line)' }}>{x.name} · {distKm(SENS, x)} km</span>)}</div></div></div></section>
  </>
  return <>
    <PageHero photo={d.code === '77' ? photos.warehouseTwin : d.code === '89' ? photos.warehouseFields : photos.warehouseComplex} crumbs={[{ to: '/zones-intervention', label: "Zones d'intervention" }, { label: `${d.name} (${d.code})` }]} eyebrow={d.region} title={`Photovoltaïque, ombrières et bornes de recharge pour les entreprises en ${d.name}`} lead={c.intro} />
    <section><div className="wrap split" style={{ alignItems: 'start' }}>
      <Reveal><span className="eyebrow">Tissu économique</span><h2 style={{ marginTop: 14 }}>Les pôles que nous accompagnons</h2><ul className="list">{c.economy.map(e => <li key={e}><Icon name="map" /><div><strong>{e}</strong></div></li>)}</ul></Reveal>
      <Reveal delay={1}><span className="eyebrow">Priorités</span><h2 style={{ marginTop: 14 }}>Projets les plus pertinents</h2><ul className="list">{c.focus.map(e => <li key={e}><Check /><div><strong>{e}</strong></div></li>)}</ul></Reveal>
    </div></section>
    <section className="sec-paper"><div className="wrap"><Reveal className="sec-head"><h2>Villes et distances depuis Sens</h2></Reveal>
      <div className="grid g4">{list.map(x => x.page ? <Link key={x.slug} className="card" to={`/zones-intervention/${d.slug}/${x.slug}`}><h3 style={{ fontSize: 18 }}>{x.name}</h3><p style={{ margin: 0 }}>{distKm(SENS, x)} km · {x.hub ?? 'Page ville'}</p><span className="more">Voir la page <Arrow /></span></Link> : <div key={x.slug} className="card"><h3 style={{ fontSize: 18 }}>{x.name}</h3><p style={{ margin: 0 }}>{distKm(SENS, x)} km{x.hub ? ` · ${x.hub}` : ''}</p></div>)}</div></div></section>
    <section><div className="wrap"><Reveal className="sec-head"><h2>Nos solutions en {d.name}</h2></Reveal><div className="grid g3">{solutions.map(s => <Link key={s.slug} className="card" to={`/solutions/${s.slug}`}><span className="ic" style={{ marginBottom: 12 }}><Icon name={s.icon} /></span><h3 style={{ fontSize: 18 }}>{s.title}</h3><p style={{ margin: 0 }}>{s.short}</p></Link>)}</div></div></section>
    <CtaBand title={`Un projet en ${d.name} ?`} />
  </>
}

export function CityPage() {
  const { dept, city } = useParams(); const d = depts.find(x => x.slug === dept); const c = cities.find(x => x.slug === city && x.dept === d?.code)
  const cc = c ? cityContent[c.slug] : undefined
  useSeo(c ? `Installateur photovoltaïque et IRVE pour entreprises à ${c.name} — SolarCharge` : 'SolarCharge', cc?.intro ?? '', cc ? faqLd(cc.faq) : undefined)
  if (!d || !c || !cc) return <Navigate to="/404" replace />
  return <>
    <PageHero photo={c.slug === 'sens' ? photos.sawtooth : photos.officePv} crumbs={[{ to: '/zones-intervention', label: "Zones d'intervention" }, { to: `/zones-intervention/${d.slug}`, label: d.name }, { label: c.name }]} eyebrow={`${c.name} · ${distKm(SENS, c)} km de notre siège`} title={`Photovoltaïque et bornes de recharge pour les entreprises de ${c.name}`} lead={cc.intro} />
    <section><div className="wrap layout"><div>
      <Reveal><h2>Sites accompagnés autour de {c.name}</h2><ul className="list">{cc.zones.map(z => <li key={z}><Icon name="map" /><div><strong>{z}</strong></div></li>)}</ul></Reveal>
      <Reveal><h2 style={{ marginTop: 56 }}>Solutions disponibles à {c.name}</h2><div className="links">{solutions.map(s => <Link key={s.slug} to={`/solutions/${s.slug}`}>{s.title}</Link>)}</div></Reveal>
      <Reveal><h2 style={{ marginTop: 56 }}>Questions fréquentes</h2><Faq items={cc.faq} /></Reveal>
      <Reveal><h2 style={{ marginTop: 56, fontSize: 24 }}>Autres villes de {d.name}</h2><div className="links">{cities.filter(x => x.dept === d.code && x.slug !== c.slug).map(x => x.page ? <Link key={x.slug} to={`/zones-intervention/${d.slug}/${x.slug}`}>{x.name}</Link> : <span key={x.slug} style={{ fontSize: 14, padding: '8px 13px', borderRadius: 999, background: 'var(--paper)', border: '1px solid var(--line)', color: 'var(--muted)' }}>{x.name}</span>)}</div></Reveal>
    </div><aside className="toc"><div className="aside-card"><h3>Visite technique à {c.name}</h3><p>{company.address}</p><Link className="btn btn-p" style={{ width: '100%' }} to="/etude">Étudier mon projet</Link></div></aside></div></section>
    <CtaBand />
  </>
}

/* ---------------- Étude ---------------- */
export function EtudePage() {
  useSeo("Demande d'étude photovoltaïque ou IRVE — SolarCharge", 'Demandez une étude pour votre projet photovoltaïque, ombrière, bornes de recharge ou maintenance.')
  const preset = new URLSearchParams(location.search).get('type') ?? undefined
  const map: Record<string, string> = { 'photovoltaique-entreprises': 'pv', 'ombrieres-photovoltaiques': 'ombriere', 'bornes-recharge-irve': 'irve', 'autoconsommation-stockage': 'stockage', maintenance: 'maintenance' }
  return <>
    <section className="phero" style={{ paddingBottom: 140 }}><img className="bg" src={img(photos.farmSky, 1800, 65)} alt="" /><div className="wrap"><Crumbs items={[{ label: "Demande d'étude" }]} /><span className="eyebrow">Étudier mon projet</span><h1 style={{ marginTop: 16, fontSize: 'clamp(2.1rem,4.6vw,3.6rem)' }}>Parlez-nous de votre site.</h1><p className="lead">Trois étapes, deux minutes. Nous revenons vers vous pour organiser une visite technique.</p></div></section>
    <section style={{ marginTop: -110, paddingTop: 0, position: "relative", zIndex: 2 }}><div className="wrap layout">
      <StudyForm preset={preset ? map[preset] : undefined} />
      <aside className="toc"><div className="aside-card"><h3>Préférez le téléphone ?</h3><p>{company.contact} vous répond directement.</p><a className="btn btn-p" style={{ width: '100%' }} href={company.phoneHref}>{company.phone}</a><p style={{ marginTop: 16, fontSize: 14 }}>{company.address}</p></div>
        <div className="card" style={{ marginTop: 18 }}><h3 style={{ fontSize: 16 }}>Ce qui se passe ensuite</h3><ul className="list">{['Prise de contact', 'Visite technique', 'Étude et scénarios', 'Proposition chiffrée'].map(x => <li key={x} style={{ padding: '10px 0' }}><Check /><div><strong style={{ fontSize: 15 }}>{x}</strong></div></li>)}</ul></div></aside>
    </div></section>
  </>
}

/* ---------------- À propos ---------------- */
export function AboutPage() {
  useSeo('À propos de SolarCharge — installateur photovoltaïque et IRVE à Sens', "SolarCharge, entreprise de la transition énergétique basée à Sens : bureau d'études, techniciens habilités, moyens propres.")
  return <>
    <PageHero photo={photos.techPanel} crumbs={[{ label: 'À propos' }]} eyebrow="L'entreprise" title="Une entreprise régionale, des standards d'acteur national." lead="SolarCharge est une entreprise de la transition énergétique basée à Sens. Elle installe et maintient des centrales photovoltaïques et des infrastructures de recharge pour les professionnels." />
    <section><div className="wrap split"><Reveal><h2>Nos moyens</h2><ul className="list">{[['Bureau d\'études', 'Conception, dimensionnement et dossiers administratifs.'], ['Techniciens qualifiés', 'Photovoltaïque de 0 à 500 kWc, habilitations BT/HT.'], ['Travaux en hauteur', 'Personnel formé, nacelle et chariot télescopique.'], ['Qualité', 'NF C 15-100, UTE C 15-712-1, IRVE et procédures QHSE.']].map(([t, d]) => <li key={t}><Check /><div><strong>{t}</strong><span>{d}</span></div></li>)}</ul></Reveal>
      <Reveal delay={1}><div className="card"><h3>Équipe et chiffres clés<span className="val">à fournir</span></h3><p>Date de création, effectif, puissance installée, nombre de sites suivis : ces données seront publiées une fois vérifiées. Nous n'affichons aucun chiffre non documenté.</p><p style={{ margin: 0 }}><b>Responsable :</b> {company.contact}<br /><b>SIRET :</b> {company.siret}<br /><b>Siège :</b> {company.address}</p></div></Reveal></div></section>
    <CtaBand />
  </>
}

/* ---------------- Guide APER ---------------- */
export function AperPage() {
  const faq = [
    { q: 'Quels parkings sont concernés ?', a: 'Les parcs de stationnement extérieurs de plus de 1 500 m², existants ou neufs, avec des règles propres aux parkings gérés en concession ou en délégation de service public.' },
    { q: 'Quelles sont les échéances ?', a: "Le décret d'application fixe le 1er juillet 2026 pour les parcs de plus de 10 000 m² et le 1er juillet 2028 pour ceux de 1 500 à 10 000 m². Des reports sont possibles sous conditions, précisés par des textes publiés en 2025 et 2026." },
    { q: 'Quelle surface couvrir ?', a: "Au moins la moitié de la superficie du parc, par des ombrières intégrant un procédé de production d'énergie renouvelable, selon les règles de calcul fixées par décret." },
    { q: 'Qui est responsable ?', a: "L'obligation incombe au propriétaire du parc, ou au gestionnaire selon les cas. Une analyse juridique de votre situation reste recommandée." },
  ]
  useSeo('Loi APER : obligation de solarisation des parkings de plus de 1 500 m² — Guide 2026', 'Parkings concernés, échéances 2026 et 2028, surface à couvrir, reports possibles : le guide SolarCharge pour les propriétaires et gestionnaires.', { ...faqLd(faq) })
  return <>
    <PageHero photo={photos.parkingPv} crumbs={[{ label: 'Ressources' }, { label: 'Loi APER et parkings' }]} eyebrow="Guide · mis à jour en décembre 2026" title="Loi APER : l'obligation de solarisation des parkings expliquée" lead="Ce que la loi impose aux parcs de stationnement extérieurs de plus de 1 500 m², les échéances et les reports possibles." />
    <section><div className="wrap layout"><article style={{ maxWidth: 760 }}>
      <Reveal><div className="card" style={{ background: 'var(--paper)', boxShadow: 'none' }}><h3>L'essentiel en 3 points</h3><ul className="list"><li><Check /><div><strong>Parkings extérieurs de plus de 1 500 m²</strong></div></li><li><Check /><div><strong>Ombrières productrices sur au moins 50 % de la surface</strong></div></li><li><Check /><div><strong>Échéances 2026 (plus de 10 000 m²) et 2028 (1 500 à 10 000 m²), reports possibles sous conditions</strong></div></li></ul></div></Reveal>
      <Reveal><h2 style={{ marginTop: 48 }}>D'où vient l'obligation ?</h2><p>La loi du 10 mars 2023 relative à l'accélération de la production d'énergies renouvelables (dite loi APER), en son article 40, impose l'installation d'ombrières intégrant un procédé de production d'énergie renouvelable sur les parcs de stationnement extérieurs de plus de 1 500 m². Un décret du 13 novembre 2024 en précise les modalités.</p>
        <h2 style={{ marginTop: 40 }}>Un calendrier qui a évolué</h2><p>Les textes ont ouvert des possibilités de report, d'abord pour les plus grands parkings, puis pour les parkings dits intermédiaires. Un décret du 7 septembre 2026 précise ces conditions. Avant toute décision, nous vérifions avec vous la date qui s'applique réellement à votre site.</p>
        <h2 style={{ marginTop: 40 }}>Questions fréquentes</h2><Faq items={faq} />
        <h2 style={{ marginTop: 40, fontSize: 22 }}>Sources</h2><ul style={{ color: 'var(--muted)', fontSize: 15 }}><li>Service-Public.fr Entreprendre, fiche F38187</li><li>photovoltaique.info, obligation de solarisation des parcs de stationnement extérieurs (modifiée le 17/02/2026)</li><li>Banque des Territoires, décret pris en application de l'article 40 de la loi APER</li><li>Batiweb, décret du 7 septembre 2026</li></ul>
        <p className="note">Contenu informatif, qui ne constitue pas un conseil juridique. À relire et valider avant publication.</p></Reveal>
    </article><aside className="toc"><div className="aside-card"><h3>Votre parking est-il concerné ?</h3><p>Nous analysons votre situation et chiffrons la mise en conformité.</p><Link className="btn btn-p" style={{ width: '100%' }} to="/etude?type=ombrieres-photovoltaiques">Faire analyser mon parking</Link></div></aside></div></section>
  </>
}

/* ---------------- Particuliers ---------------- */
export function ParticuliersPage() {
  useSeo('Borne de recharge et panneaux solaires pour particuliers — SolarCharge Sens', 'Installation de borne de recharge à domicile et de solaire résidentiel autour de Sens.')
  return <>
    <PageHero photo={photos.homeEv} crumbs={[{ label: 'Particuliers' }]} eyebrow="Particuliers" title="Votre borne de recharge et votre solaire, par une équipe professionnelle." lead="Les mêmes exigences que pour nos clients professionnels : étude, installation conforme et suivi." />
    <section><div className="wrap grid g3">{[['Borne à domicile', 'Wallbox 7 à 22 kW, recharge pilotée par le solaire.', 'plug'], ['Solaire résidentiel', 'Autoconsommation avec vente du surplus.', 'sun'], ['Maintenance', 'Contrôle et dépannage de votre installation.', 'wrench']].map(([t, d, i]) => <Reveal key={t} className="card"><span className="ic" style={{ marginBottom: 12 }}><Icon name={i as any} /></span><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></Reveal>)}</div></section>
    <CtaBand title="Un projet pour votre maison ?" text="Décrivez votre projet : nous vous recontactons pour une visite." />
  </>
}

/* ---------------- Plan du site ---------------- */
export function SitemapPage() {
  useSeo('Plan du site et architecture SEO — SolarCharge', "Architecture du futur site SolarCharge : pages en ligne dans la maquette et pages prévues.")
  const L = ({ to, label, live = true }: { to: string; label: string; live?: boolean }) => <li>{live ? <Link to={to}>{label}</Link> : label}<span className={`st ${live ? 'live' : 'plan'}`}>{live ? 'maquette' : 'prévue'}</span></li>
  return <>
    <section className="phero" style={{ padding: '90px 0 60px' }}><div className="wrap"><Crumbs items={[{ label: 'Plan du site' }]} /><h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}>Plan du site et architecture SEO</h1><p className="lead">L'architecture prévue couvre l'Yonne, ses départements voisins et l'Île-de-France. Chaque page locale apporte un contenu propre : aucune page générée mécaniquement.</p></div></section>
    <section><div className="wrap">
      <h2>Solutions</h2><ul className="tree">{solutions.map(s => <L key={s.slug} to={`/solutions/${s.slug}`} label={s.title} />)}<L to="/particuliers" label="Particuliers" /></ul>
      <h2 style={{ marginTop: 40 }}>Secteurs</h2><ul className="tree">{sectors.map(s => <L key={s.slug} to={`/secteurs/${s.slug}`} label={s.title} />)}</ul>
      <h2 style={{ marginTop: 40 }}>Territoires</h2><ul className="tree"><L to="/zones-intervention" label="Carte des zones" />{depts.map(d => <L key={d.code} to={`/zones-intervention/${d.slug}`} label={`${d.name} (${d.code})`} live={!!d.page} />)}{cities.filter(c => c.page).map(c => <L key={c.slug} to={`/zones-intervention/yonne-89/${c.slug}`} label={c.name} />)}{cities.filter(c => !c.page && c.hub).map(c => <L key={c.slug} to="#" label={`${c.name} (page ville)`} live={false} />)}<li>Pages prestation × département (photovoltaïque Yonne, IRVE Seine-et-Marne…)<span className="st plan">prévues selon la demande</span></li></ul>
      <h2 style={{ marginTop: 40 }}>Ressources et entreprise</h2><ul className="tree"><L to="/ressources/loi-aper-solarisation-parkings" label="Guide loi APER" /><L to="/a-propos" label="À propos" /><L to="/etude" label="Demande d'étude" /><li>Guides : rentabilité photovoltaïque, IRVE en entreprise, maintenance<span className="st plan">prévus</span></li><li>Réalisations et études de cas<span className="st plan">après fourniture des chantiers</span></li><li>Mentions légales, confidentialité<span className="st plan">prévues</span></li></ul>
    </div></section>
  </>
}

export function NotFound() {
  useSeo('Page introuvable — SolarCharge', '')
  return <section className="phero" style={{ minHeight: '60vh' }}><div className="wrap"><h1>Page introuvable</h1><p className="lead">Cette page n'existe pas ou a été déplacée.</p><div className="cta-row"><Link className="btn btn-p" to="/">Retour à l'accueil</Link><Link className="btn btn-g" to="/plan-du-site">Plan du site</Link></div></div></section>
}
