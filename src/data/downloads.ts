/**
 * Paste GitHub Release asset URLs here when builds are published.
 * Leave null to show "Coming soon" on that platform.
 */
export type PlatformId = 'mac' | 'windows' | 'linux';

export const downloadUrls: Record<PlatformId, string | null> = {
  mac: null,
  windows: null,
  linux: null,
};

export function getDownloadUrl(platform: PlatformId): string | null {
  return downloadUrls[platform];
}

export function isDownloadReady(platform: PlatformId): boolean {
  return Boolean(downloadUrls[platform]);
}
