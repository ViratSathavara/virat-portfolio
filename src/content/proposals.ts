export type Proposal = { token: string; client: string; problem: string; approach: string[]; workSlugs: string[]; quote: string; nextStep: string; expires: string };

/**
 * Private proposal pages at /p/<token>. `expires` is YYYY-MM-DD.
 * Generate a token: node -e "console.log(require('crypto').randomBytes(18).toString('base64url'))"
 * This file holds client details, so keep the repository private.
 */
export const proposals: Proposal[] = [];
