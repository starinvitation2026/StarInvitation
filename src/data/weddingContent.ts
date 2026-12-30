export interface YouTubeWorkItem {
  id: string;
  embedId: string;
  title: string;
  sourceUrl: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  couple: string;
  city: string;
  rating: number;
  styleOrdered: string;
  quote: string;
}

/**
 * STRICTLY THESE 2 PORTFOLIO VIDEOS
 * Converted to YouTube embed format: https://www.youtube.com/embed/VIDEO_ID
 */
export const PORTFOLIO_VIDEOS: YouTubeWorkItem[] = [
  {
    id: 'design-1',
    embedId: '8CpkLmmAsLA',
    title: 'Design 1',
    sourceUrl: 'https://youtu.be/8CpkLmmAsLA',
  },
  {
    id: 'design-2',
    embedId: '65z8uTtFyb4',
    title: 'Design 2',
    sourceUrl: 'https://youtu.be/65z8uTtFyb4',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share Your Name, Number & Wedding Date',
    description:
      'Fill in the short 3-field form above. We connect on WhatsApp to understand your theme, preferred design, song, and event details.',
  },
  {
    number: '02',
    title: 'Approve Your Custom Video Draft',
    description:
      'Within 24–48 hours, receive a watermarked video draft on WhatsApp. Request any minor text, timing, or music tweaks freely.',
  },
  {
    number: '03',
    title: 'Receive HD Video Ready for WhatsApp & Instagram',
    description:
      'Get the crisp 1080p video optimised for WhatsApp forwards, family groups, and Instagram Reels with zero blur.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    couple: 'Aishwarya & Karan',
    city: 'Mumbai',
    rating: 5,
    styleOrdered: 'Custom Wedding Invite',
    quote:
      'Everyone in our family groups asked which studio made our invite. Delivered the first draft in 22 hours and changed our Sangeet timing twice without any fuss.',
  },
  {
    id: 't2',
    couple: 'Shruti & Nikhil',
    city: 'Bengaluru',
    rating: 5,
    styleOrdered: 'Illustrated Story Video',
    quote:
      'We wanted something warm and royal without looking old-fashioned. The custom video felt so genuinely us, and the WhatsApp quality stayed razor sharp.',
  },
  {
    id: 't3',
    couple: 'Palak & Raghav',
    city: 'Delhi NCR',
    rating: 5,
    styleOrdered: 'Multi-Event Invite',
    quote:
      'Getting separate Bride and Groom side versions plus clear event slides saved us days of stress. Transparent quote and genuinely quick WhatsApp support.',
  },
];
