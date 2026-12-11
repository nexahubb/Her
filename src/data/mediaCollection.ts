import bambooMemoryImg from '../assets/images/bamboo_memory.jpg';
import blackDressPeaceImg from '../assets/images/black_dress_peace.jpg';
import burgundyGazeImg from '../assets/images/burgundy_gaze.jpg';
import burgundyLaughImg from '../assets/images/burgundy_laugh.jpg';
import goldenTogetherImg from '../assets/images/golden_together.jpg';
import grassSereneImg from '../assets/images/grass_serene.jpg';
import monumentProfileImg from '../assets/images/monument_profile.jpg';
import monumentSmileImg from '../assets/images/monument_smile.jpg';
import stairsFocusedImg from '../assets/images/stairs_focused.jpg';
import yellowDanceJoyImg from '../assets/images/yellow_dance_joy.jpg';

import clipBurgundyGlow from '../assets/clips/clip_burgundy_glow.mp4';
import clipGoldenHourUs from '../assets/clips/clip_golden_hour_us.mp4';
import clipJoyDance from '../assets/clips/clip_joy_dance.mp4';
import clipMeadowDream from '../assets/clips/clip_meadow_dream.mp4';
import clipNostalgicMonochrome from '../assets/clips/clip_nostalgic_monochrome.mp4';

import audioSuraYako from '../assets/audio/sauti_sol_sura_yako.m4a';
import audioMyBaby from '../assets/audio/bien_my_baby.m4a';
import audioMaCherie from '../assets/audio/bien_ma_cherie.m4a';
import audioNairobi from '../assets/audio/marioo_bien_nairobi.m4a';

export type PhotoShape = 'portrait' | 'arch' | 'leaf' | 'pill' | 'teardrop' | 'circle' | 'bowl';

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  imagePosition?: string;
  shape: PhotoShape;
  note: string;
  secretCompliment: string;
}

export interface CinemaReel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  posterUrl: string;
  personalNote: string;
  mood: string;
  isNostalgic?: boolean;
  playbackRate?: number;
}

export interface BienTrack {
  id: string;
  title: string;
  artist: string;
  audioUrl: string;
}

// Always starts on Track 0: "Sura Yako"
export const BIEN_PLAYLIST: BienTrack[] = [
  {
    id: 'sura-yako',
    title: 'Sura Yako',
    artist: 'Sauti Sol',
    audioUrl: audioSuraYako,
  },
  {
    id: 'my-baby',
    title: 'My Baby (feat. Ayra Starr)',
    artist: 'Bien',
    audioUrl: audioMyBaby,
  },
  {
    id: 'ma-cherie',
    title: 'Ma Chérie',
    artist: 'Bien',
    audioUrl: audioMaCherie,
  },
  {
    id: 'nairobi',
    title: 'Nairobi',
    artist: 'Marioo feat. Bien',
    audioUrl: audioNairobi,
  },
];

export const HERO_REELS = [
  {
    id: 'hero-burgundy',
    label: 'Your Smile',
    videoUrl: clipBurgundyGlow,
    posterUrl: burgundyGazeImg,
    caption: 'My favorite smile.',
  },
  {
    id: 'hero-golden',
    label: 'Golden Hour',
    videoUrl: clipGoldenHourUs,
    posterUrl: goldenTogetherImg,
    caption: 'Right beside you.',
  },
  {
    id: 'hero-nostalgic',
    label: 'Tiktoker wangu',
    videoUrl: clipNostalgicMonochrome,
    posterUrl: burgundyLaughImg,
    caption: 'Your No. 1 fan.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'staircase-embrace',
    title: 'On the Stairs',
    image: stairsFocusedImg,
    imagePosition: 'object-center',
    shape: 'portrait',
    note: 'Held close.',
    secretCompliment: 'Never getting tired of holding you.',
  },
  {
    id: 'monument-profile',
    title: 'Golden View',
    image: monumentProfileImg,
    imagePosition: 'object-[50%_22%]',
    shape: 'leaf',
    note: 'Yellow jacket & sun.',
    secretCompliment: 'Pretty from every angle.',
  },
  {
    id: 'monument-smile',
    title: 'Bright Day',
    image: monumentSmileImg,
    imagePosition: 'object-[50%_20%]',
    shape: 'pill',
    note: 'Glowing outdoors.',
    secretCompliment: 'You own every frame.',
  },
  {
    id: 'black-dress-peace',
    title: 'All Elegance',
    image: blackDressPeaceImg,
    imagePosition: 'object-[50%_22%]',
    shape: 'teardrop',
    note: 'Black dress & poise.',
    secretCompliment: 'So gorgeous.',
  },
  {
    id: 'bamboo-memory-frame',
    title: 'Carved Forever',
    image: bambooMemoryImg,
    imagePosition: 'object-center',
    shape: 'bowl',
    note: 'Pure love.',
    secretCompliment: 'Always yours.',
  },
];

export const CINEMA_REELS: CinemaReel[] = [
  {
    id: 'reel-nostalgic-monochrome',
    index: '01',
    title: 'Tiktoker wangu',
    subtitle: 'No. 1 fan',
    videoUrl: clipNostalgicMonochrome,
    posterUrl: burgundyLaughImg,
    personalNote: 'Your No. 1 fan.',
    mood: 'No. 1 Fan',
    isNostalgic: true,
    playbackRate: 0.9,
  },
  {
    id: 'reel-golden-us',
    index: '02',
    title: 'Golden Hour',
    subtitle: 'Walking & laughing',
    videoUrl: clipGoldenHourUs,
    posterUrl: goldenTogetherImg,
    personalNote: 'Sunlight, your laugh, and closeness.',
    mood: 'Warmth',
    playbackRate: 0.9,
  },
  {
    id: 'reel-burgundy-glow',
    index: '03',
    title: 'Smile & Glance',
    subtitle: 'Sweetest expressions',
    videoUrl: clipBurgundyGlow,
    posterUrl: burgundyLaughImg,
    personalNote: 'That bright laugh into a soft look.',
    mood: 'Sweet',
    playbackRate: 0.9,
  },
  {
    id: 'reel-meadow-dream',
    index: '04',
    title: 'Uhuru Park',
    subtitle: 'At the park',
    videoUrl: clipMeadowDream,
    posterUrl: grassSereneImg,
    personalNote: 'A lovely, calm evening at Uhuru Park.',
    mood: 'Calm',
    playbackRate: 0.9,
  },
  {
    id: 'reel-joy-dance',
    index: '05',
    title: 'Cheki msupa',
    subtitle: 'Pure glow',
    videoUrl: clipJoyDance,
    posterUrl: yellowDanceJoyImg,
    personalNote: 'Cheki msupa.',
    mood: 'Bright',
    playbackRate: 0.9,
  },
];
