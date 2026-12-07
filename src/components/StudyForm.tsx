import { useState, type FormEvent } from 'react'
import { Arrow, Check } from './ui'

const TYPES = [
  { v: 'pv', t: 'Photovoltaïque', d: 'Toiture, toit plat, sol' },
  { v: 'ombriere', t: 'Ombrière de parking', d: 'Dont obligation loi APER' },
  { v: 'irve', t: 'Bornes de recharge', d: 'Salariés, flotte, visiteurs' },
  { v: 'stockage', t: 'Autoconsommation et stockage', d: 'Batterie, pilotage' },
  { v: 'maintenance', t: 'Maintenance', d: 'Installation existante' },
  { v: 'combine', t: 'Projet combiné', d: 'Solaire et recharge' },
]

export default function StudyForm({ preset }: { preset?: string }) {
  const [step, setStep] = useState(0)
  const [type, setType] = useState(preset ?? '')
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); if (step < 2) setStep(step + 1); else setDone(true) }
  if (done) return <div className="form" role="status" style={{ textAlign: 'center' }}>
    <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '0 auto 18px', display: 'grid', placeItems: 'center', background: '#E3F7EC', color: '#0B8A47' }}><span style={{ width: 30, height: 30 }}><Check /></span></div>
    <h3>Demande enregistrée</h3>
    <p style={{ color: 'var(--muted)', maxWidth: 460, margin: '0 auto' }}>Un chargé d'affaires vous recontacte pour organiser la visite technique. Un email de confirmation vous est envoyé.</p>
    <p className="note" style={{ marginTop: 14 }}>Maquette : aucune donnée n'est transmise.</p>
  </div>
  return <form className="form" onSubmit={submit} noValidate={false} aria-label="Demande d'étude">
    <div className="form-steps" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className={i <= step ? 'on' : ''} />)}</div>
    <p className="note" style={{ marginTop: -12, marginBottom: 18 }}>Étape {step + 1} sur 3 · {['Votre projet', 'Votre site', 'Vos coordonnées'][step]}</p>
    {step === 0 && <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
      <legend><h3 style={{ marginBottom: 16 }}>Quel est votre projet ?</h3></legend>
      <div className="opts">{TYPES.map(t => <div className="opt" key={t.v}><input type="radio" id={'t-' + t.v} name="type" value={t.v} checked={type === t.v} onChange={() => setType(t.v)} required /><label htmlFor={'t-' + t.v}>{t.t}<span>{t.d}</span></label></div>)}</div>
    </fieldset>}
    {step === 1 && <div>
      <h3 style={{ marginBottom: 16 }}>Parlez-nous de votre site</h3>
      <div className="fields">
        <div className="field"><label htmlFor="sect">Secteur d'activité</label><select id="sect" required defaultValue=""><option value="" disabled>Sélectionner</option><option>Industrie</option><option>Logistique</option><option>Agriculture</option><option>Commerce et distribution</option><option>Tertiaire</option><option>Collectivité</option><option>Autre</option></select></div>
        <div className="field"><label htmlFor="cp">Code postal du site</label><input id="cp" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} required autoComplete="postal-code" /></div>
        <div className="field"><label htmlFor="surf">Surface de toiture ou de parking (m²)</label><input id="surf" inputMode="numeric" /><div className="hint">Approximative, facultative</div></div>
        <div className="field"><label htmlFor="veh">Nombre de véhicules à recharger</label><input id="veh" inputMode="numeric" /><div className="hint">Facultatif</div></div>
        <div className="field"><label htmlFor="ech">Échéance</label><select id="ech" defaultValue="6"><option value="3">Moins de 3 mois</option><option value="6">3 à 6 mois</option><option value="12">6 à 12 mois</option><option value="0">Je me renseigne</option></select></div>
        <div className="field" style={{ gridColumn: '1/-1' }}><label>Photos du site (toiture, tableau électrique, parking)</label><div className="drop">Glissez vos photos ici ou <u>parcourez</u> · JPG, PNG, HEIC · 10 Mo max par fichier</div><div className="hint">Stockage privé, accès réservé à SolarCharge, suppression sur demande.</div></div>
      </div>
    </div>}
    {step === 2 && <div>
      <h3 style={{ marginBottom: 16 }}>Vos coordonnées</h3>
      <div className="fields">
        <div className="field"><label htmlFor="soc">Entreprise ou collectivité</label><input id="soc" required autoComplete="organization" /></div>
        <div className="field"><label htmlFor="nom">Nom et prénom</label><input id="nom" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="fn">Fonction</label><input id="fn" autoComplete="organization-title" /></div>
        <div className="field"><label htmlFor="tel">Téléphone</label><input id="tel" type="tel" required autoComplete="tel" /></div>
        <div className="field" style={{ gridColumn: '1/-1' }}><label htmlFor="mail">Email professionnel</label><input id="mail" type="email" required autoComplete="email" /></div>
        <div className="field" style={{ gridColumn: '1/-1' }}><label htmlFor="msg">Précisions</label><textarea id="msg" rows={3} /></div>
      </div>
      <label className="consent"><input type="checkbox" required /> J'accepte que SolarCharge utilise ces informations pour traiter ma demande d'étude. Elles ne sont ni revendues ni utilisées à d'autres fins.</label>
    </div>}
    <div className="form-nav">
      {step > 0 ? <button type="button" className="btn btn-o" onClick={() => setStep(step - 1)}>Retour</button> : <span />}
      <button className="btn btn-p" type="submit" disabled={step === 0 && !type}>{step < 2 ? 'Continuer' : 'Envoyer ma demande'} <Arrow /></button>
    </div>
  </form>
}
