export type WeddingEventId = 'mehendi' | 'haldi' | 'marriage';

export interface WeddingEventConfig {
  id: WeddingEventId;
  order: number;
  label: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  description: string;
  highlights: string[];
  accentColor: string;
  /** Popup dock position on desktop so it never obstructs the 3D hero structure */
  popupPlacement: 'right' | 'left' | 'bottom-right';
  /** 3D position of the event pavilion center in world space */
  worldPosition: [number, number, number];
  /** Distance from camera to enter proximity zone */
  enterRadius: number;
  /** Larger distance to exit proximity zone (hysteresis prevents flickering) */
  exitRadius: number;
  /** Minimum forward facing dot product so passed pavilions close smoothly */
  enterFacingDot: number;
  exitFacingDot: number;
  /** Normalized scroll anchor for quick jump / reduced motion / progress markers */
  scrollTarget: number;
  /** Exact scroll range hint where the camera rests comfortably */
  scrollRange: [number, number];
}

export const BRAND_PALETTE = {
  iceSilver: '#DDE3E8',
  deepAubergine: '#3A0F34',
  marigold: '#EAAA00',
  aubergineDeep: '#20071C',
  aubergineLight: '#581A4F',
  marigoldSoft: '#F5C440',
  marigoldDeep: '#B87D00',
  goldBrass: '#C9982E',
  teakDark: '#3A2112',
  teakMid: '#59331C',
  graniteLight: '#9FA5A9',
  graniteDark: '#59555A',
  jasmine: '#F4F3EC',
  foliageDark: '#1E3D22',
  foliageBright: '#346331',
} as const;

export const WEDDING_CONFIG = {
  couple: {
    bride: 'Nandhu',
    brideFullName: 'Nandhini Sundaram',
    brideParents: 'Daughter of Sri Sundaram & Smt. Lakshmi',
    groom: 'Ajith',
    groomFullName: 'Ajith Krishnan',
    groomParents: 'Son of Sri Krishnan & Smt. Meenakshi',
    monogram: 'A & N',
    headline: 'Ajith & Nandhu',
    invitationTagline: 'With the blessings of our families & the grace of the divine',
    invitationMessage:
      'We warmly invite you and your family to share in our joy as two souls unite in sacred tradition, timeless music, and everlasting love beneath the floral mandapam.',
  },
  dates: {
    /** Exact ISO date-time with timezone offset used by the live countdown */
    muhurthamIso: '2027-02-14T09:30:00+05:30',
    displayDate: 'Sunday, 14 February 2027',
    muhurthamWindow: '9:30 AM – 10:45 AM IST',
    timezoneLabel: 'IST (UTC+5:30)',
  },
  venue: {
    name: 'Sri Padmavathi Heritage Mandapam',
    addressLine1: '18 Kapaleeshwarar Temple Road',
    addressLine2: 'Mylapore, Chennai, Tamil Nadu 600004',
    city: 'Chennai',
    landmark: 'Opposite the East Gopuram Courtyard Gardens',
    phone: '+91 44 2498 0108',
    coordinates: {
      lat: 13.0339,
      lng: 80.2699,
    },
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=13.0339,80.2699&z=15&output=embed',
    googleMapsOpenUrl:
      'https://www.google.com/maps/search/?api=1&query=13.0339,80.2699',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=13.0339,80.2699',
  },
  /** Door opening occupies normalized scroll [0, doorEnd] */
  scroll: {
    doorOpenStart: 0.0,
    doorOpenEnd: 0.19,
    totalHeightVh: 980,
  },
  events: [
    {
      id: 'mehendi',
      order: 1,
      label: 'Mehendi',
      title: 'Mehendi Ceremony',
      subtitle: 'An Evening of Henna, Music & Verdant Silk',
      date: 'Friday, 12 February 2027',
      time: '4:30 PM – 8:30 PM IST',
      venue: 'Jasmine Pavilion, West Courtyard Garden',
      dressCode: 'Emerald, Deep Aubergine & Antique Gold',
      description:
        'Gather beneath jasmine-draped canopies and glowing brass lanterns as intricate bridal henna blooms alongside live Carnatic percussion, floral swings, and aromatic South Indian filter coffee.',
      highlights: [
        'Traditional organic bridal & guest henna artists',
        'Live Nadaswaram & acoustic evening ensemble',
        'Garden brass urulis, silk oonjal swing & filter kaapi bar',
      ],
      accentColor: '#6EA36A',
      popupPlacement: 'right',
      worldPosition: [-4.8, 1.8, -7.2],
      enterRadius: 11.2,
      exitRadius: 12.8,
      enterFacingDot: 0.42,
      exitFacingDot: 0.24,
      scrollTarget: 0.45,
      scrollRange: [0.36, 0.52],
    },
    {
      id: 'haldi',
      order: 2,
      label: 'Haldi',
      title: 'Haldi Ceremony',
      subtitle: 'Golden Turmeric Blessings Under Marigold Skies',
      date: 'Saturday, 13 February 2027',
      time: '9:00 AM – 12:00 PM IST',
      venue: 'Saffron Arcade, East Sunlit Court',
      dressCode: 'Marigold Yellow, Ivory & Warm Silver',
      description:
        'Step into a sun-drenched sanctuary framed by cascading marigold garlands and shimmering turmeric bowls. Join both families for joyful blessings, rosewater showers, and festive morning melodies.',
      highlights: [
        'Sacred turmeric, sandalwood & rosewater blessing ritual',
        'Cascading fresh marigold drapes & brass pot displays',
        'Traditional banana-leaf tiffin brunch',
      ],
      accentColor: BRAND_PALETTE.marigold,
      popupPlacement: 'left',
      worldPosition: [4.8, 1.8, -22.2],
      enterRadius: 11.2,
      exitRadius: 12.8,
      enterFacingDot: 0.42,
      exitFacingDot: 0.24,
      scrollTarget: 0.65,
      scrollRange: [0.57, 0.72],
    },
    {
      id: 'marriage',
      order: 3,
      label: 'Wedding',
      title: 'Sacred Marriage Muhurtham',
      subtitle: 'The Grand Temple Mandapam Ceremony',
      date: 'Sunday, 14 February 2027',
      time: 'Muhurtham: 9:30 AM – 10:45 AM IST',
      venue: 'Main Gopuram Mandapam, Sri Padmavathi Heritage',
      dressCode: 'Kanjeevaram Silk, Veshti & Traditional Finery',
      description:
        'Beneath carved temple pillars adorned with fresh jasmine and marigold blooms, Ajith Krishnan and Nandhini Sundaram take their sacred vows around the glowing homam fire. Your gracious presence is our greatest blessing.',
      highlights: [
        'Oonjal ceremony & exchange of floral garlands (Maalai Maatral)',
        'Sacred Mangalya Dharanam & Saptapadi around the homam',
        'Grand Sadhya feast on banana leaves at 11:30 AM',
      ],
      accentColor: BRAND_PALETTE.marigold,
      popupPlacement: 'bottom-right',
      worldPosition: [0, 2.3, -44.0],
      enterRadius: 14.5,
      exitRadius: 16.5,
      enterFacingDot: 0.55,
      exitFacingDot: 0.35,
      scrollTarget: 0.88,
      scrollRange: [0.78, 1.0],
    },
  ] satisfies WeddingEventConfig[],
} as const;

