export const SITE = {
  name: 'Knitted Story Bears',
  tagline: 'Free crochet patterns, stitched with a story',
  description:
    'Free amigurumi crochet patterns - little animals, dolls and seasonal ornaments, with step-by-step photos for every round.',
  author: 'Vira',
  // Who runs the site; shown in the footer, the Impressum and the privacy policy.
  owner: {
    name: 'Vira Velmozhna',
    email: 'vira@knittedstorybears.com',
    street: 'Mörikestraße 2',
    city: '30177 Hannover',
    country: 'Germany',
    vatId: 'DE423202606',
  },
  url: 'https://www.knittedstorybears.com',
  locale: 'en',
  social: {
    instagram: 'https://www.instagram.com/knittedstorybears/',
    pinterest: '',
    ravelry: 'https://www.ravelry.com/designers/vira-velmozhna',
    youtube: '',
  },
  // Shops selling the patterns; listed in the footer and on the About page.
  shops: [
    { name: 'Etsy', url: 'https://knittedstorybearsde.etsy.com' },
    { name: 'Amigurumi.com', url: 'https://www.amigurumi.com/shop/KnittedStoryBears/' },
    {
      name: 'LoveCrafts',
      url: 'https://www.lovecrafts.com/en-gb/search?q=*&f_cat=%7B%22productMetafieldAkeneoSupplier%22%3A%5B%223044296%22%5D%7D',
    },
  ],
  comments: {
    host: 'https://comments.knittedstorybears.com',
    siteId: 'knittedstorybears',
  },
  postsPerPageOnHome: 6,
};

// The main shop, linked from the header, the home page and /patterns/.
export const ETSY_SHOP_URL = SITE.shops.find((s) => s.name === 'Etsy')!.url;
