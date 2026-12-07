// Source de vérité centralisée. Statuts : "declare" = publié par l'entreprise (fiche annuaire ECOinfos),
// "a-confirmer" = à valider avec le client avant mise en ligne.

export const company = {
  name: 'SolarCharge',
  phone: '06 73 82 55 91',
  phoneHref: 'tel:+33673825591',
  email: 'clecocq@solar-charge.fr',
  address: '22 rue des Longues Raies, 89100 Sens',
  siret: '991 243 866 00019',
  contact: 'Clément Lecocq',
}

export const img = (id: string, w = 1600, q = 72) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const photos = {
  warehouseTrucks: 'photo-1786913507836-ee983eac9351',
  warehouseComplex: 'photo-1786913508324-13b77bf4e299',
  warehouseFields: 'photo-1786913508480-2dcec035a84a',
  warehouseTwin: 'photo-1786913508408-7dfb8ae2d937',
  parkingPv: 'photo-1726866492047-7f9516558c6e',
  officePv: 'photo-1768224123432-729e0a6fed58',
  modernPv: 'photo-1769697672933-0f599f913f4d',
  sawtooth: 'photo-1775317628391-a0429fe3be1b',
  evLot: 'photo-1774135447977-219ccdf62264',
  evCable: 'photo-1593941707874-ef25b8b4a92b',
  evPlug: 'photo-1704475336842-0ab3798abf0e',
  evWhite: 'photo-1763543007050-4dac73ffc67f',
  techPanel: 'photo-1668097613572-40b7c11c8727',
  hardHat: 'photo-1648135327756-b606e2eb8caa',
  vestPanel: 'photo-1726221062287-fda475b85493',
  electrical: 'photo-1754620906703-496ec2451744',
  farmAerial: 'photo-1723133371535-1412bc2e412e',
  farmRows: 'photo-1586366461834-d2d65d725a2e',
  farmSky: 'photo-1756913453779-ea366264b54a',
  farmField: 'photo-1776918570415-52e7f702802a',
  homeEv: 'photo-1775259928422-779c18e32007',
}

export type Solution = {
  slug: string; title: string; short: string; kicker: string; photo: string; icon: IconName;
  lead: string; points: { t: string; d: string }[]; deliverables: string[]; faq: { q: string; a: string }[];
  keywords: string[]; status?: 'declare' | 'a-confirmer'
}
export type IconName = 'sun' | 'bolt' | 'plug' | 'shield' | 'battery' | 'roof' | 'factory' | 'tractor' | 'building' | 'cart' | 'truck' | 'city' | 'home' | 'chart' | 'wrench' | 'map'

