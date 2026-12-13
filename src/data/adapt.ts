// ADAPT-Nan has its own website, published from a separate repository.
export const adaptSite = 'https://adapt-nan.github.io/';

// Sections of that one-page site, by the old /adapt/<page> address.
const sections: Record<string, string> = {
  about: 'about',
  research: 'research',
  curriculum: 'learning',
  resources: 'resources',
  contacts: 'team',
};

export const adaptUrl = (page?: string) => (page && sections[page] ? `${adaptSite}#${sections[page]}` : adaptSite);
