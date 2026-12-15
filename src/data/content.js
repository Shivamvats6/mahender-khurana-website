/* ------------------------------------------------------------------
   All website content lives here. Edit text, links and images in this
   one file – every page reads from it.
------------------------------------------------------------------- */

export const site = {
  name: 'Mahender Khurana',
  tagline: 'Entrepreneur · Business Leader',
  location: 'Chandigarh, India',
  // Add the official email here – the contact form will then open an email
  // addressed to it. Leave empty until confirmed.
  email: '',
  website: 'https://sunderjewellers.com/',
};

export const img = {
  portrait: '/assets/founder/mahender-portrait.webp',
  cutout: '/assets/founder/mahender-cutout.webp',
  trio: '/assets/journey/trio.webp',
  family: '/assets/family/family-group.webp',
  embroidery: '/assets/business/embroidery-craft.webp',
  gold: '/assets/business/gold-craftsmanship.webp',
  jewellery: '/assets/business/jewellery-editorial.webp',
  showroom: '/assets/business/showroom-interior.webp',
};

export const nav = [
  { label: 'Home', to: '/', image: img.portrait },
  { label: 'About', to: '/about', image: img.portrait },
  { label: 'Journey', to: '/journey', image: img.trio },
  { label: 'Sunder Group', to: '/sunder-group', image: img.showroom },
  { label: 'Leadership', to: '/leadership', image: img.family },
  { label: 'Media', to: '/media', image: img.jewellery },
  { label: 'Music', to: '/music', image: img.gold },
  { label: 'Awards', to: '/awards', image: img.gold },
  { label: 'Contact', to: '/contact', image: img.showroom },
];

// shown inline in the desktop header (everything else is in the full menu)
export const primaryNav = ['/about', '/journey', '/sunder-group', '/leadership', '/media'];

export const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/mahenderkhurana_mk/' },
  { name: 'Facebook', url: 'https://www.facebook.com/mahender.khurana.5' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mahender-khurana-913b14330/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@MahenderKhurana_mk/shorts' },
];

export const stats = [
  { value: 50, suffix: '+', label: 'Years of family legacy', from: 0 },
  { value: 170, suffix: '+', label: 'Team members', from: 0 },
  { value: 4, suffix: '', label: 'Group ventures', from: 0 },
  { value: 1975, suffix: '', label: 'Where it all began', from: 1900 },
];

export const marquee = [
  'Sunder Embroidery · 1975',
  'Sunder Emporium · 1993',
  'Sunder Jewellers · 2003',
  'Sunder Sterling',
  'Family · Craft · Trust',
];

export const timeline = [
  {
    year: '1975',
    tag: 'The beginning',
    title: 'Sunder Embroidery is born',
    text: 'Late Shri Sunder Lal Khurana established Sunder Embroidery after retiring from the Indian Air Force. What began as a modest family enterprise would slowly grow into a respected business.',
    image: img.embroidery,
  },
  {
    year: '1993',
    tag: 'Entering retail',
    title: 'Sunder Emporium, Chandigarh',
    text: 'The family expanded into retail with Sunder Emporium in Chandigarh, taking the first step from craft and manufacturing towards direct relationships with customers.',
    image: img.showroom,
  },
  {
    year: '2003',
    tag: 'A long-held dream',
    title: 'Sunder Jewellers is launched',
    text: 'Mahender Khurana fulfilled a long-held dream by launching Sunder Jewellers, opening a new chapter in the family story built on craftsmanship, purity and trust.',
    image: img.jewellery,
  },
  {
    year: 'Today',
    tag: 'A growing group',
    title: 'From four employees to 170+',
    text: 'The company started with only four employees. Today Sunder Group is an organisation of more than 170 team members – still firmly rooted in family values.',
    image: img.trio,
  },
];

