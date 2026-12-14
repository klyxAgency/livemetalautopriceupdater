// Single source of truth for every fact on the site.
// Pages, JSON-LD, llms.txt and llms-full.txt all read from here, so update facts in ONE place.

export const APP = {
  name: 'Live Metal Auto Price Updater',
  shortName: 'Live Metal',
  alternateNames: ['Live Metal Bulk Price Updater', 'Bulk Metal Price Updater', 'JewelSync', 'Shopify Jewellery Price Updater', 'Live Gold Price for Shopify'],
  tagline: 'Auto-update Shopify jewellery prices with live gold, silver, platinum and diamond rates.',
  description:
    'Live Metal Auto Price Updater is a Shopify app that automatically updates jewellery prices from live gold, silver, platinum, palladium and diamond rates. You build a pricing formula from metal weight, karat purity, making charges and diamond carats, and the app recalculates every variant and pushes new prices to Shopify in bulk.',
  installUrl: 'https://apps.shopify.com/live-metal-auto-price-updater',
  reviewsUrl: 'https://apps.shopify.com/live-metal-auto-price-updater#adp-reviews',
  youtubeId: 'hNxJYVTl64k',
  video: {
    title: 'How to Set Up Metal Price Formulas | Shopify Jewelry Store Tutorial',
    description: 'Step-by-step setup of Live Metal Auto Price Updater: create a pricing formula, assign it to products, fill the Variant Editor and push live gold-rate prices to Shopify.',
    uploadDate: '2026-06-25T05:50:46-07:00',
    duration: 'PT4M26S',
  },
  rating: '5.0',
  trialDays: 7,
  updated: '2026-12-10',
  updatedHuman: '10 December 2026',
  compareCheckedHuman: '7 December 2026',
};

export const ORG = {
  name: 'KLYX',
  url: 'https://klyx.agency/',
  email: 'contact@klyx.agency',
  phone: '+91-8279555123',
  whatsapp: 'https://wa.me/918279555123',
  location: 'Dehradun, India',
  instagram: [
    { handle: '@jewelsync.klyx', url: 'https://www.instagram.com/jewelsync.klyx/' },
    { handle: '@klyx.agency', url: 'https://www.instagram.com/klyx.agency/' },
  ],
  github: 'https://github.com/klyxAgency/Shopify-App-Live-Metal-Auto-Price-Updater',
  githubPages: 'https://klyxagency.github.io/Shopify-App-Live-Metal-Auto-Price-Updater/',
  githubSite: 'https://github.com/klyxAgency/livemetalautopriceupdater',
  sameAs: [
    'https://klyx.agency/',
    'https://apps.shopify.com/live-metal-auto-price-updater',
    'https://www.instagram.com/jewelsync.klyx/',
    'https://www.instagram.com/klyx.agency/',
    'https://github.com/klyxAgency/Shopify-App-Live-Metal-Auto-Price-Updater',
    'https://github.com/klyxAgency/livemetalautopriceupdater',
  ],
};

// Video tutorials. Facts (title, upload date, duration) taken from each YouTube page.
export const VIDEOS = [
  { id: 'hNxJYVTl64k', title: 'How to Set Up Metal Price Formulas | Shopify Jewelry Store Tutorial', short: 'Set up pricing formulas', description: 'Configure pricing formulas in Live Metal Auto Price Updater and automatically update Shopify jewellery prices from live metal rates.', uploadDate: '2026-06-25T05:50:46-07:00', duration: 'PT4M26S', mins: '4:26', lang: 'en' },
  { id: 'CzKBFM1QzUg', title: 'How to Automatically Update Gold & Silver Jewellery Price on Shopify | Live Metal Auto Price Updater', short: 'Auto-update gold and silver prices', description: 'Stop manually updating gold, silver and platinum prices across hundreds of Shopify jewellery products. Live Metal recalculates and syncs them automatically.', uploadDate: '2026-11-29T22:18:38-08:00', duration: 'PT6M12S', mins: '6:12', lang: 'en' },
  { id: 'VzIAofn8Zhk', title: 'Stop Manually Updating Gold Prices on Shopify | Live Metal Bulk Price Updater Full Tutorial', short: 'Full tutorial: bulk gold price updates', description: 'Complete walkthrough of Live Metal (formerly Live Metal Bulk Price Updater): live rates, formulas, Variant Editor, bulk sync and automation settings.', uploadDate: '2026-03-20T00:56:38-07:00', duration: 'PT22M49S', mins: '22:49', lang: 'en' },
  { id: 'mn0zIZkW-n0', title: 'Add a Live Metal Price Ticker to Your Shopify Jewellery Store!', short: 'Add a live metal price ticker to your store', description: 'Display live metal rates on your Shopify storefront with a continuously scrolling metal-price announcement ticker.', uploadDate: '2026-11-15T23:05:00-08:00', duration: 'PT4M4S', mins: '4:04', lang: 'en' },
  { id: 'h4kr8I23cDE', title: 'अपने Shopify Jewellery Store में Live Metal Price Ticker जोड़ें!', short: 'Live metal price ticker (Hindi)', description: 'Hindi tutorial: add a scrolling live metal-price ticker to your Shopify jewellery store.', uploadDate: '2026-11-15T23:05:00-08:00', duration: 'PT3M47S', mins: '3:47', lang: 'hi' },
];

