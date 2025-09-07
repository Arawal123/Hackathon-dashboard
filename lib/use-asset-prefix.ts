'use client'
export function useAssetPrefix(): string {
  if (typeof window === 'undefined') return '';
  // If hosted on GitHub Pages under /<repo>, prefix should be '/<repo>'.
  const parts = window.location.pathname.split('/').filter(Boolean);
  // When path is /<repo>/... => parts[0] is repo name
  if (window.location.hostname.endsWith('github.io') && parts.length > 0) {
    return '/' + parts[0];
  }
  return '';
}