export const ventures = [
  {
    name: 'Sunder Embroidery',
    year: '1975',
    desc: 'The roots of the family enterprise, established by Late Shri Sunder Lal Khurana.',
    image: img.embroidery,
  },
  {
    name: 'Sunder Emporium',
    year: '1993',
    desc: 'The family’s entry into retail in Chandigarh – a trusted part of the group’s legacy.',
    image: img.showroom,
  },
  {
    name: 'Sunder Jewellers',
    year: '2003',
    desc: 'Contemporary and traditional jewellery shaped around craftsmanship, purity and customer trust.',
    image: img.jewellery,
    url: 'https://sunderjewellers.com/',
  },
  {
    name: 'Sunder Sterling',
    year: 'Today',
    desc: 'A contemporary chapter in the group’s jewellery story.',
    image: img.gold,
    url: 'https://startuptimes.net/sunder-sterling',
  },
];

export const collections = [
  { name: 'Contemporary', desc: 'Modern silhouettes for a generation that wears jewellery as a lifestyle statement.', image: img.gold },
  { name: 'Lightweight', desc: 'Elegant pieces designed for everyday usability, without losing their sparkle.', image: img.jewellery },
  { name: 'Bridal', desc: 'Statement bridal collections that carry the weight of tradition and celebration.', image: img.jewellery },
  { name: 'Men’s Jewellery', desc: 'Refined designs created for men who prefer understated, lasting style.', image: img.showroom },
  { name: 'Customised', desc: 'Bespoke creations made around a person, a story and a moment.', image: img.embroidery },
];

export const values = [
  {
    n: '01',
    title: 'Quality, always',
    text: 'Consistent standards of craftsmanship and purity across every collection – quality and customer satisfaction are non-negotiable.',
  },
  {
    n: '02',
    title: 'Relationships over sales',
    text: 'Long-term relationships built on honesty, transparency and personalised service, rather than a focus on sales alone.',
  },
  {
    n: '03',
    title: 'Tradition, reimagined',
    text: 'Inspiration from jewellery traditions across India – regional preferences honoured, with a modern aesthetic.',
  },
  {
    n: '04',
    title: 'Premium, fairly priced',
    text: 'Exceptional value through premium-quality jewellery offered at competitive prices.',
  },
];

export const market = [
  {
    title: 'From investment to lifestyle',
    text: 'Consumers who once viewed jewellery primarily as an investment now see it as a lifestyle statement.',
  },
  {
    title: 'Informed, research-led buyers',
    text: 'Younger buyers are more informed and conduct detailed research before making a purchase.',
  },
  {
    title: 'Elegance meets everyday use',
    text: 'They seek designs that balance elegance with everyday usability – and brands that listen.',
  },
];

export const people = [
  { name: 'Mahender Khurana', role: 'Entrepreneur & business leader' },
  { name: 'Harjinder Khurana', role: 'Family leadership' },
  { name: 'Gaurav Khurana', role: 'Business leadership' },
  { name: 'Kevin Khurana', role: 'Next generation' },
  { name: 'Mehul Khurana', role: 'Next generation' },
  { name: 'Manan Khurana', role: 'Next generation' },
];

export const media = [
  {
    source: 'Startup Times',
    kind: 'Featured founder story',
    title: 'From Four Employees to a Leading Jewellery Brand: The Rise of Sunder Group, Chandigarh',
    url: 'https://startuptimes.net/from-four-employees-to-a-leading-jewellery-brand-the-rise-of-sunder-group-chandigarh',
    image: img.trio,
    cta: 'Read the story',
  },
  {
    source: 'Startup Times',
    kind: 'Profile',
    title: 'Mahender Khurana – profile and stories',
    url: 'https://startuptimes.net/mahender-khurana',
    image: img.portrait,
    cta: 'View profile',
  },
  {
    source: 'Startup Times',
    kind: 'Brand',
    title: 'Sunder Group – the family enterprise',
    url: 'https://startuptimes.net/sunder-group',
    image: img.showroom,
    cta: 'Read more',
  },
  {
    source: 'Sunder Jewellers',
    kind: 'Official website',
    title: 'Explore the jewellery collections',
    url: 'https://sunderjewellers.com/',
    image: img.jewellery,
    cta: 'Visit website',
  },
];

export const tracks = [
  { title: 'Humko Sirf Tumse Pyaar Hai', kind: 'Song cover' },
  { title: 'Guruji Saanu Charnaan Vich Rakhiyo', kind: 'Devotional' },
];

// Add verified awards here, e.g.
// { year: '2024', title: 'Award name', by: 'Awarding organisation', text: 'Short description' }
export const awards = [];
