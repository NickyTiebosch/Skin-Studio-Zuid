/** @type {import('next').NextConfig} */
const nextConfig = {
  // `images.unoptimized` en `typescript.ignoreBuildErrors` stonden hier eerder
  // allebei aan. Het eerste was een workaround voor Netlify, waar de
  // beeldoptimalisatie van Next.js per request opnieuw draaide zonder caching;
  // op Vercel wordt dat door het platform afgehandeld en is de workaround niet
  // alleen overbodig maar schadelijk — alles ging op volle grootte de lijn over.
  // Het tweede verborg type-fouten in een project dat op `strict: true` staat.

  // `experimental.viewTransition` stond hier voor de paginaovergangen. Sinds
  // Next.js 16.3 werken die zonder instelling en bestaat de vlag niet meer;
  // zie components/paginaovergang.tsx.
}

export default nextConfig
