export type MockupId = 'documents' | 'logistics';

export interface Project {
  id: string;
  mockup?: MockupId;
  image?: string;
  confidential?: boolean;
  url?: string;
}

export const PROJECTS: Project[] = [
  { id: 'ndaDocuments', mockup: 'documents', confidential: true },
  { id: 'ndaLogistics', mockup: 'logistics', confidential: true },
];
