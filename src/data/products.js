// ─────────────────────────────────────────────────────────────
//  ALL SHIRTS LIVE HERE.  To add a shirt, copy one block and edit it.
//  To mark a shirt sold, change  available: true  ->  available: false
//
//  slug        web address of the shirt page (lowercase, no spaces)
//  brand       kit maker: shows up as a filter chip automatically
//  collab      leave null, or write the collab name to list it under "Collabs"
//  price       a number in rand (no "R")
//  images      files in /public/shirts  (first image = cover)
//  story       the history. One string per paragraph.
// ─────────────────────────────────────────────────────────────

export const products = [
  {
    slug: 'ac-milan-off-white-2024-25',
    name: 'AC Milan X OFF-White 2024/25 RED',
    club: 'AC Milan',
    brand: 'Puma',
    season: '2024/25',
    collab: 'AC Milan x Off-White',
    size: 'Large (fits Medium)',
    price: 4000,
    available: false,
    images: [
      '/shirts/milan-offwhite-2024-1.jpg',
      '/shirts/milan-offwhite-2024-2.jpg',
      '/shirts/milan-offwhite-2024-3.jpg',
      '/shirts/milan-offwhite-2024-4.jpg',
      '/shirts/milan-offwhite-2024-5.jpg',
      '/shirts/milan-offwhite-2024-6.jpg',
      '/shirts/milan-offwhite-2024-7.jpg',
      '/shirts/milan-offwhite-2024-8.jpg',
    ],
    story: [
      'PUMA, AC Milan and Off-White unveiled the highly anticipated AC Milan x Off-White kit. More than a fusion of football and fashion, it is a celebration of the transformative power of dreams.',
      'This exclusive collection channels the spirit of 1963, the year AC Milan secured its first European Cup title, a time when the world was driven by dreams of progress, ignited by MLK’s powerful call for social justice and equality.',
      'Look closer: “63” is printed on the inside of the collar, the Off-White arrows run through the fabric, and the shirt fades from red to green.',
    ],
  },
  {
    slug: 'brazil-nike-2006',
    name: 'Brazil x Nike 06',
    club: 'Brazil',
    brand: 'Nike',
    season: '2006',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/brazil-nike-2006-back.webp'],
    story: [
      'Ronaldinho’s number 10 from the 2006 World Cup in Germany. Brazil arrived as defending champions, after winning in 2002, with Ronaldo, Ronaldinho, Kaká and Adriano up front.',
      'Ronaldinho had just been named FIFA World Player of the Year in 2004 and 2005. This shirt carries his name and number on the back, plus the 2006 FIFA World Cup patch on the sleeve. Brazil went out to France in the quarter-finals.',
    ],
  },
  {
    slug: 'portugal-nike-2004',
    name: 'Portugal x Nike 04/06',
    club: 'Portugal',
    brand: 'Nike',
    season: '2004/06',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/portugal-nike-2004-back.webp'],
    story: [
      'Euro 2004 was played in Portugal, and the hosts made it all the way to the final in Lisbon, where they lost 1–0 to Greece.',
      'This shirt carries C. Ronaldo’s name and the number 17, the number he wore at that tournament when he was 19. The sleeves show the UEFA Euro 2004 badge and the UEFA Fair Play patch.',
    ],
  },
  {
    slug: 'arsenal-o2-nike-2002',
    name: 'Arsenal O2 x Nike 02/04',
    club: 'Arsenal',
    brand: 'Nike',
    season: '2002/04',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/arsenal-nike-o2-front.webp'],
    story: [
      'O2 was on the front of Arsenal’s shirts from 2002 to 2006, the last sponsor before Emirates, with Nike making the kit throughout.',
      'This is the shirt of the Invincibles era: in 2003/04 Arsenal went through a full 38-game league season unbeaten.',
    ],
  },
  {
    slug: 'arsenal-adidas-jvc-1991',
    name: 'Arsenal x Adidas 91/93',
    club: 'Arsenal',
    brand: 'Adidas',
    season: '1991/93',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/arsenal-adidas-jvc-front.webp'],
    story: [
      'A yellow and navy Arsenal away shirt from the early 90s, made by Adidas, who produced the club’s kits from 1986 to 1994.',
      'JVC was Arsenal’s shirt sponsor from 1981 to 1999, and the bold diagonal stripes make this one of the most recognisable Arsenal away designs of the decade.',
    ],
  },
];

// Collab stories that don't have a shirt in the shop yet.
export const collabStories = [
  {
    slug: 'kasi-flavour-bafana-1992',
    title: 'Kasi Flavour X Bafana Bafana 1992',
    image: '/brand/fn-kasi-1.webp',
    teaser: '/brand/fn-kasi-flavor-1.webp',
    paragraphs: [
      'Bafana Bafana started competing in international football after the end of apartheid in the early 90’s. The team was readmitted to international football by FIFA in 1992, to put pressure on the apartheid regime and to mark an end of the country’s sporting isolation.',
      'This jersey means a lot to us because it was the jersey Bafana used to play their first international match after readmission, on 7 July 1992 against Cameroon.',
    ],
    credit: 'Kasi Flavour',
  },
];
