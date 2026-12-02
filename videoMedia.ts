export type ResolvedMedia =
  | { kind: 'video'; src: string }
  | { kind: 'iframe'; src: string }
  | { kind: 'image'; src: string };

function extractYoutubeId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  if (host === 'youtu.be') {
    const seg = url.pathname.split('/').filter(Boolean)[0];
    return seg || null;
  }
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    if (url.pathname === '/watch') {
      return url.searchParams.get('v');
    }
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live') {
      return parts[1] || null;
    }
  }
  return null;
}

function extractVimeoId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  if (host !== 'vimeo.com' && host !== 'player.vimeo.com') return null;
  const parts = url.pathname.split('/').filter(Boolean);
  const numeric = parts.find((p) => /^\d+$/.test(p));
  return numeric || null;
}

function extractGoogleDriveFileId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  if (host !== 'drive.google.com') return null;
  const match = url.pathname.match(/\/file\/d\/([^/]+)/);
  if (match?.[1]) return match[1];
  return url.searchParams.get('id');
}

export function resolveStoryMedia(rawUrl: string): ResolvedMedia {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { kind: 'image', src: '' };
  }

  if (trimmed.startsWith('data:video/')) {
    return { kind: 'video', src: trimmed };
  }
  if (trimmed.startsWith('data:image/')) {
    return { kind: 'image', src: trimmed };
  }

  if (/\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'video', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const ytId = extractYoutubeId(parsed);
    if (ytId) {
      return {
        kind: 'iframe',
        src: `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?rel=0&modestbranding=1`,
      };
    }

    const vimeoId = extractVimeoId(parsed);
    if (vimeoId) {
      return {
        kind: 'iframe',
        src: `https://player.vimeo.com/video/${encodeURIComponent(vimeoId)}`,
      };
    }

    const driveId = extractGoogleDriveFileId(parsed);
    if (driveId) {
      return {
        kind: 'iframe',
        src: `https://drive.google.com/file/d/${encodeURIComponent(driveId)}/preview`,
      };
    }
  } catch {
    // Non-URL relative asset paths (e.g. bundled .mp4 or .jpg)
  }

  return { kind: 'image', src: trimmed };
}
