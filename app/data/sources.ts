// The IFRS Foundation pages that every fact on this site comes from.
// Each fact names one of these by its short name, for example "standard",
// and the site shows a link to it next to the fact.

export const sources = {
  standard: {
    title: "IFRS 18 Presentation and Disclosure in Financial Statements (IFRS Foundation)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  project: {
    title: "Primary Financial Statements project page (IFRS Foundation)",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
  summary: {
    title: "IFRS 18 Project Summary, April 2024, PDF (IFRS Foundation)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
};

// The allowed short names: "standard", "project" or "summary"
export type SourceName = keyof typeof sources;
