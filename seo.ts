import { BIO, LAST_UPDATED, SHOWS, SITE_URL, SOCIALS, VIDEOS, thumb } from './content';
import { Show, Video } from './types';

export const PAGES: Record<string, { title: string; description: string; name: string }> = {
  '/': { name: 'Home', title: 'Cam Amos (Cameron Amos) | Minneapolis Stand-Up Comedian', description: 'Official site of Cam Amos (Cameron Amos), a stand-up comedian, writer and actor from Minneapolis. Watch his sketches, see show dates and book Cam.' },
  '/about': { name: 'About', title: 'About Cam Amos | Comedian, Writer & Actor from Minneapolis', description: 'Meet Cameron Amos, better known as Cam Amos: a comedian, writer and actor born in Minneapolis and raised in the Twin Cities suburbs.' },
  '/videos': { name: 'Videos', title: 'Cam Amos Videos | Comedy Sketches & Shorts', description: "Watch Cam Amos comedy sketches and shorts, including Flying America's WORST Airline, When a YN Graduates and How Food Delivery Drivers Be." },
  '/contact': { name: 'Contact', title: 'Book Cam Amos | Contact & Booking Inquiries', description: 'Book comedian Cam Amos (Cameron Amos) for a show or event, or just say hello. Send a booking inquiry straight from this page.' },
  '/privacy': { name: 'Privacy', title: 'Privacy Policy | Cam Amos', description: 'What cameronamos.com does with the details you send Cam Amos through the contact and city request forms, and how to have them deleted.' },
};

const personId = `${SITE_URL}/#cam-amos`;
const person = {
  '@type': 'Person', '@id': personId, name: 'Cameron Amos', alternateName: 'Cam Amos', url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/cam-amos-comedian-1600.webp`, jobTitle: ['Stand-up comedian', 'Writer', 'Actor'],
  description: BIO[0], birthPlace: { '@type': 'City', name: 'Minneapolis, Minnesota' }, sameAs: Object.values(SOCIALS),
};
const video = (v: Video) => ({
  '@type': 'VideoObject', name: v.title, description: v.description, thumbnailUrl: [thumb(v)], uploadDate: v.published,
  duration: `PT${Math.floor(v.seconds / 60)}M${v.seconds % 60}S`, embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`, creator: { '@id': personId },
});
const event = (s: Show) => {
  const [locality, region] = s.city.split(',').map(t => t.trim());
  return {
    '@type': 'ComedyEvent', name: `Cam Amos at ${s.venue}`, startDate: s.startTime ? `${s.date}T${s.startTime}` : s.date,
    eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: s.venue, address: { '@type': 'PostalAddress', addressLocality: locality, addressRegion: region, addressCountry: 'US' } },
    performer: { '@id': personId }, image: [`${SITE_URL}/og-image.jpg`], url: `${SITE_URL}/#shows`,
    ...(s.ticketLink && { offers: { '@type': 'Offer', url: s.ticketLink, availability: `https://schema.org/${s.soldOut ? 'SoldOut' : 'InStock'}` } }),
  };
};
export const upcoming = (today = new Date().toISOString().slice(0, 10)) => SHOWS.filter(s => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));

const graph = (path: string) => {
  const site = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Cam Amos', alternateName: 'Cameron Amos', url: `${SITE_URL}/`, publisher: { '@id': personId } };
  const crumbs = { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: PAGES[path]?.name, item: SITE_URL + path }] };
  if (path === '/') return [site, person, ...VIDEOS.slice(0, 3).map(video), ...upcoming().map(event)];
  if (path === '/about') return [{ '@type': 'ProfilePage', url: `${SITE_URL}/about`, dateModified: LAST_UPDATED, mainEntity: person }, crumbs];
  if (path === '/videos') return [...VIDEOS.map(video), { '@type': 'Person', '@id': personId, name: 'Cameron Amos', alternateName: 'Cam Amos', url: `${SITE_URL}/` }, crumbs];
  return [crumbs];
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const head = (path: string) => {
  const p = PAGES[path];
  if (!p) return '<title>Page not found | Cam Amos</title>\n    <meta name="robots" content="noindex" />';
  const url = SITE_URL + path, img = `${SITE_URL}/og-image.jpg`, alt = 'Cam Amos, stand-up comedian';
  const meta = (k: 'name' | 'property', n: string, c: string) => `<meta ${k}="${n}" content="${esc(c)}" />`;
  return [
    `<title>${esc(p.title)}</title>`, meta('name', 'description', p.description), `<link rel="canonical" href="${url}" />`,
    meta('property', 'og:type', path === '/about' ? 'profile' : 'website'), meta('property', 'og:url', url), meta('property', 'og:site_name', 'Cam Amos'),
    meta('property', 'og:title', p.title), meta('property', 'og:description', p.description), meta('property', 'og:image', img),
    meta('property', 'og:image:width', '1200'), meta('property', 'og:image:height', '630'), meta('property', 'og:image:alt', alt),
    meta('name', 'twitter:card', 'summary_large_image'), meta('name', 'twitter:title', p.title), meta('name', 'twitter:description', p.description), meta('name', 'twitter:image', img),
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph(path) }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};
