import type { DIFFICULTY } from '../lib/patterns';

// Paid patterns that are sold only in the Etsy shop, not published on the blog.
// They're listed on /patterns/ next to the free ones and link straight to Etsy.
//
// A pattern that is free on the blog AND sold as a PDF doesn't belong here:
// add `pdfUrl` to its Markdown file instead (that shows a "Buy the PDF" button).
//
// Photos live in public/images/shop/ (square, about 800×800).
export interface ShopPattern {
  title: string;
  description: string;
  cover: string;
  difficulty: keyof typeof DIFFICULTY;
  // Etsy listing, without the tracking parameters Etsy adds to shared links.
  url: string;
}

export const SHOP_PATTERNS: ShopPattern[] = [
  {
    title: 'Herbert the Unicorn',
    description: 'A sleepy unicorn with a long, thick mane, a fluffy tail and a horn wrapped in gold thread.',
    cover: '/images/shop/unicorn.jpg',
    difficulty: 'advanced',
    url: 'https://www.etsy.com/de-en/listing/4650306161',
  },
  {
    title: 'Seagull with Lifebuoy',
    description: 'A cheerful seagull with his own striped lifebuoy — a nautical toy for beach lovers.',
    cover: '/images/shop/seagull.jpg',
    difficulty: 'easy',
    url: 'https://www.etsy.com/de-en/listing/4615757677/seagull-crochet-pattern-amigurumi',
  },
  {
    title: 'Doll with 3 Outfits',
    description: 'One small doll, three looks: dress her as a bride, a witch or a Christmas elf.',
    cover: '/images/shop/doll-3-outfits.jpg',
    difficulty: 'easy',
    url: 'https://www.etsy.com/de-en/listing/4615768768/crochet-doll-pattern-with-3-outfits',
  },
  {
    title: 'Little Fox',
    description: "A little woodland fox, easy to follow even if you're new to amigurumi.",
    cover: '/images/shop/little-fox.jpg',
    difficulty: 'beginner',
    url: 'https://www.etsy.com/de-en/listing/4615754353/little-fox-crochet-pattern-amigurumi-fox',
  },
];
