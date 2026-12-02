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
    slug: 'arsenal-o2-nike-2004',
    name: 'Arsenal O2 x Nike 04/05',
    club: 'Arsenal',
    brand: 'Nike',
    season: '2004/05',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/arsenal-nike-o2-front.webp'],
    story: [
      'O2 was on the front of Arsenal’s shirts from 2002 to 2006, the last sponsor before Emirates, with Nike making the kit throughout.',
      'This is the shirt that followed the Invincibles season, when Arsenal went through all 38 league games unbeaten in 2003/04. They carried that run into 2004/05, stretching it to 49 league games before it ended at Manchester United in October 2004, and won the FA Cup on penalties against United in May 2005.',
    ],
  },
  {
    slug: 'arsenal-adidas-jvc-1993',
    name: 'Arsenal x Adidas 93/94',
    club: 'Arsenal',
    brand: 'Adidas',
    season: '1993/94',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/arsenal-adidas-jvc-front.webp'],
    story: [
      'The 1993/94 Arsenal away shirt in yellow and navy, made by Adidas, who produced the club’s kits from 1986 to 1994. It followed the “bruised banana” away shirt of 1991–93.',
      'JVC was Arsenal’s shirt sponsor from 1981 to 1999, and the bold diagonal stripes make this one of the most recognisable Arsenal away designs of the decade.',
    ],
  },

  // ───── Shirts 6 to 25 (converted from the old site) ─────

  {
    slug: 'arsenal-nike-0708',
    name: 'Arsenal x Nike 07/08',
    club: 'Arsenal',
    brand: 'Nike',
    season: '2007/08',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/arsenal-nike-0708-front.webp'],
    story: [
      'A navy and redcurrant hooped Arsenal shirt from 2007/08, made by Nike with Fly Emirates across the chest.',
      'Emirates became Arsenal’s shirt sponsor in 2006, the year the club left Highbury for the Emirates Stadium.',
    ],
  },

  {
    slug: 'spain-adidas-1996',
    name: 'Spain x Adidas 96',
    club: 'Spain',
    brand: 'Adidas',
    season: '1996',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/spain-adidas-1996-front.webp'],
    story: [
      'Spain’s red Adidas shirt with the navy panel and yellow stripes, from the Euro 96 era.',
      'At Euro 96 in England, Spain went out to the hosts on penalties in the quarter-finals.',
    ],
  },

  {
    // CHECK: The photo looks like Germany’s 2014 red and black hooped away shirt, not 2004. Check the tag, then fix the name, slug and season.
    slug: 'germany-adidas-2004',
    name: 'Germany x Adidas 04',
    club: 'Germany',
    brand: 'Adidas',
    season: '2004',
    collab: null,
    size: 'Medium',
    price: 1099.99,
    available: true,
    images: ['/shirts/germany-adidas-2004-front.webp'],
    story: [
      'A red and black hooped Germany shirt by Adidas.',
    ],
  },

  {
    slug: 'ac-milan-adidas-1314',
    name: 'AC Milan x Adidas 13/14',
    club: 'AC Milan',
    brand: 'Adidas',
    season: '2013/14',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/ac-milan-adidas-1314-front.webp'],
    story: [
      'A gold AC Milan shirt from 2013/14, made by Adidas with Fly Emirates across the chest and black and red trim.',
    ],
  },

  {
    slug: 'juventus-kappa-9798',
    name: 'Juventus x Kappa 97/98',
    club: 'Juventus',
    brand: 'Kappa',
    season: '1997/98',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/juventus-kappa-9798-front.webp'],
    story: [
      'Juventus’s pink away shirt from 1997/98, made by Kappa, with Sony MiniDisc across the chest.',
      'That season Juventus reached the Champions League final, losing 1–0 to Real Madrid in Amsterdam.',
    ],
  },

  {
    slug: 'inter-umbro-9293',
    name: 'Inter Milan x Umbro 92/93',
    club: 'Inter Milan',
    brand: 'Umbro',
    season: '1992/93',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/inter-umbro-9293-front.webp'],
    story: [
      'Inter’s white away shirt from 1992/93, made by Umbro, with Fiorucci across the front and bold black and blue triangles running across the shoulders.',
    ],
  },

  {
    // CHECK: Check the season on the tag: this away design may run 1994 to 1996.
    slug: 'france-adidas-1994',
    name: 'France x Adidas 94',
    club: 'France',
    brand: 'Adidas',
    season: '1994',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/france-adidas-1994-front.webp'],
    story: [
      'France’s white away shirt from the mid-90s, made by Adidas, in a red and blue diamond pattern.',
      'France missed the 1994 World Cup after a late loss to Bulgaria in qualifying, then rebuilt a team that won the 1998 World Cup.',
    ],
  },

  {
    // CHECK: Check season and what the number 17 refers to. Ronaldo wore 7 at the 2006 World Cup.
    slug: 'portugal-nike-2006',
    name: 'Portugal x Nike 06',
    club: 'Portugal',
    brand: 'Nike',
    season: '2006',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/portugal-nike-2006-front.webp'],
    story: [
      'A black Portugal shirt by Nike with gold trim and the number 17.',
      'Portugal reached the semi-finals at the 2006 World Cup, losing to France.',
    ],
  },

  {
    slug: 'barcelona-nike-0304',
    name: 'Barcelona x Nike 03/04',
    club: 'Barcelona',
    brand: 'Nike',
    season: '2003/04',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/barcelona-nike-0304-front.webp'],
    story: [
      'Barcelona’s grey Nike shirt from 2003/04, with fine red and blue pinstripes.',
      '2003/04 was Ronaldinho’s first season at the club, after he joined from Paris Saint-Germain.',
    ],
  },

  {
    slug: 'newcastle-adidas-9900',
    name: 'Newcastle x Adidas 99/00',
    club: 'Newcastle United',
    brand: 'Adidas',
    season: '1999/00',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/newcastle-adidas-9900-front.webp'],
    story: [
      'Newcastle’s white away shirt from 1999/00, made by Adidas, with the Newcastle Brown Ale logo on the chest.',
    ],
  },

  {
    slug: 'man-city-nike-1314',
    name: 'Man City x Nike 13/14',
    club: 'Manchester City',
    brand: 'Nike',
    season: '2013/14',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/man-city-nike-1314-front.webp'],
    story: [
      'Manchester City’s white and sky blue Nike shirt from 2013/14, with Etihad Airways across the chest.',
      'City won the Premier League and the League Cup that season under Manuel Pellegrini.',
    ],
  },

  {
    slug: 'psg-nike-0102',
    name: 'PSG x Nike 01/02',
    club: 'Paris Saint-Germain',
    brand: 'Nike',
    season: '2001/02',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/psg-nike-0102-front.webp'],
    story: [
      'PSG’s navy home shirt from 2001/02 with the red stripe, made by Nike with Opel across the chest.',
      'It was Ronaldinho’s first season in Paris, after he joined from Grêmio in 2001.',
    ],
  },

  {
    slug: 'chelsea-umbro-0203',
    name: 'Chelsea x Umbro 02/03',
    club: 'Chelsea',
    brand: 'Umbro',
    season: '2002/03',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/chelsea-umbro-0203-front.webp'],
    story: [
      'Chelsea’s blue home shirt from 2002/03, made by Umbro with Fly Emirates across the chest.',
      'Chelsea secured Champions League football on the last day of that season by beating Liverpool, and Roman Abramovich bought the club that summer.',
    ],
  },

  {
    // CHECK: Check which Barcelona kit this is (home, away or third) and confirm the season.
    slug: 'barcelona-nike-1314',
    name: 'Barcelona x Nike 13/14',
    club: 'Barcelona',
    brand: 'Nike',
    season: '2013/14',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/barcelona-nike-1314-front.webp'],
    story: [
      'A black Barcelona shirt by Nike with yellow trim down the sides and Qatar Airways across the chest.',
    ],
  },

  {
    slug: 'man-united-umbro-9899',
    name: 'Man United x Umbro 98/99',
    club: 'Manchester United',
    brand: 'Umbro',
    season: '1998/99',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/man-united-umbro-9899-front.webp'],
    story: [
      'Manchester United’s white Umbro away shirt from 1998/99 with Sharp Viewcam on the chest.',
      '1998/99 was the Treble season, when United won the Premier League, the FA Cup and the Champions League.',
    ],
  },

  {
    slug: 'chelsea-adidas-1112',
    name: 'Chelsea x Adidas 11/12',
    club: 'Chelsea',
    brand: 'Adidas',
    season: '2011/12',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/chelsea-adidas-1112-front.webp'],
    story: [
      'Chelsea’s blue Adidas shirt in the special Champions League final edition, printed “Final Munich 2012”.',
      'Chelsea beat Bayern Munich on penalties in Munich after a 1–1 draw, winning the Champions League for the first time.',
    ],
  },

  {
    slug: 'france-adidas-1998',
    name: 'France x Adidas 98 Fifa World Cup',
    club: 'France',
    brand: 'Adidas',
    season: '1998',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/france-adidas-1998-front.webp'],
    story: [
      'France’s white Adidas away shirt from the 1998 World Cup, with the tournament badge on the chest.',
      'France won the tournament at home, beating Brazil 3–0 in the final in Paris.',
    ],
  },

  {
    slug: 'bayern-adidas-9899',
    name: 'Bayern x Adidas 98/99',
    club: 'Bayern Munich',
    brand: 'Adidas',
    season: '1998/99',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/bayern-adidas-9899-front.webp'],
    story: [
      'Bayern Munich’s navy and red Adidas shirt from the late 90s, with Opel across the chest.',
      'In 1998/99 Bayern lost the Champions League final 2–1 to Manchester United in Barcelona, with both United goals coming in stoppage time.',
    ],
  },

  {
    slug: 'cameroon-puma-2002',
    name: 'Cameroon x Puma 02',
    club: 'Cameroon',
    brand: 'Puma',
    season: '2002',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/cameroon-puma-2002-front.webp'],
    story: [
      'Cameroon’s green sleeveless Puma shirt from 2002.',
      'Cameroon won the 2002 Africa Cup of Nations, beating Senegal on penalties in the final.',
    ],
  },

  {
    slug: 'england-umbro-1990',
    name: 'England x Umbro 90',
    club: 'England',
    brand: 'Umbro',
    season: '1990',
    collab: null,
    size: 'Medium',
    price: 999,
    available: true,
    images: ['/shirts/england-umbro-1990-front.webp'],
    story: [
      'England’s white Umbro home shirt from the 1990 World Cup era, with the Umbro diamond pattern on the sleeves.',
      'England reached the semi-finals in Italy, losing to West Germany on penalties.',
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
