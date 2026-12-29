import { Project, SocialLink } from '../types';

export const DESIGNER_INFO = {
  name: "Zyad Waleed",
  email: "Zyadwz20033@gmail.com",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'vimeo', name: 'Vimeo', url: 'https://vimeo.com', icon: 'Video' },
  { id: 'artstation', name: 'ArtStation', url: 'https://artstation.com', icon: 'Palette' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/zyadwaleeds.art?evlk=MWZuN3NuNzlqM3k5Mw==', icon: 'Instagram' },
  { id: 'twitter', name: 'X / Twitter', url: 'https://twitter.com', icon: 'Twitter' },
  { id: 'youtube', name: 'YouTube', url: 'https://youtube.com', icon: 'Youtube' }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'RAHIL',
    subtitle: 'Graduation Project',
    coverImage: '/images/Rahil.png',
    fullVideoUrl: 'https://player.vimeo.com/video/1232814191?h=6b59f48576',
    description: 'Original animation graduation project exploring cinematic visual development, silhouette language, and expressive character storytelling.',
  },
  {
    id: 'proj-2',
    title: 'Sia Events',
    subtitle: '2D Animator / FX Animator',
    coverImage: '/images/SIA.png',
    fullVideoUrl: 'https://player.vimeo.com/video/1130604516?autoplay=1&loop=1&autopause=0',
    description: 'Original animation graduation project exploring cinematic visual development, silhouette language, and expressive character storytelling.',
  },
  {
    id: 'proj-3',
    title: 'Illustrations',
    coverImage: '/images/Personal/wildwood.jpg',
    description: 'A curated collection of personal illustrations and visual exploration.',
    galleryImages: [
      { src: '/images/Personal/wildwood.jpg' },
      { src: '/images/Personal/Soldiers of hades 2.jpg' },
      { src: '/images/Personal/self portrait v5.jpg' },
      { src: '/images/Personal/sharm el sheikh.png' },
      { src: '/images/Personal/ferran.jpg' },
      { src: '/images/Personal/sigma final.jpg' },
      { src: '/images/Personal/mine black.jpg' },
      { src: '/images/Personal/Illustration3.jpg' },
      { src: '/images/Personal/bball.jpg' },
    ],
  },
  {
    id: 'proj-4',
    title: 'Character Design',
    coverImage: '/images/CharacterDesign/EcoSys line up final.jpg',
    description: 'Character lineups and stylized character design studies.',
    galleryImages: [
      { src: '/images/CharacterDesign/EcoSys line up final.jpg' },
      { src: '/images/CharacterDesign/b 2 line up.jpg' },
      { src: '/images/CharacterDesign/full fish.jpg' },
      { src: '/images/CharacterDesign/pos.jpg' },
      { src: '/images/CharacterDesign/spikey.jpg' },
      { src: '/images/CharacterDesign/ms ro7.jpg' },
      { src: '/images/CharacterDesign/ms robot.jpg' },
      { src: '/images/CharacterDesign/dragon mod.jpg' },
    ],
  },
  {
    id: 'proj-6',
    title: 'Animation',
    subtitle: 'Animation Showreel',
    coverImage: '/images/ANIMATION.png',
    fullVideoUrl: 'https://player.vimeo.com/video/1247627615?h=f4c73415c3',
    description: 'Original animation graduation project exploring cinematic visual development, silhouette language, and expressive character storytelling.',
  },
  {
    id: 'proj-7',
    title: 'Mr. Hen’s Next Fight ',
    subtitle: 'Director, story artist, animator, bg layouts',
    coverImage: '/images/MrHen.jpg',
    fullVideoUrl: 'https://player.vimeo.com/video/1251104391?h=ca1fe7a590',
    description: "Mr. Hen's Next Fight — animated project.",
  },
];