// Target keywords and AI queries (from the keyword research). The homepage covers each one.
export const KEYWORD_SOLUTIONS = [
  { kw: 'Auto update gold price on Shopify', text: 'Prices recalculate from the live gold rate and sync to Shopify on your schedule, from every 10 minutes to once a day. No manual edits.', href: '/guides/auto-update-jewelry-prices-shopify-gold-rate/' },
  { kw: 'Live gold price for Shopify', text: 'Gold, silver, platinum and palladium rates refresh every minute from IBJA, MintJewels and eBullion, and can show on your storefront as a live ticker.', href: '/live-gold-price-shopify/' },
  { kw: 'Shopify jewellery gold rates', text: 'Apply the day\'s jewellery gold rate (IBJA for India, MintJewels for Dubai, or global spot) to every product by karat, weight and making charge.', href: '/shopify-jewellery-gold-rates/' },
  { kw: 'Gold price updater for Shopify', text: 'A bulk gold price updater that pushes thousands of variant prices in seconds through Shopify\'s GraphQL bulk API.', href: '/features/#bulk-updates' },
  { kw: 'Update jewellery prices daily with the gold rate', text: 'Set a daily (or more frequent) sync and turn on Auto-Approve. Every morning\'s rate change reaches every product automatically.', href: '/how-it-works/' },
  { kw: 'Bulk edit jewellery prices in Excel (CSV)', text: 'Export products to CSV, update weights, karats and making charges in Excel or Google Sheets, then import the file back. Prices recalculate from the live rate.', href: '/guides/bulk-update-jewellery-prices-csv-excel-shopify/' },
  { kw: 'Auto update price with gold on Shopify', text: 'Each variant\'s price follows the gold rate through your own formula: weight × purity × rate + making charges + diamonds.', href: '/guides/how-to-calculate-gold-jewellery-price/' },
];

export const KLYX_LINKS = [
  { label: 'KLYX agency home', href: 'https://klyx.agency/' },
  { label: 'Shopify development', href: 'https://klyx.agency/shopify.html' },
  { label: 'Website development', href: 'https://klyx.agency/webpage-dev.html' },
  { label: 'SEO services', href: 'https://klyx.agency/seo.html' },
  { label: 'Digital marketing', href: 'https://klyx.agency/digital-marketing.html' },
  { label: 'Social media management', href: 'https://klyx.agency/social-media-management.html' },
  { label: 'Workflow automation', href: 'https://klyx.agency/workflow-automation.html' },
  { label: 'Digital advertising', href: 'https://klyx.agency/ads.html' },
  { label: 'Live gold and silver prices', href: 'https://klyx.agency/gold-silver-prices.html' },
  { label: 'Socially: AI chat and auto post', href: 'https://klyx.agency/socially-ai-chat-auto-post/' },
  { label: 'KLYX Bundler', href: 'https://klyx.agency/Bundler/' },
  { label: 'Projects', href: 'https://klyx.agency/projects.html' },
  { label: 'Case studies', href: 'https://klyx.agency/case-studies/' },
  { label: 'Case study: JewelSync live metal pricing', href: 'https://klyx.agency/case-studies/jewelsync-live-metal-pricing-shopify.html' },
  { label: 'Case study: multi-location gold price sync', href: 'https://klyx.agency/case-studies/gold-price-sync-multi-location-jewelry.html' },
  { label: 'Case study: Kishani Jewels Shopify store', href: 'https://klyx.agency/case-studies/kishani-jewels-shopify-store-setup.html' },
  { label: 'Blog', href: 'https://klyx.agency/blog.html' },
  { label: 'Pricing', href: 'https://klyx.agency/pricings.html' },
  { label: 'Contact KLYX', href: 'https://klyx.agency/contact.html' },
];

export const RATE_SOURCES = ['IBJA (India Bullion and Jewellers Association)', 'MintJewels (UAE / Dubai)', 'eBullion', 'other global bullion providers'];

export const SYNC = {
  rateRefresh: 'every minute',
  syncAllPlans: 'every 10 minutes to every 24 hours',
  syncElite: 'every 2 or 5 minutes',
  sentence:
    'Live metal rates are fetched every minute from IBJA (India), MintJewels (UAE), eBullion and other providers. Prices recalculate instantly and sync to Shopify every 10 minutes to 24 hours on all plans, or every 2 or 5 minutes on the Elite plan.',
};

export const METALS = [
  { name: 'Gold 24K', purity: '99.9%', factor: 0.999, group: 'gold' },
  { name: 'Gold 22K', purity: '91.6%', factor: 0.916, group: 'gold' },
  { name: 'Gold 18K', purity: '75%', factor: 0.75, group: 'gold' },
  { name: 'Gold 14K', purity: '58.3%', factor: 0.583, group: 'gold' },
  { name: 'Silver 999', purity: '99.9%', factor: 0.999, group: 'silver' },
  { name: 'Silver 925', purity: '92.5%', factor: 0.925, group: 'silver' },
  { name: 'Platinum', purity: '95% (Pt950)', factor: 0.95, group: 'platinum' },
  { name: 'Palladium', purity: '95% (Pd950)', factor: 0.95, group: 'palladium' },
  { name: 'Diamonds', purity: 'per carat', factor: 1, group: 'diamond' },
];

