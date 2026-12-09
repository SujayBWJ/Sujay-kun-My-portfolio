export interface StatItem {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface ProfileData {
  wordmark: string;
  name: string;
  fullName: string;
  role: string;
  headline: string;
  location: string;
  education: string;
  tagline: string;
  status: string;
  heroIntroLine1: string;
  heroIntroLine2: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  enjoyBuilding: string[];
  stats: StatItem[];
  contactEmail: string;
  githubUrl: string;
  linkedinUrl: string;
  disclaimer: string;
}

export const PROFILE: ProfileData = {
  wordmark: 'SUJAY.BWJ // PORTFOLIO',
  name: 'Sujay',
  fullName: 'Sujay Bharadwaj',
  role: 'Backend-focused Developer & Builder',
  headline: 'Backend Engineer | UI/UX & Graphics Designer | System Design & DSA',
  location: 'Mandya, Karnataka, India',
  education: 'B.E. Computer Science & Business Systems — PES College of Engineering, Mandya (2024–2028)',
  tagline: 'I like building cool stuff',
  status: 'OPEN TO SWE / FULL-STACK INTERNSHIPS',
  heroIntroLine1: 'Backend-focused Developer & Builder — I like building cool stuff.',
  heroIntroLine2:
    'CSBS undergraduate at PESCE Mandya engineering APIs, agentic payment gateways, and full-stack web systems from Figma flow to deployed backend.',
  aboutHeading: 'Idea → Interface → Working System.',
  aboutParagraphs: [
    'I am Sujay Bharadwaj, a Computer Science & Business Systems undergraduate at PES College of Engineering, Mandya, focused on backend engineering, full-stack product delivery, and Data Structures & Algorithms in C++.',
    'My work spans autonomous agent-to-provider payment gateways (Threshold on x402 & Algorand), campus study and DOCX report verification platforms (Anvay), and explainable PyTorch network classifiers. Alongside engineering, I lead web development at GDG on Campus PESCE and founded the college E-Cell in collaboration with E-Cell, IIT Bombay.',
  ],
  enjoyBuilding: [
    'Autonomous API gateways, x402 micropayments & backend services',
    'Full-stack platforms in TypeScript (Hono/Node) & Python (FastAPI/Flask)',
    'Clean SQLite/PostgreSQL data models & reliable validation workflows',
    'Product-focused UI/UX flows in Figma paired with algorithmic C++ fundamentals',
  ],
  stats: [
    {
      label: 'C++ DSA Problems',
      value: '200+',
    },
    {
      label: 'Public GitHub Repos',
      value: '14',
    },
    {
      label: 'Hacksprint 5.0',
      value: 'Winner',
    },
  ],
  contactEmail: 'sujaybharadwaj.dev@gmail.com',
  githubUrl: 'https://github.com/SujayBWJ',
  linkedinUrl: 'https://www.linkedin.com/in/sujbwj/',
  disclaimer:
    'Unofficial One Piece fan tribute. Not affiliated with or endorsed by Eiichiro Oda, Shueisha or Toei Animation.',
};
