/**
 * Project & contact links.
 * Set `github` when the repo is public — the GitHub CTA will activate automatically.
 */
export const links = {
  github: null as string | null,
  email: 'mohmon.dev@gmail.com',
  telegram: 'https://t.me/mm_mohammad',
};

export function hasGithub(): boolean {
  return Boolean(links.github);
}