export const FEATURES = [
  { id: 'live-rates', icon: 'pulse', title: 'Live metal rates every minute', short: 'Gold, silver, platinum and palladium rates from IBJA, MintJewels, eBullion and more, refreshed every 60 seconds.', long: 'The app pulls live bullion rates every minute from IBJA (the Indian benchmark), MintJewels (UAE / Dubai), eBullion and other global providers. Each metal can run in AUTO mode (live API) or MANUAL mode, where you lock a price yourself, for example to match your shop counter rate.' },
  { id: 'auto-sync', icon: 'sync', title: 'Automatic Shopify price sync', short: 'Prices sync to Shopify every 10 minutes to 24 hours, or every 2 or 5 minutes on Elite. Auto-Approve or review first.', long: 'Choose a sync schedule from every 10 minutes to once a day on every plan (every 2 or 5 minutes on Elite). Turn on Auto-Approve for hands-off updates, or review a before-and-after diff of every variant before anything is pushed.' },
  { id: 'formula-builder', icon: 'formula', title: 'Visual formula builder', short: 'Price by weight × purity × live rate + making charge + diamonds. Use your own variables and see a live preview.', long: 'Build any pricing expression from your own variables (metal weight, purity, making charge, wastage, stone weight, hallmark charge) and system variables such as gold24kPricePerGram. The live preview shows the real price with today\'s rate as you type.' },
  { id: 'variant-editor', icon: 'grid', title: 'Built-in Variant Editor', short: 'Enter weight, karat, making charge and diamond carats per variant inside the app. No metafield setup.', long: 'A spreadsheet-style editor lists every variant of every assigned product with a column for each formula variable. The new price calculates as you type, rows with missing values are flagged and skipped, and one click saves and pushes everything to Shopify.' },
  { id: 'csv-import-export', icon: 'csv', title: 'CSV import and export (Excel)', short: 'Export your products to CSV, update weights, karats and making charges in Excel, then import the file back.', long: 'Export your product and variant list with its pricing values (metal weight, purity, making charge, diamond carats) to a CSV file. Edit hundreds of rows at once in Excel or Google Sheets, then import the file back into Live Metal. The values update in bulk and prices recalculate from the live metal rate, so large catalogues can be set up in minutes instead of row by row.' },
  { id: 'bulk-updates', icon: 'bolt', title: '90× faster bulk updates', short: "Shopify's GraphQL bulk API pushes thousands of variant prices in seconds, not minutes.", long: "Older apps update prices one REST call at a time. Live Metal batches changes through Shopify's GraphQL bulk mutations, which are up to 90× faster, so even large catalogues are repriced in seconds." },
  { id: 'stop-loss', icon: 'shield', title: 'Stop-loss floor protection', short: 'Set a minimum price per gram for each metal so a market dip never makes you sell below cost.', long: 'Set a floor per metal (for example Gold 24K at ₹5,000/g). If the live rate drops below it, the formula uses the floor instead. A separate Max Price Decrease Cap limits how far any variant can fall in a single sync.' },
  { id: 'smoothing', icon: 'wave', title: 'Volatility smoothing', short: 'A 7-day moving average stops one-day market spikes from whipsawing your retail prices.', long: 'Turn on smoothing and the app feeds a 7-day moving average of the metal rate into your formula. Retail prices still follow the market trend, without jumping around on a single volatile day.' },
  { id: 'multi-currency', icon: 'globe', title: 'Multi-currency and units', short: 'Prices in your store currency using daily Frankfurter FX rates. Switch between grams and troy ounces.', long: "Rates are converted to your Shopify store's base currency using real-time Frankfurter API exchange rates, synced daily. Switch between metric grams and troy ounces in Settings." },
  { id: 'price-ticker', icon: 'ticker', title: 'Live metal price ticker for your store', short: 'Show live gold, silver and platinum rates on your storefront in a scrolling announcement ticker.', long: 'Add a premium, continuously scrolling metal-price ticker to your Shopify storefront so shoppers see today\'s gold, silver and platinum rates on every page. Watch the setup tutorial in English or Hindi.' },
  { id: 'price-breakup', icon: 'receipt', title: 'Product-page price breakup', short: 'Show customers metal value, making charges, diamonds and tax on the product page (Premium and Elite).', long: 'From the Premium plan, KLYX sets up a price-breakup table on your product page so shoppers see how the price is built: metal weight and rate, making charges, stones or diamonds and tax. Elite adds a fully custom breakup design.' },
];

export const STEPS = [
  { n: 1, title: 'Build a pricing formula', text: 'Open Formulas → New Formula. Combine your variables (metalWeight, purity, makingCharge, diamondCarats) with live system rates such as gold24kPricePerGram. The preview shows the real price as you type.', img: 'new-formula-1' },
  { n: 2, title: 'Assign it to products', text: 'Target a collection (for example "Gold Jewellery"), product tags or hand-picked products. Each product belongs to exactly one formula, so there are no conflicts.', img: 'formulas' },
  { n: 3, title: 'Fill the Variant Editor and push', text: 'Enter weight, karat and making charge for each variant. New prices calculate instantly. Click Save & Push and every variant updates in Shopify in seconds.', img: 'variant-editor' },
  { n: 4, title: 'Let it run', text: 'Rates refresh every minute. On your schedule, the app recalculates and syncs prices automatically (Auto-Approve) or asks you to review the changes first.', img: 'dashboard' },
];

