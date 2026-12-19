import { mediaUrl } from '@/lib/media'

export const files: Record<string,string> = {
  'face': 'greffe-cheveux-avant-vue-face.webp',
  'trois-quarts': 'greffe-cheveux-tempes-trois-quarts.webp',
  'profil': 'greffe-cheveux-zone-donneuse-profil.webp',
  'dessus': 'greffe-cheveux-zone-frontale-dessus.webp',
  'j1': 'greffe-cheveux-lendemain-implantation.webp',
  'm1': 'greffe-cheveux-un-mois.webp',
  'm4': 'greffe-cheveux-repousse-quatre-mois.webp',
  'm12': 'greffe-cheveux-simulation-douze-mois.webp',
  'forceps': 'pince-implantation-greffons.webp',
  'choi': 'stylo-implanteur-choi.webp',
  'punch': 'punch-prelevement-fue.webp',
  'implantation': 'implantation-follicule-coupe-3d.webp',
  'repousse': 'repousse-cheveu-bulbe-coupe-3d.webp',
  'etape-1': 'zone-donneuse-arriere-crane.webp',
  'etape-2': 'zone-implantation-tempes.webp',
  'accueil-villa': 'accueil-la-villa-esthetique-toulouse.webp',
}
export const hairImage = (key:string) => mediaUrl('/greffe/' + files[key])