export const solutions: Solution[] = [
  {
    slug: 'photovoltaique-entreprises', title: 'Photovoltaïque pour entreprises', short: 'Centrales en toiture, toits plats et au sol',
    kicker: 'Production solaire', photo: photos.warehouseTrucks, icon: 'sun',
    lead: "Transformez vos toitures industrielles, logistiques et agricoles en centrales de production. Nous dimensionnons chaque installation à partir de votre profil de consommation pour maximiser la part d'électricité consommée sur site.",
    points: [
      { t: 'Étude et dimensionnement', d: "Relevé de toiture, analyse de la charpente, profil de consommation, scénarios autoconsommation ou vente du surplus." },
      { t: 'Installation de 0 à 500 kWc', d: "Toitures acier, bac, fibrociment après diagnostic, toits plats lestés et centrales au sol." },
      { t: 'Raccordement et mise en service', d: "Démarches Enedis, Consuel, contrat de revente : un seul interlocuteur jusqu'à la production." },
      { t: 'Conformité', d: "Travaux réalisés selon la NF C 15-100 et le guide UTE C 15-712-1." },
    ],
    deliverables: ['Note de dimensionnement', 'Simulation de production', 'Plan de calepinage', 'Dossier de raccordement', 'DOE et plan de maintenance'],
    faq: [
      { q: 'Ma toiture peut-elle supporter des panneaux ?', a: "Un diagnostic de charpente et de couverture fait partie de l'étude. Il conditionne le choix de la technique de pose." },
      { q: 'Autoconsommation ou vente totale ?', a: "Cela dépend de votre profil de consommation diurne. L'étude compare les scénarios avant toute décision." },
      { q: 'Quelle puissance pouvez-vous installer ?', a: "Nos équipes interviennent sur des installations de 0 à 500 kWc. Au-delà, nous étudions le projet au cas par cas." },
    ],
    keywords: ['installateur photovoltaïque entreprise', 'panneaux solaires bâtiment industriel', 'autoconsommation photovoltaïque entreprise'],
    status: 'declare',
  },
  {
    slug: 'ombrieres-photovoltaiques', title: 'Ombrières photovoltaïques', short: 'Parkings solaires et obligation loi APER',
    kicker: 'Parkings', photo: photos.parkingPv, icon: 'roof',
    lead: "Couvrez vos parkings, produisez votre électricité et préparez vos places à la recharge électrique. Les ombrières répondent aussi à l'obligation de solarisation des parcs de stationnement extérieurs de plus de 1 500 m².",
    points: [
      { t: 'Obligation de solarisation', d: "Analyse de votre situation au regard de la loi APER : surface, mode de gestion, échéances et cas d'exonération." },
      { t: 'Structures adaptées', d: "Ombrières simples ou doubles, pré-équipées pour l'IRVE afin de mutualiser les tranchées et le raccordement." },
      { t: 'Recharge intégrée', d: "Les bornes sont alimentées en priorité par la production de l'ombrière." },
      { t: 'Chantier maîtrisé', d: "Phasage pour garder votre parking ouvert pendant les travaux." },
    ],
    deliverables: ['Étude de conformité APER', 'Implantation des structures', 'Étude de sol et fondations', 'Raccordement', 'Mise en service'],
    faq: [
      { q: 'Mon parking est-il concerné ?', a: "Les parcs de stationnement extérieurs de plus de 1 500 m² sont visés, avec des échéances entre 2026 et 2028 et des possibilités de report sous conditions. Nous vérifions votre cas précis." },
      { q: 'Faut-il couvrir tout le parking ?', a: "L'obligation porte sur au moins la moitié de la surface, selon les règles de calcul fixées par décret." },
    ],
    keywords: ['ombrière photovoltaïque parking', 'parking solaire entreprise', 'loi APER parking'],
    status: 'declare',
  },
  {
    slug: 'bornes-recharge-irve', title: 'Bornes de recharge IRVE', short: 'AC, DC, recharge rapide et poids lourds',
    kicker: 'Mobilité électrique', photo: photos.evLot, icon: 'plug',
    lead: "Équipez vos parkings salariés, visiteurs et flottes avec des infrastructures de recharge dimensionnées pour vos usages réels, pilotées et évolutives.",
    points: [
      { t: 'Recharge AC', d: "Parkings salariés, visiteurs et copropriétés : 7 à 22 kW, gestion dynamique de la puissance." },
      { t: 'Recharge rapide DC', d: "Flottes, stations et sites à forte rotation." },
      { t: 'Poids lourds', d: "Infrastructures adaptées aux véhicules utilitaires lourds et aux dépôts logistiques." },
      { t: 'Supervision', d: "Badges, facturation, suivi des consommations et pilotage à distance." },
    ],
    deliverables: ['Audit de puissance disponible', 'Plan de déploiement par phases', 'Installation IRVE', 'Paramétrage supervision', 'Contrat de maintenance'],
    faq: [
      { q: 'Combien de bornes installer ?', a: "Nous partons du nombre de véhicules, de leurs durées de stationnement et de la puissance disponible pour proposer un déploiement par phases." },
      { q: 'Ma puissance électrique est-elle suffisante ?', a: "L'audit de puissance et la gestion dynamique permettent souvent d'éviter une augmentation coûteuse de l'abonnement." },
    ],
    keywords: ['installateur IRVE entreprise', 'borne de recharge parking entreprise', 'borne de recharge flotte automobile'],
    status: 'declare',
  },
  {
    slug: 'autoconsommation-stockage', title: 'Autoconsommation et stockage', short: 'Batteries, pilotage et recharge solaire',
    kicker: 'Énergie pilotée', photo: photos.modernPv, icon: 'battery',
    lead: "Consommez votre propre production au bon moment. Stockage, pilotage des usages et recharge solaire réduisent votre dépendance au réseau aux heures les plus chères.",
    points: [
      { t: 'Analyse de la courbe de charge', d: "Lecture de vos consommations pour identifier la part autoconsommable." },
      { t: 'Stockage', d: "Batteries dimensionnées selon vos usages, avec ou sans stockage selon la rentabilité." },
      { t: 'Recharge solaire', d: "Les bornes absorbent le surplus photovoltaïque en priorité." },
      { t: 'Suivi', d: "Tableau de bord de production et de consommation." },
    ],
    deliverables: ['Analyse de courbe de charge', 'Scénarios avec et sans stockage', 'Installation', 'Paramétrage du pilotage'],
    faq: [
      { q: 'Le stockage est-il toujours rentable ?', a: "Non. Il dépend de vos consommations en dehors des heures de production. L'étude compare toujours les deux scénarios." },
    ],
    keywords: ['autoconsommation entreprise', 'stockage énergie entreprise', 'batterie photovoltaïque industrielle'],
    status: 'declare',
  },
  {
    slug: 'maintenance', title: 'Maintenance photovoltaïque et IRVE', short: 'Préventive, corrective et reprise de sites',
    kicker: 'Disponibilité', photo: photos.techPanel, icon: 'wrench',
    lead: "Une installation qui ne produit pas coûte de l'argent. Nos techniciens assurent la maintenance préventive et corrective de vos centrales et de vos bornes, y compris celles posées par d'autres installateurs.",
    points: [
      { t: 'Maintenance préventive', d: "Contrôles électriques, thermographie, serrages, nettoyage et rapport annuel." },
      { t: 'Maintenance corrective', d: "Diagnostic, remplacement d'onduleurs, de modules et de composants de bornes." },
      { t: 'Reprise de sites', d: "Audit et remise en état d'installations réalisées par un tiers." },
      { t: 'Moyens propres', d: "Habilitations BT/HT, travaux en hauteur, nacelle et chariot télescopique." },
    ],
    deliverables: ['Audit initial', 'Plan de maintenance', 'Rapports d\'intervention', 'Suivi de performance'],
    faq: [
      { q: 'Intervenez-vous sur une installation que vous n\'avez pas posée ?', a: "Oui, après un audit initial de l'installation." },
    ],
    keywords: ['maintenance photovoltaïque', 'contrat maintenance panneaux solaires', 'maintenance borne de recharge'],
    status: 'declare',
  },
]