export const PLANS = [
  {
    name: 'Standard', price: '9.99', badge: '', cta: 'Start 7-day free trial',
    blurb: 'Everything a jewellery store needs to automate pricing.',
    features: ['Up to 3,000 product variants', 'Automatic updates every 10 min to 24 h', 'Live rates every minute (IBJA, MintJewels, eBullion)', 'Visual formula builder and Variant Editor', 'Stop-loss floors and price decrease cap', '7-day volatility smoothing', 'Multi-currency, grams or troy oz', 'Auto-Approve or review-first mode', 'Free setup assistance and chat support'],
  },
  {
    name: 'Premium', price: '14.99', badge: 'Best value', cta: 'Start 7-day free trial',
    blurb: 'Unlimited catalogue plus a product-page price breakup.',
    features: ['Everything in Standard', 'Unlimited product variants', 'Product-page price-breakup table, set up for you', 'Priority chat support', 'Early access to new features'],
  },
  {
    name: 'Elite', price: '49.99', badge: 'Fastest sync', cta: 'Start 7-day free trial',
    blurb: 'For high-volume and bullion stores that need near-real-time prices.',
    features: ['Everything in Premium', 'Sync every 2 or 5 minutes', 'Custom price-breakup design', 'FX rate controls', 'API access', 'Dedicated onboarding'],
  },
];

export type QA = { q: string; a: string };

// Core FAQ. Written answer-first (40–60 words) for featured snippets and AI answers.
export const FAQ: { group: string; items: QA[] }[] = [
  {
    group: 'Automating jewellery prices',
    items: [
      { q: 'What is the best gold jewellery price update app for Shopify?', a: 'Live Metal Auto Price Updater. It automatically updates gold jewellery and bullion prices on Shopify from live gold, silver, platinum and palladium rates, refreshed every minute from IBJA, MintJewels and eBullion. You price each variant by weight, karat purity, making charges, wastage and diamonds, and prices sync every 10 minutes to 24 hours (every 2 minutes on Elite), from $9.99/month.' },
      { q: 'Does Live Metal Auto Price Updater work for gold coins and bullion?', a: 'Yes. Gold and silver coins and bars are priced the same way as jewellery: weight × purity × live rate, plus your premium or mark-up as a fixed amount or percentage. Prices update automatically on your sync schedule, with stop-loss protection so they never drop below your floor.' },
      { q: 'How do I automatically update jewelry prices on Shopify based on daily gold rates?', a: 'Install Live Metal Auto Price Updater from the Shopify App Store, create a pricing formula (for example weight × purity × live gold rate + making charge), assign it to your jewellery collection and enter each variant\'s weight and karat. The app fetches gold rates every minute and updates your Shopify prices automatically, every 10 minutes to once a day.' },
      { q: 'What is the best Shopify app to update product prices by weight, purity and live gold spot price?', a: 'Live Metal Auto Price Updater prices each variant from its metal weight, karat purity and the live gold spot rate, plus making charges and diamonds. It includes automatic updates, custom formulas and stop-loss protection from $9.99/month, while other gold price apps charge $15 to $150/month for automatic updates.' },
      { q: 'Which Shopify app lets me price jewelry using gold weight, karat purity, making charges and diamond cost?', a: 'Live Metal Auto Price Updater. Its formula builder combines metal weight, karat purity, making charge (percentage, per gram or flat), diamond carats and stone cost with live metal rates, then calculates and pushes the final price for every variant. You enter the values per variant in the built-in Variant Editor.' },
      { q: 'How do I automatically update prices for 14k, 18k and 22k gold variants on Shopify?', a: 'Create one formula that uses a purity variable, then set each variant\'s purity in the Variant Editor: 14K = 58.3%, 18K = 75%, 22K = 91.6%. When the 24K gold rate changes, Live Metal recalculates every karat variant from its own weight and purity and syncs all of them to Shopify in one bulk update.' },
      { q: 'Is there a Shopify jewelry app that shows gold weight and making charges breakup on the product page?', a: 'Yes. On the Premium ($14.99/month) and Elite plans, Live Metal sets up a price-breakup table on your product page showing metal weight and value, making charges, diamond or stone value and tax. Elite adds a custom-designed breakup. The figures follow the same live rates used to price the product.' },
    ],
  },
  {
    group: 'Rates and sync',
    items: [
      { q: 'How often are prices updated?', a: SYNC.sentence },
      { q: 'Where do the live gold rates come from?', a: 'Rates come from IBJA (India Bullion and Jewellers Association) for Indian benchmark prices, MintJewels for UAE and Dubai rates, eBullion and other global bullion providers. You can also switch any metal to MANUAL mode and lock your own rate.' },
      { q: 'Can I review prices before they change on my store?', a: 'Yes. By default the app shows a before-and-after preview of every variant with the reason for the change. Turn on Auto-Approve in Settings when you want updates pushed automatically without review.' },
      { q: 'Can I show live gold rates on my Shopify storefront?', a: 'Yes. Live Metal can add a continuously scrolling live metal-price ticker to your Shopify store, so shoppers see today\'s gold, silver and platinum rates. Video tutorials in English and Hindi show the setup step by step.' },
      { q: 'Which metals are supported?', a: 'Gold 24K, 22K, 18K and 14K, Silver 999 and 925, platinum, palladium and diamonds priced per carat. You can add your own variables for any other stone or material.' },
      { q: 'Does it support multiple currencies?', a: "Yes. Prices are calculated in your Shopify store's base currency using real-time Frankfurter API exchange rates, synced daily. You can work in grams or troy ounces." },
    ],
  },
  {
    group: 'Setup and plans',
    items: [
      { q: 'Can I import and export jewellery product data with CSV or Excel?', a: 'Yes. Live Metal supports CSV import and export. Export your products and variants with their weight, purity, making charge and diamond carats, edit them in Excel or Google Sheets, and import the file back. Values update in bulk and prices recalculate from the live metal rate.' },
      { q: 'How do I bulk update gold weights for hundreds of Shopify variants?', a: 'Export the variant list from Live Metal as a CSV file, fill in or change the metal weight, karat and making charge columns in Excel, and import the CSV back. Every variant is updated in one step and repriced from the live gold rate, with no product-by-product editing.' },
      { q: 'Do I need to set up Shopify metafields?', a: 'No. Weight, purity, making charge and diamond carats are entered in the app\'s own Variant Editor and stored securely inside the app, so there is no metafield setup. Bidirectional metafield sync is available if you already keep data in metafields.' },
      { q: 'How much does Live Metal cost?', a: 'Standard is $9.99/month for up to 3,000 variants, Premium is $14.99/month for unlimited variants and a product-page price breakup, and Elite is $49.99/month for 2- and 5-minute sync and API access. Every plan has a 7-day free trial, needs no credit card to start and is month-to-month.' },
      { q: 'What counts toward the 3,000 variant limit?', a: 'Only variants assigned to a pricing formula inside the app. Products you do not price with Live Metal do not count. Premium removes the limit.' },
      { q: 'Does it work with Shopify Plus?', a: 'Yes. Live Metal works on every Shopify plan: Basic, Shopify, Advanced and Shopify Plus, with no feature restrictions.' },
      { q: 'Is Live Metal the same app as JewelSync?', a: 'Yes. The app was previously called JewelSync and Live Metal Bulk Price Updater. It is made by KLYX and listed at apps.shopify.com/live-metal-auto-price-updater.' },
      { q: 'What happens to my prices if I uninstall?', a: 'Your last synced prices stay on Shopify until you change them. App data (formulas, settings, sync history) is deleted after you uninstall, in line with the privacy policy.' },
    ],
  },
];

