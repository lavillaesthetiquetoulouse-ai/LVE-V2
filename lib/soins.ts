export type Soin = { name: string; file: string; alt: string; description: string; original?: boolean }

export const soins: Record<string, Soin> = {
  'injection-radiesse': {
    name: 'Radiesse', file: 'injection-radiesse-contour-machoire.webp',
    alt: 'Repérage du contour de la mâchoire avant une injection de Radiesse',
    description: 'Découvrez comment se prépare une injection de Radiesse à Toulouse. Zones du visage, stimulation du collagène et bilan avec le Dr Nadine Baron.',
  },
  'injection-acide-hyaluronique': {
    name: 'Injection d’acide hyaluronique', file: 'injection-acide-hyaluronique-sillon-nasogenien.webp',
    alt: 'Seringue fine près du sillon entre le nez et la joue',
    description: 'Injections d’acide hyaluronique à Toulouse Lardenne. Découvrez les zones à traiter, le déroulement de la séance et les précautions à prendre.',
  },
  'injection-polynucleotides': {
    name: 'Polynucléotides', file: 'polynucleotides-examen-contour-oeil.webp',
    alt: 'Examen de la peau sous l’œil avant un soin aux polynucléotides',
    description: 'Polynucléotides à Toulouse pour la qualité de la peau et le contour des yeux. Indications, déroulement et bilan personnalisé à La Villa Esthétique.',
  },
  'injection-exosomes': {
    name: 'Exosomes', file: 'flacons-soin-exosomes.webp',
    alt: 'Flacons de sérum pour illustrer la consultation sur les exosomes',
    description: 'Vous vous interrogez sur les exosomes en médecine esthétique à Toulouse ? Retrouvez les principes du soin et les questions à poser en consultation.',
  },
  'injection-sculptra': {
    name: 'Sculptra', file: 'sculptra-evaluation-volumes-visage.webp',
    alt: 'Évaluation des volumes de la pommette et de la tempe avant un soin Sculptra',
    description: 'Sculptra à Toulouse. Comprendre la stimulation du collagène, les zones du visage concernées et la progression des effets au fil des séances.',
  },
  'morpheus-8': {
    name: 'Morpheus 8', file: 'morpheus-8-radiofrequence-visage.webp',
    alt: 'Embout de radiofréquence fractionnée appliqué sur la joue',
    description: 'Morpheus 8 à Toulouse. Le Dr Nadine Baron présente le microneedling par radiofréquence, ses indications pour le visage et le corps et ses suites.',
  },
  'hifu-focus-dual': {
    name: 'Ultrasons HIFU Focus Dual', file: 'hifu-focus-dual-ovale-visage.webp',
    alt: 'Applicateur à ultrasons focalisés au niveau de l’ovale du visage',
    description: 'Ultrasons focalisés HIFU à Toulouse. Découvrez les zones du visage et du cou concernées, le déroulement du soin et le suivi proposé à Lardenne.',
  },
  'detatouage': {
    name: 'Détatouage laser', file: 'detatouage-laser-toulouse.webp', original: true,
    alt: 'Séance de détatouage laser sur un motif de l’épaule',
    description: 'Détatouage laser à Toulouse Lardenne. Pigments, espacement des séances et précautions à discuter lors du bilan avec le Dr Nadine Baron.',
  },
  'hydrafacial': {
    name: 'HydraFacial', file: 'hydrafacial-nettoyage-peau.webp',
    alt: 'Embout d’hydradermabrasion au contact de la joue pendant un soin du visage',
    description: 'HydraFacial à Toulouse. Découvrez les étapes du nettoyage, de l’exfoliation et de l’hydratation de la peau à La Villa Esthétique.',
  },
  'cryolipolyse': {
    name: 'Cryolipolyse', file: 'salle-cryolipolyse-toulouse-lardenne.webp', original: true,
    alt: 'Salle de cryolipolyse de La Villa Esthétique à Toulouse Lardenne',
    description: 'Cryolipolyse à Toulouse pour les amas graisseux localisés. Zones concernées, principe du traitement par le froid et bilan avec le Dr Nadine Baron.',
  },
  'cristal-fit': {
    name: 'Cristal Fit', file: 'appareil-cristal-fit-toulouse.webp', original: true,
    alt: 'Appareil Cristal Fit et table de soin du cabinet à Toulouse',
    description: 'Cristal Fit à Toulouse. À quoi sert la stimulation musculaire, quelles zones peut-on cibler et comment se déroule une séance à La Villa Esthétique ?',
  },
  'epilation-clarity-2': {
    name: 'Épilation laser Clarity II', file: 'epilation-laser-clarity-2-jambe.webp',
    alt: 'Pièce à main du laser au-dessus de la jambe pour une séance d’épilation',
    description: 'Épilation laser Clarity II à Toulouse. Préparation de la peau, phototype, zones du visage et du corps et rythme des séances à Lardenne.',
  },
  'epilation-apilus': {
    name: 'Épilation électrique Apilus', file: 'epilation-electrique-apilus-menton.webp',
    alt: 'Fine sonde d’électrolyse placée près d’un poil du menton',
    description: 'Épilation électrique Apilus à Toulouse, notamment pour les poils clairs. Découvrez le principe de l’électrolyse et le déroulement des séances.',
  },
  'lumiere-pulsee-lumecca': {
    name: 'Lumière pulsée Lumecca', file: 'lumiere-pulsee-lumecca-taches-visage.webp',
    alt: 'Applicateur de lumière pulsée sur une joue avec protection oculaire',
    description: 'Lumière pulsée Lumecca à Toulouse. Comprendre les indications pour les taches pigmentaires et rougeurs et les précautions liées au soleil.',
  },
  'laser-co2-deka': {
    name: 'Laser CO₂ fractionné DEKA', file: 'laser-co2-fractionne-deka-visage.webp',
    alt: 'Pièce à main du laser CO₂ près du visage, yeux protégés par des coques',
    description: 'Laser CO₂ fractionné à Toulouse. Texture cutanée, rides et cicatrices, préparation au traitement et suites à prévoir avec le Dr Nadine Baron.',
  },
  'peelings-medicaux': {
    name: 'Peeling médical', file: 'peeling-medical-application-visage.webp',
    alt: 'Application au pinceau d’un peeling sur la joue',
    description: 'Peeling médical à Toulouse. Découvrez le choix du peeling selon votre peau, le déroulement du soin et la protection solaire après la séance.',
  },
  'echographie': {
    name: 'Échographie esthétique', file: 'echographie-esthetique-visage.webp',
    alt: 'Sonde d’échographie appliquée sur la joue et image de contrôle à l’écran',
    description: 'Échographie du visage en médecine esthétique à Toulouse. Comment cet examen aide à repérer les structures sous la peau et à préparer un traitement.',
  },
  'injection-levres': {
    name: 'Injection des lèvres', file: 'injection-levres-acide-hyaluronique.webp',
    alt: 'Préparation d’une injection d’acide hyaluronique sur le contour des lèvres',
    description: 'Injection des lèvres à l’acide hyaluronique à Toulouse. Contour, volume, suites et consultation avec le Dr Nadine Baron à La Villa Esthétique.',
  },
  'epilation-laser-aisselles': {
    name: 'Épilation laser des aisselles', file: 'epilation-laser-aisselles-protection-oculaire.webp',
    alt: 'Mise en place des lunettes de protection avant l’épilation laser des aisselles',
    description: 'Épilation laser des aisselles à Toulouse Lardenne. Préparation, précautions, déroulement de la séance et consultation personnalisée.',
  },
}
