import { Show, Video } from './types';

/* ---------- Edit this file to update the site ---------- */

export const SITE_URL = 'https://www.cameronamos.com';
export const LAST_UPDATED = '2026-12-23'; // change this when you change the words or videos

// The booking address already shown on your TikTok profile.
export const BOOKING_EMAIL = 'camamosbooking@gmail.com';

// Paste a form service's address here (Formspree, FormSubmit...) and both forms will deliver to it.
// While it is empty, the forms open the visitor's own email app with the message already written.
export const FORM_ENDPOINT = '';

export const SOCIALS = {
  instagram: 'https://www.instagram.com/iamcameronamos/',
  tiktok: 'https://www.tiktok.com/@iamcameronamos',
  youtube: 'https://www.youtube.com/@iamcameronamos',
};

// Only real, confirmed dates. Past dates drop off the site by themselves. Example:
// { date: '2027-02-12', startTime: '20:00-06:00', city: 'Minneapolis, MN', venue: 'Venue name', ticketLink: 'https://...' },
export const SHOWS: Show[] = [];

export const BIO = [
  'Cameron Amos, better known as Cam Amos, is a comedian, writer & actor born in Minneapolis and raised in the suburbs of the Twin Cities, where navigating different environments and perspectives helped shape his distinct comedic voice. Drawing from real-life experiences, culture, and everyday observations, Cam blends authenticity with sharp timing and storytelling.',
  'He has amassed millions of views online and built nearly 40,000 followers across social media platforms, with viral stand-up clips and comedy sketches resonating with a wide audience. Cam performs stand-up comedy across the U.S. while continuing to grow his digital presence through original content on TikTok, Instagram, and YouTube.',
];

// The first three show on the home page. All of them show on /videos.
export const VIDEOS: Video[] = [
  { youtubeId: 'x8D-e1IhHIY', title: "Flying America's WORST Airline (COMEDY)", description: 'Cam Amos tells his Spirit Airlines horror story.', label: 'SKETCH', published: '2023-06-12T15:00:34-07:00', seconds: 189 },
  { youtubeId: 'Gch6xIukMuM', title: 'When a YN Graduates', description: 'A Cam Amos comedy short about graduation day.', label: 'SHORT', published: '2025-08-31T11:01:29-07:00', seconds: 71 },
  { youtubeId: 'v1pf8g4EESM', title: 'How Food Delivery Drivers Be', description: 'Cam Amos on delivery drivers who do everything but drop off the food.', label: 'SHORT', published: '2025-11-05T13:50:55-08:00', seconds: 99 },
  { youtubeId: 'KOgx8GyXu78', title: 'Packing Is Stressful', description: 'A Cam Amos comedy short about packing for a flight.', label: 'SHORT', published: '2024-04-03T07:47:36-07:00', seconds: 16 },
  { youtubeId: 'kpj9wkGhd7Q', title: 'That Bad Kid in Class', description: 'Every school has that one bad kid in class. A Cam Amos sketch.', label: 'SHORT', published: '2023-10-17T06:19:11-07:00', seconds: 45 },
  { youtubeId: '5WBY_YxIkO4', title: 'When the Roommate Too Big', description: 'A Cam Amos comedy sketch about living with a roommate.', label: 'SHORT', published: '2023-10-19T07:46:34-07:00', seconds: 59 },
  { youtubeId: 'KqXW6hiTMMQ', title: 'Pulling Up to Work Like', description: 'A six-second Cam Amos comedy short about getting to work.', label: 'SHORT', published: '2023-11-04T09:37:32-07:00', seconds: 6 },
];
export const thumb = (v: Video) => `https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg`;