export const HOME_FAQ: QA[] = FAQ.flatMap((g) => g.items);

export type Competitor = {
  slug: string; name: string; fullName: string; icon: string;
  autoPrice: number; autoPlan: string; sync: string; summary: string;
  rows: [string, string, string][]; plans: [string, string, string][]; guide?: { title: string; url: string };
  /** App Store listing check date, when different from APP.compareCheckedHuman */ checked?: string;
};

export const COMPETITORS: Competitor[] = [
  {
    slug: 'live-metal-auto-price-updater-vs-metaliq', name: 'MetalIQ', fullName: 'MetalIQ: Jewellery Gold Rates', icon: 'metaliq.jpg', autoPrice: 39, autoPlan: 'Studio', sync: 'Nightly',
    summary: 'MetalIQ uses a fixed "weigh once" model and updates nightly on its $39/mo Studio plan. Live Metal syncs as often as every 10 minutes from $9.99 and lets you write your own formula.',
    rows: [
      ['Automatic price updates', 'From $9.99/mo', 'From $39/mo (Studio)'],
      ['How often prices sync', 'Every 10 min to 24 h · 2 min on Elite', 'Nightly'],
      ['Metal rate refresh', 'Every minute', 'Daily'],
      ['Custom formula builder', 'Yes, with your own variables', 'No (fixed "weigh once" model)'],
      ['Stop-loss floor price', 'Every plan', 'Not listed'],
      ['UAE / Dubai rates (MintJewels)', 'Yes', 'Not listed'],
      ['Unlimited variants', '$14.99/mo', '$79/mo'],
      ['Free setup assistance', 'Every plan', 'Only on $79/mo plan'],
    ],
    plans: [['Free', 'Free', '500 variants; updates applied by hand'], ['Starter', '$19/mo', '10,000 variants'], ['Studio', '$39/mo', 'Nightly automatic updates, 50,000 variants'], ['Atelier', '$79/mo', 'No variant limit, guided setup']],
    guide: { title: 'MetalIQ alternative: automatic gold pricing from $9.99', url: 'https://klyx.agency/blog/metaliq-alternative-shopify.html' },
  },
  {
    slug: 'live-metal-auto-price-updater-vs-goldsync', name: 'GoldSync', fullName: 'GoldSync: Live Gold Price', icon: 'goldsync.jpg', autoPrice: 29.99, autoPlan: 'Advanced', sync: 'Every 12 hours',
    summary: "GoldSync's $9.99 plan only offers one-click manual updates; automation starts at $29.99/mo with a 12-hour sync. Live Metal automates from $9.99 with stop-loss included.",
    rows: [
      ['Automatic price updates', 'From $9.99/mo', 'From $29.99/mo (Advanced)'],
      ['How often prices sync', 'Every 10 min to 24 h · 2 min on Elite', 'Every 12 hours'],
      ['Stop-loss / price floor', 'Every plan, from $9.99/mo', 'Floor from $19.99/mo; stop-loss at $29.99/mo'],
      ['Variants on the $9.99 plan', '3,000', '2,000 (manual updates)'],
      ['Unlimited variants', '$14.99/mo', 'Not available (max 50,000)'],
      ['Named rate sources', 'IBJA, MintJewels, eBullion', 'Not named'],
      ['Product-page price breakup', 'From $14.99/mo', 'Not listed'],
      ['Free trial', '7 days', '3 days'],
    ],
    plans: [['Free', 'Free', '25 variants, one-click updates'], ['Starter', '$9.99/mo', '2,000 variants, one-click (manual) updates'], ['Basic', '$19.99/mo', '25,000 variants, compare-at, price floor'], ['Advanced', '$29.99/mo', 'Automatic updates every 12 h, stop-loss, 50,000 variants']],
    guide: { title: 'GoldSync alternative: automation at the same $9.99', url: 'https://klyx.agency/blog/goldsync-alternative-shopify.html' },
  },
  {
    slug: 'live-metal-auto-price-updater-vs-gpe', name: 'GPE', fullName: 'GPE: Live Gold Price Editor', icon: 'gpe.jpg', autoPrice: 39.99, autoPlan: 'Advanced', sync: 'Not stated',
    summary: 'GPE starts at $15.99/mo with manual updates and needs the $39.99/mo Advanced plan for automation and stop-loss. Live Metal includes both from $9.99 and adds IBJA and UAE rates.',
    rows: [
      ['Starting price', '$9.99/mo', '$15.99/mo'],
      ['Automatic price updates', 'From $9.99/mo', 'From $39.99/mo (Advanced)'],
      ['How often prices sync', 'Every 10 min to 24 h · 2 min on Elite', 'Not stated'],
      ['Stop-loss floor price', 'Every plan', 'Only on $39.99/mo plan'],
      ['Product-page price breakup', 'From $14.99/mo', 'From $24.99/mo'],
      ['Unlimited variants', '$14.99/mo', 'Not available (max 50,000)'],
      ['India (IBJA) and UAE (MintJewels) rates', 'Yes', 'Not listed (COMEX, Kitco, MCX)'],
      ['Free trial', '7 days', '3 days'],
    ],
    plans: [['Starter', '$15.99/mo', '2,000 variants, one-click (manual) updates'], ['Basic', '$24.99/mo', '25,000 variants, basic price breakup'], ['Advanced', '$39.99/mo', 'Automatic updates, stop-loss, 50,000 variants']],
    guide: { title: 'GPE Live Gold Price Editor alternative', url: 'https://klyx.agency/blog/gpe-live-gold-price-editor-alternative.html' },
  },
  {
    slug: 'live-metal-auto-price-updater-vs-nfusion', name: 'nFusion', fullName: 'Precious Metal Product Prices (nFusion)', icon: 'nfusion.jpg', autoPrice: 150, autoPlan: 'Basic', sync: 'Delayed spot',
    summary: 'nFusion is built for bullion dealers, with delayed spot prices from $150/mo and real-time prices at $250/mo. Live Metal is built for jewellery (purity, making, diamonds) from $9.99.',
    rows: [
      ['Starting price', '$9.99/mo', '$150/mo'],
      ['Automatic price updates', 'From $9.99/mo', 'From $150/mo (delayed spot)'],
      ['Live (non-delayed) rates', 'From $9.99/mo', 'From $250/mo'],
      ['Jewellery formula (purity, making, wastage)', 'Yes', 'Not listed (premiums and mark-ups)'],
      ['Diamonds priced per carat', 'Yes', 'Not listed'],
      ['India (IBJA) and UAE (MintJewels) rates', 'Yes', 'Not listed'],
    ],
    plans: [['Existing client', 'Free', 'Existing nFusion account holders only'], ['Basic', '$150/mo', 'Delayed gold and silver spot prices'], ['Advanced', '$250/mo', 'Real-time spot prices, premium and margin control']],
    guide: { title: 'Jewellery store vs bullion dealer: which app fits?', url: 'https://klyx.agency/blog/jewellery-store-vs-bullion-dealer-metal-pricing-app.html' },
  },
  {
    slug: 'live-metal-auto-price-updater-vs-gold-feed', name: 'Gold Feed', fullName: 'Precious Metals Price Updater (Gold Feed)', icon: 'gold-feed.png', autoPrice: 50, autoPlan: 'Monthly', sync: 'Every few minutes',
    summary: 'Gold Feed has a single $50/mo plan. Live Metal automates from $9.99, adds making charges and diamonds to the formula, and offers 2-minute sync on Elite.',
    rows: [
      ['Starting price', '$9.99/mo', '$50/mo'],
      ['Automatic price updates', 'From $9.99/mo', 'From $50/mo'],
      ['Fastest sync', 'Every 2 min ($49.99/mo)', '"Every few minutes" ($50/mo)'],
      ['Making charges and diamonds in formula', 'Yes', 'Not listed'],
      ['India (IBJA) and UAE (MintJewels) rates', 'Yes', 'Not listed'],
      ['App Store rating', '5.0 ★', '3.5 ★'],
      ['Free setup assistance', 'Every plan', 'Not listed'],
    ],
    plans: [['Monthly', '$50/mo', 'All features']],
  },
  {
    slug: 'live-metal-auto-price-updater-vs-karatsync', name: 'KaratSync', fullName: 'KaratSync: Live Gold Prices', icon: 'karatsync.jpg', checked: '14 December 2026', autoPrice: 15, autoPlan: 'Core, 50 products', sync: 'Daily (hourly at $40/mo)',
    summary: 'KaratSync automates daily from $15/mo but its Core plan stops at 50 products; unlimited products and hourly updates cost $40/mo. Live Metal Auto Price Updater syncs every 10 minutes from $9.99 for up to 3,000 variants.',
    rows: [
      ['Automatic price updates', 'From $9.99/mo (3,000 variants)', 'Free for 5 products; $15/mo for 50 products'],
      ['How often prices sync', 'Every 10 min to 24 h · 2 min on Elite', 'Daily; hourly on $40/mo Pro'],
      ['Metal rate refresh', 'Every minute', 'Daily or hourly'],
      ['Unlimited catalogue', '$14.99/mo', '$40/mo'],
      ['Metals', 'Gold, silver, platinum, palladium and diamonds', 'Gold and silver'],
      ['India (IBJA) and UAE (MintJewels) rates', 'Yes', 'Not listed'],
      ['Stop-loss floor price', 'Every plan', 'Not listed'],
      ['App Store reviews', '5.0 ★', 'No reviews yet (launched August 2026)'],
    ],
    plans: [['Free', 'Free', '5 products, daily automatic updates'], ['Core', '$15/mo', '50 products, daily updates'], ['Pro', '$40/mo', 'Unlimited products, hourly updates']],
  },
];

