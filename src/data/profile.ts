interface Profile {
  name: string;
  nameNative: string;
  alternateName: string;
  githubHandle: string;
  university: string;
  universityAbbreviation: string;
  universityUrl: string;
  field: string;
  role: string;
  email: string;
  bio: string[];
  researchSummary: string;
  photo?: { src: string; alt: string; srcset?: string; width?: number; height?: number };
  links: { label: string; href: string }[];
  researchInterests: string[];
  cv?: {
    src: string;
    updated?: string;
    previewPages: { src: string; width: number; height: number }[];
  };
}

const alternateName = 'Eason Song';
const githubHandle = 'EasonSong208';

export const profile: Profile = {
  name: 'Yixin Song',
  nameNative: '宋奕歆',
  alternateName,
  githubHandle,
  university: "Xi'an Jiaotong University",
  universityAbbreviation: 'XJTU',
  universityUrl: 'https://www.xjtu.edu.cn/',
  field: 'Artificial Intelligence',
  role: 'Undergraduate Student',
  email: 'songeason@stu.xjtu.edu.cn',
  bio: [
    `I am an undergraduate student majoring in Artificial Intelligence at Xi'an Jiaotong University (XJTU). I am fortunate to receive research guidance from Prof. Yicong He at XJTU and Prof. Yan Xia at the University of Science and Technology of China (USTC). I also go by ${alternateName} and use the handle ${githubHandle} on GitHub.`,
    'My research interests lie in robotics and embodied AI, with a particular focus on dexterous manipulation, robot learning, and 3D vision. I aim to develop robotic systems that can perceive, understand, and interact with the physical world reliably and skillfully.',
    'My research experience includes failure-aware 3D reconstruction, RGB-D robot perception, and autonomous exploration in challenging environments.',
  ],
  researchSummary: 'I am interested in developing robotic systems that can perceive, understand, and interact with the physical world reliably and skillfully.',
  photo: {
    src: '/images/yixin-song-560.webp',
    srcset: '/images/yixin-song-280.webp 280w, /images/yixin-song-560.webp 560w',
    alt: 'Portrait of Yixin Song',
    width: 560,
    height: 560,
  },
  links: [{ label: 'GitHub', href: `https://github.com/${githubHandle}` }],
  researchInterests: ['Dexterous Manipulation', 'Robot Learning & Embodied AI', '3D Vision & Robot Perception'],
  cv: {
    src: '/cv/yixin-song-cv.enc',
    previewPages: [
      { src: '/cv/yixin-song-cv-page-1.webp', width: 1019, height: 1440 },
      { src: '/cv/yixin-song-cv-page-2.webp', width: 1019, height: 1440 },
    ],
  },
};
