const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : undefined;

export const PROFILE = {
  brand: 'RAHIM',
  name: 'Mohamed Rahim',
  portrait: '/src/assets/images/mohamed_rahim_portrait_1797933956225.jpg',
  githubUsername: 'dev-ma-mohamad',
  githubUrl: 'https://github.com/dev-ma-mohamad',
  email: 'dev.ma.mohamad@gmail.com',
  linkedinLabel: 'Mohamed Rahim',
  // Only populate via VITE_LINKEDIN_URL when an exact profile URL is verified
  linkedinUrl: env?.VITE_LINKEDIN_URL?.trim() || null,
  // Download CV button only renders when a real CV PDF URL is configured
  cvUrl: env?.VITE_CV_URL?.trim() || null,
} as const;