export type Sector = { slug: string; title: string; icon: IconName; photo: string; pitch: string; needs: string[]; solutions: string[] }
export const sectors: Sector[] = [
  { slug: 'industrie-logistique', title: 'Industrie et logistique', icon: 'factory', photo: photos.warehouseComplex,
    pitch: "Vos grandes toitures et vos consommations de journée sont un gisement. Produisez sur site, rechargez vos véhicules et stabilisez vos coûts énergétiques.",
    needs: ['Maîtrise des coûts énergétiques', 'Continuité de service', 'Recharge des véhicules de flotte et des poids lourds', 'Obligations de solarisation des bâtiments'],
    solutions: ['photovoltaique-entreprises', 'bornes-recharge-irve', 'maintenance'] },
  { slug: 'agriculture', title: 'Agriculture et viticulture', icon: 'tractor', photo: photos.warehouseFields,
    pitch: "Hangars, bâtiments d'élevage, chais : valorisez vos toitures agricoles et sécurisez une partie de votre consommation.",
    needs: ['Valorisation des toitures de hangars', 'Consommation des chambres froides et des chais', 'Recharge des engins électriques'],
    solutions: ['photovoltaique-entreprises', 'autoconsommation-stockage', 'maintenance'] },
  { slug: 'collectivites', title: 'Collectivités', icon: 'city', photo: photos.modernPv,
    pitch: "Bâtiments publics, parkings, ateliers municipaux : accompagnez la transition de votre territoire avec des projets dimensionnés et documentés.",
    needs: ['Solarisation des parkings publics', 'Recharge ouverte au public', 'Maîtrise des dépenses énergétiques des bâtiments'],
    solutions: ['ombrieres-photovoltaiques', 'bornes-recharge-irve', 'photovoltaique-entreprises'] },
  { slug: 'commerce-distribution', title: 'Commerce et distribution', icon: 'cart', photo: photos.parkingPv,
    pitch: "Parkings clients et toitures commerciales : produisez, répondez à la loi APER et proposez la recharge à vos clients.",
    needs: ['Obligation de solarisation des parkings', 'Recharge clients', 'Froid commercial énergivore'],
    solutions: ['ombrieres-photovoltaiques', 'bornes-recharge-irve', 'autoconsommation-stockage'] },
  { slug: 'tertiaire', title: 'Tertiaire et bureaux', icon: 'building', photo: photos.officePv,
    pitch: "Recharge des collaborateurs, production en toiture et pilotage : des bâtiments plus sobres et plus attractifs.",
    needs: ['Recharge des salariés', 'Valorisation immobilière', 'Pilotage des consommations'],
    solutions: ['bornes-recharge-irve', 'photovoltaique-entreprises', 'maintenance'] },
  { slug: 'flottes-transport', title: 'Flottes et transport', icon: 'truck', photo: photos.evWhite,
    pitch: "Électrifiez votre flotte sans surprise : audit des usages, recharge au dépôt, recharge rapide et poids lourds.",
    needs: ['Disponibilité des véhicules', 'Dimensionnement de la puissance', 'Recharge poids lourds'],
    solutions: ['bornes-recharge-irve', 'autoconsommation-stockage', 'maintenance'] },
]