export interface CameraKeyframe {
  t: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

/**
 * Carefully choreographed spline camera keyframes along the continuous South Indian wedding venue.
 * - [0.00 -> 0.19]: Temple doors open while visitor steps softly up to the glowing threshold.
 * - [0.24 -> 0.34]: Grand courtyard reveal along the lotus water channel.
 * - [0.39 -> 0.50]: Natural pause & curved framing of the Mehendi pavilion (LEFT).
 * - [0.58 -> 0.70]: Natural pause & curved framing of the Haldi pavilion (RIGHT).
 * - [0.78 -> 1.00]: Majestic axial approach to the Wedding Mandapam centerpiece.
 */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { t: 0.0, position: [0, 2.55, 29.4], lookAt: [0, 2.9, 18.0], fov: 46 },
  { t: 0.1, position: [0, 2.5, 27.6], lookAt: [0, 2.85, 16.5], fov: 45 },
  { t: 0.19, position: [0, 2.45, 24.4], lookAt: [0, 2.65, 10.0], fov: 46 },
  { t: 0.27, position: [0, 2.42, 16.6], lookAt: [0, 2.45, -2.0], fov: 48 },
  { t: 0.35, position: [-0.2, 2.38, 6.2], lookAt: [-2.2, 2.0, -5.6], fov: 48 },
  { t: 0.42, position: [-0.15, 2.3, -1.0], lookAt: [-4.9, 1.85, -7.2], fov: 48 },
  { t: 0.47, position: [-0.1, 2.28, -2.2], lookAt: [-4.9, 1.85, -7.4], fov: 48 },
  { t: 0.54, position: [0.05, 2.4, -10.8], lookAt: [2.4, 2.0, -21.0], fov: 48 },
  { t: 0.62, position: [0.15, 2.3, -16.2], lookAt: [4.9, 1.85, -22.2], fov: 48 },
  { t: 0.68, position: [0.1, 2.28, -17.4], lookAt: [4.9, 1.85, -22.4], fov: 48 },
  { t: 0.76, position: [0.0, 2.58, -27.2], lookAt: [0.0, 2.48, -44.0], fov: 47 },
  { t: 0.87, position: [0.0, 2.62, -33.2], lookAt: [0.0, 2.55, -44.2], fov: 46 },
  { t: 0.94, position: [0.0, 2.85, -32.2], lookAt: [0.0, 2.5, -44.2], fov: 46 },
  { t: 1.0, position: [0.0, 3.25, -30.8], lookAt: [0.0, 2.45, -44.2], fov: 48 },
];

export const JUMP_STOPS = [
  { id: 'entrance', label: 'Entrance', scrollTarget: 0.0 },
  { id: 'mehendi', label: 'Mehendi', scrollTarget: 0.45 },
  { id: 'haldi', label: 'Haldi', scrollTarget: 0.65 },
  { id: 'marriage', label: 'Mandapam', scrollTarget: 0.88 },
] as const;
