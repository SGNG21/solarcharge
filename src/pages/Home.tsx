import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import { EnergyFlow, ZoneMap } from '../components/Widgets'
import { Arrow, Check, CtaBand, Icon, Img, Reveal, useSeo } from '../components/ui'
import { company, img, photos, sectors, solutions } from '../data'

const ld = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'SolarCharge', telephone: '+33673825591',
  address: { '@type': 'PostalAddress', streetAddress: '22 rue des Longues Raies', postalCode: '89100', addressLocality: 'Sens', addressCountry: 'FR' },
  areaServed: ['Yonne', 'Aube', "Côte-d'Or", 'Loiret', 'Seine-et-Marne', 'Île-de-France'],
  knowsAbout: ['Photovoltaïque', 'Ombrières photovoltaïques', 'Infrastructures de recharge pour véhicules électriques', 'Maintenance photovoltaïque'],
}

export default function Home() {
  useSeo('SolarCharge — Photovoltaïque, ombrières et bornes IRVE pour les entreprises | Sens, Yonne', "Installateur photovoltaïque et IRVE pour les entreprises, industriels et collectivités : étude, installation et maintenance depuis Sens, dans l'Yonne, les départements voisins et l'Île-de-France.", ld)
  return <>
    <Hero />

    {/* Proposition de valeur */}
    <section><div className="wrap">
      <div className="split">
        <Reveal>
          <span className="eyebrow">Un interlocuteur unique</span>
          <h2 style={{ marginTop: 14 }}>De l'étude à la maintenance, une seule équipe responsable de votre performance.</h2>
          <p style={{ color: 'var(--muted)', fontSize: '1.08rem' }}>SolarCharge réunit bureau d'études, techniciens habilités et moyens matériels propres. Vous n'avez pas à coordonner plusieurs prestataires : nous répondons de l'installation, de sa production et de sa disponibilité.</p>
          <ul className="list" style={{ marginTop: 18 }}>
            {[['Bureau d\'études intégré', 'Dimensionnement, simulation de production, dossiers de raccordement.'], ['Techniciens habilités', 'Photovoltaïque de 0 à 500 kWc, habilitations électriques BT/HT, travaux en hauteur.'], ['Moyens propres', 'Nacelle, chariot télescopique et outillage spécialisé : moins de dépendances, plus de réactivité.'], ['Normes et qualité', 'NF C 15-100, UTE C 15-712-1, IRVE et procédures QHSE.']].map(([t, d]) => <li key={t}><Check /><div><strong>{t}</strong><span>{d}</span></div></li>)}
          </ul>
        </Reveal>
        <Reveal delay={1}><div className="split-img"><Img src={img(photos.vestPanel, 1100)} alt="Technicien sous une installation photovoltaïque" /></div></Reveal>
      </div>
    </div></section>

    {/* Solutions */}
    <section className="sec-paper"><div className="wrap">
      <Reveal className="sec-head"><span className="eyebrow">Nos solutions</span><h2 style={{ marginTop: 14 }}>Produire, stocker, recharger, maintenir.</h2><p>Chaque brique fonctionne seule. Ensemble, elles forment un système énergétique cohérent pour votre site.</p></Reveal>
      <div className="grid g3">
        {solutions.slice(0, 3).map((s, i) => <Reveal key={s.slug} delay={(i % 3) as 0 | 1 | 2}><Link className="photo-card" to={`/solutions/${s.slug}`}><Img src={img(s.photo, 900)} alt="" credit={false} /><div className="in"><span className="badge">{s.kicker}</span><h3 style={{ fontSize: 24 }}>{s.title}</h3><p>{s.short}</p></div></Link></Reveal>)}
      </div>
      <div className="grid g2" style={{ marginTop: 22 }}>
        {solutions.slice(3).map((s, i) => <Reveal key={s.slug} delay={i as 0 | 1}><Link className="card" to={`/solutions/${s.slug}`} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}><span className="ic"><Icon name={s.icon} /></span><span><h3>{s.title}</h3><p style={{ margin: '0 0 8px' }}>{s.lead.split('.')[0]}.</p><span className="more">Découvrir <Arrow /></span></span></Link></Reveal>)}
      </div>
    </div></section>

    {/* Flux */}
    <section className="sec-dark"><div className="wrap">
      <div className="split split-wide">
        <Reveal><span className="eyebrow">Comment ça marche</span><h2 style={{ marginTop: 14 }}>Une énergie qui circule là où elle a le plus de valeur.</h2><p>Le jour, vos panneaux alimentent d'abord vos process et vos bornes. Le surplus charge la batterie ou part sur le réseau. Le soir, le stockage prend le relais.</p><p>Nous concevons ce pilotage à partir de votre courbe de charge réelle, pas d'un modèle générique.</p><Link className="btn btn-g" to="/solutions/autoconsommation-stockage" style={{ marginTop: 8 }}>Autoconsommation et stockage <Arrow /></Link></Reveal>
        <Reveal delay={1}><EnergyFlow /></Reveal>
      </div>
    </div></section>

    {/* Secteurs */}
    <section><div className="wrap">
      <Reveal className="sec-head"><span className="eyebrow">Vos secteurs</span><h2 style={{ marginTop: 14 }}>Des projets pensés pour votre métier.</h2><p>Un entrepôt logistique, un hangar agricole et un parking de centre commercial n'ont ni les mêmes contraintes ni les mêmes leviers.</p></Reveal>
      <div className="grid g3">{sectors.map((s, i) => <Reveal key={s.slug} delay={(i % 3) as 0 | 1 | 2}><Link className="card" to={`/secteurs/${s.slug}`} style={{ height: '100%' }}><span className="ic" style={{ marginBottom: 16 }}><Icon name={s.icon} /></span><h3>{s.title}</h3><p>{s.pitch}</p><span className="more">Voir les solutions <Arrow /></span></Link></Reveal>)}</div>
    </div></section>

    {/* APER */}
    <section className="sec-paper"><div className="wrap">
      <div className="split">
        <Reveal><div className="split-img" style={{ aspectRatio: '5/4' }}><Img src={img(photos.parkingPv, 1200)} alt="Vue aérienne d'un parking couvert d'ombrières photovoltaïques" /></div></Reveal>
        <Reveal delay={1}><span className="eyebrow">Réglementation</span><h2 style={{ marginTop: 14 }}>Parking de plus de 1 500 m² ? La loi APER vous concerne.</h2><p style={{ color: 'var(--muted)', fontSize: '1.05rem' }}>Les parcs de stationnement extérieurs de plus de 1 500 m² doivent être équipés d'ombrières productrices d'énergie renouvelable sur au moins la moitié de leur surface, avec des échéances entre 2026 et 2028 et des reports possibles sous conditions.</p><p style={{ color: 'var(--muted)' }}>Nous analysons votre situation, chiffrons la mise en conformité et pré-équipons vos places pour la recharge.</p><div className="cta-row"><Link className="btn btn-p" to="/ressources/loi-aper-solarisation-parkings">Lire le guide <Arrow /></Link><Link className="btn btn-o" to="/solutions/ombrieres-photovoltaiques">Ombrières</Link></div></Reveal>
      </div>
    </div></section>

    {/* Méthode */}
    <section><div className="wrap">
      <Reveal className="sec-head"><span className="eyebrow">Notre méthode</span><h2 style={{ marginTop: 14 }}>Un dossier de décision clair, puis un chantier maîtrisé.</h2></Reveal>
      <div className="steps">{[['Visite technique', 'Toiture, parking, tableau électrique, contraintes d\'exploitation.'], ['Étude', 'Dimensionnement, simulation, scénarios économiques comparés.'], ['Décision', 'Proposition chiffrée et planning, présentés à votre direction.'], ['Installation', 'Chantier phasé, raccordement, mise en service.'], ['Maintenance', 'Suivi de production, préventif et interventions.']].map(([t, d], i) => <Reveal key={t} className="step" delay={(i % 4) as 0 | 1 | 2 | 3}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
    </div></section>

    {/* Carte */}
    <section className="sec-dark"><div className="wrap">
      <Reveal className="sec-head"><span className="eyebrow">Zones d'intervention</span><h2 style={{ marginTop: 14 }}>Depuis Sens, au carrefour de la Bourgogne, de la Champagne et de l'Île-de-France.</h2><p>Survolez une ville pour connaître sa distance depuis notre siège. Sélectionnez un département pour voir les pôles économiques couverts.</p></Reveal>
      <Reveal><ZoneMap /></Reveal>
    </div></section>

    {/* Qualifications */}
    <section><div className="wrap">
      <Reveal className="sec-head"><span className="eyebrow">Garanties</span><h2 style={{ marginTop: 14 }}>Des qualifications vérifiables, des preuves publiées.</h2><p>Chaque qualification affichée sur ce site renverra vers son attestation officielle en cours de validité.</p></Reveal>
      <div className="grid g4">{[['QualiPV Elec', 'Photovoltaïque raccordé au réseau'], ['Qualification IRVE', 'Infrastructures de recharge'], ['Mention SPV', 'Systèmes photovoltaïques'], ['Maintenance MA1 / MA2', 'Qualifications de maintenance']].map(([t, d], i) => <Reveal key={t} className="card" delay={(i % 4) as 0 | 1 | 2 | 3}><span className="ic" style={{ marginBottom: 14 }}><Icon name="shield" /></span><h3 style={{ fontSize: 17 }}>{t}<span className="val">justificatif à fournir</span></h3><p style={{ margin: 0 }}>{d}</p></Reveal>)}</div>
      <p className="note" style={{ marginTop: 18 }}>Informations déclarées par l'entreprise sur l'annuaire ECOinfos. À confirmer par les attestations avant publication.</p>
    </div></section>

    <section className="sec-paper" style={{ paddingBottom: 0 }}><div className="wrap">
      <Reveal className="sec-head"><span className="eyebrow">Réalisations</span><h2 style={{ marginTop: 14 }}>Vos chantiers, présentés comme ils le méritent.</h2><p>Cet espace accueillera vos réalisations réelles : puissance, type de site, photos et, avec l'accord des clients, leurs témoignages.</p></Reveal>
      <div className="grid g3">{[photos.warehouseComplex, photos.farmAerial, photos.evPlug].map((p, i) => <Reveal key={p} delay={i as 0 | 1 | 2}><div className="photo-card" style={{ minHeight: 300 }}><Img src={img(p, 900)} alt="" /><div className="in"><span className="badge">Emplacement réservé</span><h3 style={{ fontSize: 20 }}>{['Plateforme logistique', 'Centrale agricole', 'Parking IRVE'][i]}</h3><p>Puissance, localisation et résultats à renseigner</p></div></div></Reveal>)}</div>
    </div></section>
    <div className="sec-paper"><CtaBand /></div>
    <p className="sr">{company.address}</p>
  </>
}