// Périmètre : "declare" = départements publiés par l'entreprise ; "cible" = périmètre du cahier des charges, à confirmer.
export type Dept = { code: string; slug: string; name: string; region: string; status: 'declare' | 'cible' | 'option'; page?: boolean }
export const depts: Dept[] = [
  { code: '89', slug: 'yonne-89', name: 'Yonne', region: 'Bourgogne-Franche-Comté', status: 'declare', page: true },
  { code: '10', slug: 'aube-10', name: 'Aube', region: 'Grand Est', status: 'declare', page: true },
  { code: '21', slug: 'cote-d-or-21', name: "Côte-d'Or", region: 'Bourgogne-Franche-Comté', status: 'declare' },
  { code: '45', slug: 'loiret-45', name: 'Loiret', region: 'Centre-Val de Loire', status: 'declare', page: true },
  { code: '77', slug: 'seine-et-marne-77', name: 'Seine-et-Marne', region: 'Île-de-France', status: 'declare', page: true },
  { code: '58', slug: 'nievre-58', name: 'Nièvre', region: 'Bourgogne-Franche-Comté', status: 'cible' },
  { code: '75', slug: 'paris-75', name: 'Paris', region: 'Île-de-France', status: 'cible' },
  { code: '78', slug: 'yvelines-78', name: 'Yvelines', region: 'Île-de-France', status: 'cible' },
  { code: '91', slug: 'essonne-91', name: 'Essonne', region: 'Île-de-France', status: 'cible' },
  { code: '92', slug: 'hauts-de-seine-92', name: 'Hauts-de-Seine', region: 'Île-de-France', status: 'cible' },
  { code: '93', slug: 'seine-saint-denis-93', name: 'Seine-Saint-Denis', region: 'Île-de-France', status: 'cible' },
  { code: '94', slug: 'val-de-marne-94', name: 'Val-de-Marne', region: 'Île-de-France', status: 'cible' },
  { code: '95', slug: 'val-d-oise-95', name: "Val-d'Oise", region: 'Île-de-France', status: 'cible' },
  { code: '51', slug: 'marne-51', name: 'Marne', region: 'Grand Est', status: 'option' },
]