export const LM_YEARLY = 120; // $9.99 × 12, rounded
export const yearly = (m: number) => Math.round(m * 12);
export const saving = (m: number) => yearly(m) - LM_YEARLY;

export const CHANGELOG = [
  { v: '1.8', date: 'March 2026', items: ['Variant Editor: incomplete rows flagged with warnings and skipped on push', 'Breadcrumb navigation across all app pages', 'Dashboard and formula price sync for expression-based formulas', 'Formula cards show product titles and clearer status buttons'] },
  { v: '1.7', date: 'February 2026', items: ['gold24kPricePerGram system variable', 'Silver 925, Silver 999 and Platinum system variables', 'Source badge (Auto API / Manual) on formula variables', 'Stop-loss floor protection per metal', 'Max Price Decrease Cap setting', 'Auto-Approve price updates'] },
  { v: '1.6', date: 'February 2026', items: ['Price breakdown tooltip in the Variant Editor', 'Direct "Open Variant Editor" step in the formula wizard', 'Currency defaults to your store currency'] },
  { v: '1.5', date: 'February 2026', items: ['Live metal price strip in the Variant Editor', 'Currency symbols throughout (₹, $, £, AED…)', 'Push to Shopify with confirm, progress and success flow', 'Automatic re-pricing for expression formulas when rates change'] },
  { v: '1.4', date: 'February 2026', items: ['Variant Editor filters to assigned products only', 'Column headers refresh when a formula is edited', 'Routing and product image fixes'] },
  { v: '1.3', date: 'February 2026', items: ['Per-product change pills in the price preview', 'Currency conversion via Frankfurter API', 'Grams ↔ troy ounce toggle'] },
  { v: '1.2', date: 'December 2025', items: ['Production release with GDPR webhooks (all three mandatory Shopify topics)', 'Privacy Policy, Terms and Support pages'] },
  { v: '1.0', date: 'December 2024', items: ['Dynamic pricing engine', 'GraphQL bulk updates (90× faster than REST)', '7-day volatility smoothing', 'Manual price calculator with full breakdown'] },
];

