// Site-wide settings. Change contact details in ONE place here.

export const site = {
  name: 'Football Nostalgia',
  description:
    "Shop rare, iconic and timeless classic football jerseys from around the world. Football Nostalgia connects fans with the beautiful game's history.",

  // WhatsApp number in international format, no + or spaces.
  // NOTE: the old site used 27676599565 (menu, footer, about) and 27603592072 (shop buttons).
  // Pick the one orders should go to.
  whatsapp: '27603592072',

  instagram: 'https://www.instagram.com/football_nostalgia_2025?igsh=MXI3d3R6cmNoNDdjcA==',
  email: 'footballnostalgia25@gmail.com',

  // Used for WhatsApp links to shirts and link previews.
  // Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),

  // Event registration form (EmailJS). These are public keys, same as the old site.
  emailjs: {
    service: 'service_p2xx8ke',
    template: 'template_67vpkxu',
    publicKey: 'aK8oOGYOtTaLR24fl',
  },
};

export function whatsappLink(text = "Hey there, I'm interested in placing an order.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