export type City = { name: string; slug: string; dept: string; lat: number; lon: number; hub?: string; page?: boolean }
export const cities: City[] = [
  { name: 'Sens', slug: 'sens', dept: '89', lat: 48.197, lon: 3.283, hub: 'Siège · zones d\'activités du Sénonais', page: true },
  { name: 'Auxerre', slug: 'auxerre', dept: '89', lat: 47.798, lon: 3.567, hub: 'Préfecture · pôle tertiaire et industriel', page: true },
  { name: 'Joigny', slug: 'joigny', dept: '89', lat: 47.982, lon: 3.397 },
  { name: 'Migennes', slug: 'migennes', dept: '89', lat: 47.965, lon: 3.518, hub: 'Nœud ferroviaire et logistique' },
  { name: 'Saint-Florentin', slug: 'saint-florentin', dept: '89', lat: 48.0, lon: 3.727 },
  { name: 'Tonnerre', slug: 'tonnerre', dept: '89', lat: 47.856, lon: 3.973 },
  { name: 'Avallon', slug: 'avallon', dept: '89', lat: 47.49, lon: 3.908 },
  { name: 'Chablis', slug: 'chablis', dept: '89', lat: 47.814, lon: 3.798, hub: 'Viticulture' },
  { name: 'Troyes', slug: 'troyes', dept: '10', lat: 48.297, lon: 4.074, hub: 'Agglomération industrielle et logistique' },
  { name: 'Romilly-sur-Seine', slug: 'romilly-sur-seine', dept: '10', lat: 48.516, lon: 3.727 },
  { name: 'Nogent-sur-Seine', slug: 'nogent-sur-seine', dept: '10', lat: 48.493, lon: 3.502 },
  { name: 'Dijon', slug: 'dijon', dept: '21', lat: 47.322, lon: 5.041 },
  { name: 'Montbard', slug: 'montbard', dept: '21', lat: 47.623, lon: 4.338 },
  { name: 'Beaune', slug: 'beaune', dept: '21', lat: 47.025, lon: 4.837 },
  { name: 'Orléans', slug: 'orleans', dept: '45', lat: 47.902, lon: 1.909 },
  { name: 'Montargis', slug: 'montargis', dept: '45', lat: 47.997, lon: 2.733 },
  { name: 'Gien', slug: 'gien', dept: '45', lat: 47.689, lon: 2.63 },
  { name: 'Pithiviers', slug: 'pithiviers', dept: '45', lat: 48.172, lon: 2.252 },
  { name: 'Melun', slug: 'melun', dept: '77', lat: 48.539, lon: 2.661 },
  { name: 'Montereau-Fault-Yonne', slug: 'montereau', dept: '77', lat: 48.385, lon: 2.951 },
  { name: 'Fontainebleau', slug: 'fontainebleau', dept: '77', lat: 48.405, lon: 2.7 },
  { name: 'Provins', slug: 'provins', dept: '77', lat: 48.56, lon: 3.299 },
  { name: 'Nemours', slug: 'nemours', dept: '77', lat: 48.267, lon: 2.697 },
  { name: 'Meaux', slug: 'meaux', dept: '77', lat: 48.96, lon: 2.879 },
  { name: 'Nevers', slug: 'nevers', dept: '58', lat: 46.99, lon: 3.159 },
  { name: 'Cosne-Cours-sur-Loire', slug: 'cosne', dept: '58', lat: 47.411, lon: 2.925 },
  { name: 'Clamecy', slug: 'clamecy', dept: '58', lat: 47.46, lon: 3.52 },
  { name: 'Paris', slug: 'paris', dept: '75', lat: 48.857, lon: 2.352 },
  { name: 'Versailles', slug: 'versailles', dept: '78', lat: 48.804, lon: 2.13 },
  { name: 'Trappes', slug: 'trappes', dept: '78', lat: 48.776, lon: 2.0 },
  { name: 'Évry-Courcouronnes', slug: 'evry', dept: '91', lat: 48.629, lon: 2.441 },
  { name: 'Massy', slug: 'massy', dept: '91', lat: 48.73, lon: 2.27 },
  { name: 'Nanterre', slug: 'nanterre', dept: '92', lat: 48.892, lon: 2.207 },
  { name: 'Saint-Denis', slug: 'saint-denis', dept: '93', lat: 48.936, lon: 2.357 },
  { name: 'Rungis', slug: 'rungis', dept: '94', lat: 48.747, lon: 2.35, hub: 'Marché international · logistique' },
  { name: 'Cergy', slug: 'cergy', dept: '95', lat: 49.036, lon: 2.076 },
  { name: 'Roissy', slug: 'roissy', dept: '95', lat: 49.003, lon: 2.517, hub: 'Plateforme aéroportuaire et logistique' },
  { name: 'Reims', slug: 'reims', dept: '51', lat: 49.258, lon: 4.032 },
]

