import { site } from './seo'
import { soins } from './soins'

function links(slugs: string[]) {
  return slugs.map(slug => `- [${soins[slug].name}](${site}/actes/${slug}/)`).join('\n')
}

export function directory() {
  const body = `# La Villa Esthétique à Toulouse

> Cabinet de médecine esthétique du Dr Nadine Baron, quartier Lardenne, 286 avenue de Lardenne, 31100 Toulouse, France. Téléphone +33 5 62 14 04 10. Accueil du lundi au vendredi de 8 h à 19 h.

## Le cabinet

- [La Villa Esthétique](${site}/)
- [Parcours du Dr Nadine Baron](${site}/a-propos/)
- [Visite du cabinet](${site}/la-villa-esthetique/)
- [Presse et publications](${site}/on-parle-de-nous/)
- [Rendez-vous, horaires et accès](${site}/contact/)

## Cheveux

- [Greffe de cheveux à Toulouse](${site}/greffe-cheveux-toulouse/) — Bilan capillaire, prélèvement FUE avec le système Devroye, implantation à la pince ou au stylo de Choi, suivi et devis. Les simulations illustrent une évolution possible.

## Visage et qualité de peau

${links(['injection-acide-hyaluronique', 'injection-levres', 'injection-radiesse', 'injection-sculptra', 'injection-polynucleotides', 'injection-exosomes', 'echographie', 'hydrafacial', 'peelings-medicaux', 'morpheus-8', 'hifu-focus-dual'])}

## Épilation, lasers et lumière pulsée

- [Docteur Laser](${site}/docteur-laser/)
${links(['epilation-clarity-2', 'epilation-laser-aisselles', 'epilation-apilus', 'detatouage', 'lumiere-pulsee-lumecca', 'laser-co2-deka'])}

## Silhouette

${links(['cryolipolyse', 'cristal-fit'])}

## Documentation

- [Catalogue des soins](${site}/actes/)
- [Articles classés par thème](${site}/blog/)
- [Flux RSS](${site}/blog/feed.xml)
- [Plan du site](${site}/sitemap.xml)
- [Plan des articles publiés](${site}/blog/sitemap.xml)
- [Plan des illustrations](${site}/sitemap-images.xml)

Les informations médicales sont générales. L’indication, les risques et le devis se discutent en consultation.
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
