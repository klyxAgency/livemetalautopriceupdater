import { APP, ORG, PLANS, FEATURES, VIDEOS, type QA } from '../data/site';

export const abs = (site: URL | undefined, path: string) => new URL(path, site).href;

export function baseGraph(site: URL | undefined) {
  const root = abs(site, '/');
  return [
    {
      '@type': 'Organization',
      '@id': `${root}#org`,
      name: ORG.name,
      url: ORG.url,
      email: ORG.email,
      telephone: ORG.phone,
      alternateName: 'KLYX Agency',
      description: 'Shopify development and SEO agency in Dehradun, India. Builds and supports the Live Metal Auto Price Updater Shopify app.',
      logo: { '@type': 'ImageObject', '@id': `${root}#logo`, url: abs(site, '/klyx-logo.png'), contentUrl: abs(site, '/klyx-logo.png'), width: 512, height: 512, caption: 'KLYX logo' },
      image: { '@id': `${root}#logo` },
      subjectOf: { '@type': 'AboutPage', url: abs(site, '/about/') },
      address: { '@type': 'PostalAddress', addressLocality: 'Dehradun', addressRegion: 'Uttarakhand', addressCountry: 'IN' },
      sameAs: ORG.sameAs,
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: ORG.email, telephone: ORG.phone, availableLanguage: ['English', 'Hindi'] },
    },
    {
      '@type': 'WebSite',
      '@id': `${root}#website`,
      url: root,
      name: APP.name,
      alternateName: APP.alternateNames,
      description: APP.tagline,
      inLanguage: 'en',
      publisher: { '@id': `${root}#org` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${root}#app`,
      name: APP.name,
      alternateName: APP.alternateNames,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Shopify jewellery pricing app',
      operatingSystem: 'Web, Shopify',
      url: root,
      installUrl: APP.installUrl,
      image: abs(site, '/icons/icon-512.png'),
      screenshot: abs(site, '/og/default.png'),
      description: APP.description,
      featureList: FEATURES.map((f) => f.title),
      softwareHelp: abs(site, '/how-it-works/'),
      releaseNotes: abs(site, '/changelog/'),
      offers: PLANS.map((p) => ({
        '@type': 'Offer',
        name: p.name,
        price: p.price,
        priceCurrency: 'USD',
        url: abs(site, '/pricing/'),
        availability: 'https://schema.org/InStock',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', billingDuration: 'P1M', unitText: 'MONTH' },
        eligibleDuration: { '@type': 'QuantitativeValue', value: APP.trialDays, unitCode: 'DAY' },
      })),
      publisher: { '@id': `${root}#org` },
      author: { '@id': `${root}#org` },
    },
  ];
}

export const faqSchema = (items: QA[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

export const videoSchema = (site: URL | undefined, v = VIDEOS[0]) => ({
  '@type': 'VideoObject',
  name: v.title,
  description: v.description,
  thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
  uploadDate: v.uploadDate,
  duration: v.duration,
  inLanguage: v.lang,
  embedUrl: `https://www.youtube.com/embed/${v.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
  publisher: { '@id': `${abs(site, '/')}#org` },
  about: { '@id': `${abs(site, '/')}#app` },
});

export const allVideosSchema = (site: URL | undefined) => VIDEOS.map((v) => videoSchema(site, v));

export const howToSchema = (name: string, description: string, steps: { title: string; text: string }[], totalTime = 'PT15M') => ({
  '@type': 'HowTo',
  name,
  description,
  totalTime,
  tool: [{ '@type': 'HowToTool', name: 'Shopify store' }, { '@type': 'HowToTool', name: APP.name }],
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
});