export const SENS = { lat: 48.197, lon: 3.283 }
export const distKm = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
  const R = 6371, r = Math.PI / 180
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2
  return Math.round(2 * R * Math.asin(Math.sqrt(h)))
}

// Contenus locaux réellement différenciés pour les pages démonstratives
export const deptContent: Record<string, { intro: string; economy: string[]; focus: string[] }> = {
  '89': {
    intro: "Implantée à Sens, SolarCharge accompagne les entreprises, exploitations agricoles et collectivités de tout l'Yonne, du Sénonais à l'Avallonnais.",
    economy: ["Axe A5 / A19 et zones d'activités du Sénonais", "Nœud ferroviaire et logistique de Migennes", "Pôle tertiaire et industriel d'Auxerre", "Viticulture du Chablisien et du Tonnerrois", "Grandes exploitations céréalières et hangars agricoles"],
    focus: ['Toitures logistiques et industrielles', 'Hangars agricoles et chais', 'Parkings de zones commerciales soumis à la loi APER', 'Recharge des flottes de PME'],
  },
  '77': {
    intro: "La Seine-et-Marne concentre de grands sites logistiques et industriels à moins d'une heure de Sens, via Montereau et Melun.",
    economy: ["Plateformes logistiques du sud seine-et-marnais", "Zones d'activités de Montereau-Fault-Yonne et de Melun", "Grandes surfaces agricoles de la Brie et du Gâtinais"],
    focus: ['Entrepôts et plateformes logistiques', 'Électrification des flottes de livraison', 'Ombrières de parkings commerciaux'],
  },
  '10': {
    intro: "De Troyes à Nogent-sur-Seine, l'Aube associe industrie, logistique et grandes cultures : un territoire voisin de Sens où les toitures professionnelles sont nombreuses.",
    economy: ["Agglomération troyenne et ses zones industrielles", "Vallée de la Seine : Romilly, Nogent-sur-Seine", "Coopératives et silos agricoles"],
    focus: ['Toitures industrielles et agricoles', 'Bornes de recharge pour sites tertiaires', 'Maintenance de parcs existants'],
  },
  '45': {
    intro: "Dans le Loiret, de Montargis à Orléans, SolarCharge intervient sur les sites industriels et logistiques de l'axe ligérien et du Gâtinais.",
    economy: ["Pôle logistique de l'Orléanais", "Bassin industriel montargois", "Zones d'activités de Gien et Pithiviers"],
    focus: ['Centrales en toiture de grande surface', 'IRVE pour dépôts et flottes', 'Autoconsommation industrielle'],
  },
}

export const cityContent: Record<string, { intro: string; zones: string[]; faq: { q: string; a: string }[] }> = {
  sens: {
    intro: "Notre siège est à Sens. Nos équipes interviennent rapidement sur les sites professionnels du Sénonais pour les études, les installations et la maintenance.",
    zones: ["Zones d'activités du Sénonais", 'Parcs commerciaux en entrée de ville', 'Exploitations agricoles du Gâtinais et du Pays d\'Othe'],
    faq: [
      { q: 'Proposez-vous une visite de site à Sens ?', a: "Oui. Le Sénonais est notre territoire d'origine : une visite technique est la première étape de chaque étude." },
      { q: 'Intervenez-vous sur des installations existantes ?', a: "Oui, y compris sur des centrales et bornes posées par d'autres installateurs, après audit." },
    ],
  },
  auxerre: {
    intro: "À Auxerre, nous accompagnons les sites tertiaires, industriels et publics de l'agglomération auxerroise, à moins d'une heure de notre siège.",
    zones: ['Zones industrielles et artisanales de l\'Auxerrois', 'Sites tertiaires et administratifs', 'Parkings publics et commerciaux'],
    faq: [
      { q: 'Quel délai pour une première visite à Auxerre ?', a: "À définir avec SolarCharge (donnée commerciale à valider)." },
    ],
  },
}
