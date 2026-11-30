export interface Project {
  id: 'ndaDocuments' | 'ndaLogistics' | 'bunkaDojo' | 'hispania' | 'purpleShift';
  image: string;
  confidential?: boolean;
  demoUrl?: string;
  codeUrl?: string;
  stack?: string[];
}

export const PROJECTS: Project[] = [
  { id: 'ndaDocuments', image: '/confidentialProject.webp', confidential: true },
  { id: 'ndaLogistics', image: '/confidentialProject.webp', confidential: true },
  {
    id: 'bunkaDojo',
    image: '/bunkaDojo.webp',
    demoUrl: 'https://www.bunkadojo.com',
    codeUrl: 'https://github.com/ddm19/BunkaTCG',
    stack: ['React', 'TypeScript', 'Stripe', 'Supabase'],
  },
  {
    id: 'hispania',
    image: '/hispania.webp',
    demoUrl: 'https://hispania.thedm.es',
    codeUrl: 'https://github.com/ddm19/rol',
    stack: ['React', 'TypeScript', 'Node.js', 'Stripe'],
  },
  {
    id: 'purpleShift',
    image: '/purpleShift.webp',
    demoUrl: 'https://purple-shift-polls.vercel.app',
    codeUrl: 'https://github.com/ddm19/PurpleShiftPolls',
    stack: ['React', 'TypeScript', 'Supabase'],
  },
];
