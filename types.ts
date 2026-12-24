export interface Show {
  date: string; // YYYY-MM-DD, the day of the show
  startTime?: string; // for example "20:00-06:00" (8pm Central in winter)
  city: string; // "Minneapolis, MN"
  venue: string;
  ticketLink?: string; // full https:// link. Leave out if tickets are at the door.
  soldOut?: boolean;
}

export interface Video {
  youtubeId: string;
  title: string;
  description: string;
  label: string; // the small badge: SKETCH or SHORT
  published: string; // exact upload time from YouTube
  seconds: number;
}