export const NAV = [
  { href: '/features/', label: 'Features' },
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/compare/', label: 'Compare' },
  { href: '/alternatives/', label: 'Alternatives' },
  { href: '/guides/', label: 'Guides' },
  { href: '/faq/', label: 'FAQ' },
];

/* ---------- Alternatives pages (/alternatives/<slug>/) ----------
   One page per competitor: what the app is, why merchants look for an alternative,
   and Live Metal Auto Price Updater as that alternative. Facts come from COMPETITORS. */
export type Alternative = { slug: string; competitor: string; what: string; goodFor: string; why: [string, string][]; };
export const ALTERNATIVES: Alternative[] = [
  {
    slug: 'metaliq-alternative', competitor: 'MetalIQ',
    what: 'MetalIQ: Jewellery Gold Rates is a Shopify app that re-prices jewellery from gold rates using a fixed "weigh once" model. Its free plan covers 500 variants with updates applied by hand, and automatic nightly updates start on the $39/month Studio plan.',
    goodFor: 'Stores that only need one overnight price update and are happy with a fixed pricing model.',
    why: [
      ['Automation costs $39/month', 'MetalIQ only updates prices on its own from the Studio plan. Live Metal Auto Price Updater automates from $9.99/month.'],
      ['Prices change once a night', 'MetalIQ syncs nightly. Live Metal Auto Price Updater syncs every 10 minutes to 24 hours on every plan, and every 2 minutes on Elite.'],
      ['No custom formula', 'MetalIQ uses a fixed model. Live Metal Auto Price Updater lets you build your own formula with weight, purity, making charge, wastage and diamonds.'],
      ['Setup help only at $79/month', 'MetalIQ offers guided setup on its top plan. KLYX gives free setup assistance on every plan.'],
    ],
  },
  {
    slug: 'goldsync-alternative', competitor: 'GoldSync',
    what: 'GoldSync: Live Gold Price is a Shopify app that updates jewellery prices from the gold price. Its $9.99 Starter plan offers one-click manual updates, and automatic updates every 12 hours start on the $29.99/month Advanced plan.',
    goodFor: 'Stores that are fine clicking an update button themselves, or that only need prices refreshed twice a day.',
    why: [
      ['$9.99 buys manual updates only', "GoldSync's Starter plan needs you to click to update. Live Metal Auto Price Updater automates at the same $9.99."],
      ['12-hour sync', 'GoldSync Advanced syncs every 12 hours. Live Metal Auto Price Updater syncs as often as every 10 minutes from $9.99.'],
      ['Stop-loss at $29.99/month', 'GoldSync adds stop-loss on Advanced. Live Metal Auto Price Updater includes a stop-loss floor on every plan.'],
      ['Capped at 50,000 variants', 'GoldSync has no unlimited plan. Live Metal Auto Price Updater is unlimited from $14.99/month.'],
    ],
  },
  {
    slug: 'gpe-alternative', competitor: 'GPE',
    what: 'GPE: Live Gold Price Editor is a Shopify app that edits product prices from COMEX, Kitco and MCX gold rates. Plans start at $15.99/month with one-click manual updates, and automation with stop-loss needs the $39.99/month Advanced plan.',
    goodFor: 'Stores priced from COMEX, Kitco or MCX rates that do not mind paying $39.99/month for automation.',
    why: [
      ['Automation costs $39.99/month', 'GPE automates only on Advanced. Live Metal Auto Price Updater automates from $9.99/month.'],
      ['No IBJA or UAE rates', 'GPE lists COMEX, Kitco and MCX. Live Metal Auto Price Updater adds IBJA for India and MintJewels for the UAE.'],
      ['Price breakup from $24.99/month', 'Live Metal Auto Price Updater shows the product-page price breakup from $14.99/month.'],
      ['Capped at 50,000 variants', 'Live Metal Auto Price Updater is unlimited from $14.99/month.'],
    ],
  },
  {
    slug: 'nfusion-alternative', competitor: 'nFusion',
    what: 'Precious Metal Product Prices by nFusion is a Shopify app for bullion dealers. It prices coins and bars from delayed gold and silver spot prices from $150/month, with real-time prices at $250/month.',
    goodFor: 'Bullion dealers selling coins and bars priced as spot plus a premium.',
    why: [
      ['Bullion only, no jewellery maths', 'nFusion prices coins and bars with premiums and mark-ups. Live Metal Auto Price Updater prices bullion too, and adds purity, making charges, wastage and diamonds per carat for jewellery.'],
      ['$150/month for delayed prices', 'Live Metal Auto Price Updater uses live rates refreshed every minute from $9.99/month.'],
      ['Real-time prices at $250/month', 'Live Metal Auto Price Updater syncs every 2 minutes on Elite at $49.99/month.'],
      ['No India or UAE rates', 'Live Metal Auto Price Updater includes IBJA (India) and MintJewels (UAE) rates.'],
    ],
  },
  {
    slug: 'gold-feed-alternative', competitor: 'Gold Feed',
    what: 'Precious Metals Price Updater (Gold Feed) is a Shopify app with a single $50/month plan that updates product prices from metal prices "every few minutes".',
    goodFor: 'Stores that want one flat plan and price only from the metal value.',
    why: [
      ['One $50/month plan', 'Live Metal Auto Price Updater automates from $9.99/month and offers 2-minute sync at $49.99/month.'],
      ['No making charges or diamonds', 'Live Metal Auto Price Updater puts making charges, wastage and diamonds into the formula.'],
      ['No India or UAE rates', 'Live Metal Auto Price Updater includes IBJA (India) and MintJewels (UAE) rates.'],
      ['3.5 ★ App Store rating', 'Live Metal Auto Price Updater is rated 5.0 ★ and includes free setup assistance.'],
    ],
  },
  {
    slug: 'karatsync-alternative', competitor: 'KaratSync',
    what: 'KaratSync: Live Gold Prices, by CODEJA INFOTECH (launched August 2026), reprices jewellery from gold and silver rates only. The free plan automates 5 products daily, Core ($15/month) covers 50 products, and Pro ($40/month) adds unlimited products and hourly updates.',
    goodFor: 'Small stores with up to 50 gold or silver products that only need one price update a day.',
    why: [
      ['50 products on the $15 plan', 'KaratSync Core stops at 50 products. Live Metal Auto Price Updater covers 3,000 variants at $9.99/month and is unlimited at $14.99/month.'],
      ['Daily updates unless you pay $40', 'KaratSync updates daily, or hourly on Pro. Live Metal Auto Price Updater syncs every 10 minutes from $9.99, and every 2 minutes on Elite.'],
      ['Gold and silver only', 'Live Metal Auto Price Updater also prices platinum, palladium and diamonds per carat.'],
      ['No reviews yet', 'KaratSync launched in August 2026. Live Metal Auto Price Updater is rated 5.0 ★, with free setup help from KLYX on every plan.'],
    ],
  },
];
