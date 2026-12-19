import { hairImage } from './images'
// The order also matches the eight 93 × 93 depth maps in reliefs.bin.
export const views = [
  { id: 'face', label: 'Face', alt: 'Vue de face avant la greffe, ligne frontale dégarnie' },
  { id: 'trois-quarts', label: 'Trois quarts', alt: 'Vue de trois quarts montrant le recul des tempes' },
  { id: 'profil', label: 'Profil', alt: 'Profil avant la greffe, contour de la tempe et côté du crâne' },
  { id: 'dessus', label: 'Dessus', alt: 'Vue du dessus montrant la zone frontale clairsemée' },
  { id: 'j1', label: 'J1', alt: 'Le lendemain de la greffe, cheveux rasés et petits points sur le front' },
  { id: 'm1', label: '1 mois', alt: 'À un mois, la ligne frontale reste dégarnie' },
  { id: 'm4', label: '4 mois', alt: 'À quatre mois, repousse partielle aux tempes' },
  { id: 'm12', label: '12 mois', alt: 'À douze mois, exemple de chevelure plus dense et ondulée' },
] as const

export const followUp = views.slice(4)
export const portrait = (view: {id:string}) => hairImage(view.id)
