/**
 * Anti-scraping Email Protection & Contact Config
 * 
 * Email is obfuscated as Base64 to prevent raw regex web scrapers
 * (e.g. /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/) from harvesting
 * email addresses from static HTML/DOM or JS bundle strings.
 */

// Base64 encoded 'abhiyan@txstate.edu'
const ENCODED_EMAIL = "YWJoaXlhbkB0eHN0YXRlLmVkdQ==";

export const CONTACT_CONFIG = {
  name: "Abhiyan Sapkota",
  displayEmailUser: "abhiyan",
  displayEmailDomain: "txstate.edu",
  location: "San Marcos, TX",
  githubUrl: "https://github.com/abhK0D3",
  linkedinUrl: "https://linkedin.com", // Customizable by user
  resumePdfPath: "/Abhiyan_Sapkota_Resume.pdf"
};

/**
 * Safely decodes email in-memory only when triggered by explicit user interaction (e.g., click/copy).
 */
export function getDecodedEmail(): string {
  try {
    return atob(ENCODED_EMAIL);
  } catch (e) {
    return `${CONTACT_CONFIG.displayEmailUser}@${CONTACT_CONFIG.displayEmailDomain}`;
  }
}
