import { profile } from './profile';

export interface Project {
  slug: string;
  title: string;
  abstract: string;
  seo?: { title: string; description: string };
  authors?: string[];
  dates?: string;
  affiliation?: string;
  advisor?: string;
  cover?: { src: string; alt: string; srcset?: string; width?: number; height?: number };
  paper?: string;
  code?: string;
  video?: { src: string; poster?: string; captions?: string; watchUrl?: string };
  featured?: boolean;
  details?: string[];
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  paper: string;
  code?: string;
}

interface NewsItem {
  date: string;
  title: string;
  href?: string;
}

interface Honor {
  title: string;
  issuer?: string;
  date?: string;
}

interface Education {
  institution: string;
  program: string;
  division?: string;
  dates?: string;
  metrics?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    slug: 'failure-aware-3d-reconstruction',
    title: 'Failure-Aware 3D Reconstruction for Planetary Environments',
    seo: {
      title: 'Failure-Aware 3D Reconstruction',
      description: 'Yixin Song studies how calibration errors and intermittent localization failures affect 3D reconstruction in planetary environments.',
    },
    abstract: 'This research investigates robust 3D reconstruction in challenging planetary environments, where imperfect calibration and intermittent localisation failures can compromise geometric consistency.',
    dates: 'September 2026 – Present',
    affiliation: profile.university,
    advisor: 'Prof. Yicong He',
    featured: true,
    details: [
      'My work focuses on evaluating the robustness of existing 3D reconstruction and visual localisation methods, understanding their failure modes, and exploring recovery strategies for reliable geometric mapping.',
      'The broader goal is to develop trustworthy spatial representations that support robotic perception and autonomous operation in challenging environments.',
    ],
  },
  {
    slug: 'mars-analog-rover-exploration',
    title: 'Mars-Analog Rover Perception and Autonomous Exploration',
    seo: {
      title: 'Mars-Analog Rover Perception & Exploration',
      description: 'Yixin Song contributed to RGB-D perception, terrain segmentation, and field evaluation for a rover exploring Mars-analog terrain.',
    },
    abstract: 'This project explores robotic perception and autonomous exploration in Mars-analog environments using an RGB-D-equipped mobile robot.',
    dates: 'July 2026 – September 2026',
    affiliation: profile.university,
    cover: {
      src: '/images/mars-analog-rover-1280.webp',
      srcset: '/images/mars-analog-rover-480.webp 480w, /images/mars-analog-rover-800.webp 800w, /images/mars-analog-rover-1280.webp 1280w',
      alt: 'Green JetRover with an onboard display and robotic arm on a lab bench',
      width: 1280,
      height: 960,
    },
    code: 'https://github.com/EasonSong208/MarsRover-Semantic-Exploration',
    featured: true,
    details: [
      'We developed a ROS 2-based research platform integrating RGB-D perception, localisation and mapping, semantic terrain understanding, and autonomous navigation. I contributed to sensor integration, terrain segmentation, edge deployment, and real-world system evaluation.',
      'The system was implemented on an NVIDIA Jetson Orin NX and tested in challenging outdoor terrain. Through physical experiments, we investigated practical limitations of depth sensing, terrain representation, and conventional navigation methods in unstructured environments.',
    ],
  },
];
export const publications: Publication[] = [];
export const news: NewsItem[] = [];
export const honors: Honor[] = [
  {
    title: 'Honorable Mention',
    issuer: 'Mathematical Contest in Modeling (MCM), COMAP',
    date: '2026',
  },
  {
    title: 'First Prize (awarded twice)',
    issuer: 'University-Level Selection Round of the China Undergraduate Mathematical Contest in Modeling (CUMCM)',
    date: '2026',
  },
  {
    title: 'Special Prize (Team) and First Prize (Paper Competition)',
    issuer: 'CUPT Northwest Regional Competition',
    date: '2025',
  },
  {
    title: 'Special Prize (Individual and Team)',
    issuer: '16th China Undergraduate Physics Tournament (CUPT), Shaanxi Provincial Competition',
    date: '2025',
  },
];

export const education: Education[] = [
  {
    institution: profile.university,
    program: 'Bachelor of Engineering in Artificial Intelligence',
    division: 'College of Artificial Intelligence',
    dates: 'September 2025 – June 2029 (Expected)',
    metrics: [
      { label: 'GPA', value: '4.05/4.30' },
      { label: 'Average Score', value: '93.17/100' },
      { label: 'Comprehensive Rank', value: '5/82 (Top 6.1%)' },
    ],
  },
  {
    institution: profile.university,
    program: 'Young Gifted Programme',
    division: 'Pre-university Education',
    dates: 'September 2023 – July 2025',
  },
];
