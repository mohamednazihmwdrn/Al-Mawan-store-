import React, { useEffect, useState } from 'react';

type PackIndexEntry = [number, number, string]; // [offset, length, mimeType]

const resolvedBlobUrls = new Map<string, string>();
const inFlightPacks = new Map<string, Promise<void>>();
const loadedPacks = new Set<string>();
const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore listener error
    }
  });
}

export function getPackUrlForAsset(assetPath?: string): string | null {
  if (!assetPath || !assetPath.startsWith('/assets/decor/')) {
    return null;
  }
  const wpMatch = assetPath.match(/^\/assets\/decor\/wallpaper\/(w\d+)\//);
  if (wpMatch) {
    return `/assets/decor/packs/wallpaper_${wpMatch[1]}.pack`;
  }
  const catMatch = assetPath.match(/^\/assets\/decor\/([a-z0-9_]+)\//);
  if (!catMatch) {
    return null;
  }
  const dir = catMatch[1];
  switch (dir) {
    case 'wood_ps':
    case 'wood_pvc':
    case 'marble_sheets':
    case 'stickers_frosted':
    case 'stencils':
    case 'chipboard':
    case 'wood_mdf':
      return `/assets/decor/packs/decor_${dir}.pack`;
    case 'angles_trim':
    case 'decor_tools':
    case 'pvc_boxes':
    case 'stone_panels':
    case 'plant_tiles':
      return '/assets/decor/packs/decor_misc.pack';
    default:
      return null;
  }
}

export function ensureDecorPackLoaded(packUrl: string): Promise<void> {
  if (loadedPacks.has(packUrl)) {
    return Promise.resolve();
  }
  const existing = inFlightPacks.get(packUrl);
  if (existing) {
    return existing;
  }
  const promise = (async () => {
    const resp = await fetch(packUrl);
    if (!resp.ok) {
      throw new Error(`Failed to fetch decor pack ${packUrl}: ${resp.status}`);
    }
    const buf = await resp.arrayBuffer();
    if (buf.byteLength < 8) {
      throw new Error(`Invalid decor pack ${packUrl}`);
    }
    const view = new DataView(buf);
    const magic = String.fromCharCode(
      view.getUint8(0),
      view.getUint8(1),
      view.getUint8(2),
      view.getUint8(3)
    );
    if (magic !== 'MPK1') {
      throw new Error(`Unexpected pack magic ${magic} in ${packUrl}`);
    }
    const headerLen = view.getUint32(4, true);
    const headerStart = 8;
    const payloadStart = headerStart + headerLen;
    const headerBytes = new Uint8Array(buf, headerStart, headerLen);
    const index = JSON.parse(new TextDecoder('utf-8').decode(headerBytes)) as Record<
      string,
      PackIndexEntry
    >;

    for (const [assetPath, entry] of Object.entries(index)) {
      if (!resolvedBlobUrls.has(assetPath)) {
        const [offset, length, mimeType] = entry;
        const slice = buf.slice(payloadStart + offset, payloadStart + offset + length);
        const blobUrl = URL.createObjectURL(new Blob([slice], { type: mimeType || 'image/webp' }));
        resolvedBlobUrls.set(assetPath, blobUrl);
      }
    }
    loadedPacks.add(packUrl);
    notifyListeners();
  })()
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      inFlightPacks.delete(packUrl);
    });

  inFlightPacks.set(packUrl, promise);
  return promise;
}

export function getResolvedDecorAssetSync(assetPath?: string): string {
  if (!assetPath) return '';
  if (!assetPath.startsWith('/assets/decor/')) return assetPath;
  return resolvedBlobUrls.get(assetPath) || '';
}

export function useDecorAssetUrl(assetPath?: string): string {
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!assetPath || !assetPath.startsWith('/assets/decor/')) return;
    if (resolvedBlobUrls.has(assetPath)) return;

    let active = true;
    const onUpdate = () => {
      if (active) setTick((n) => n + 1);
    };
    listeners.add(onUpdate);

    const packUrl = getPackUrlForAsset(assetPath);
    if (packUrl) {
      void ensureDecorPackLoaded(packUrl);
    }

    return () => {
      active = false;
      listeners.delete(onUpdate);
    };
  }, [assetPath]);

  return getResolvedDecorAssetSync(assetPath);
}

interface DecorImgProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string;
}

export const DecorImg: React.FC<DecorImgProps> = ({
  src,
  alt = '',
  className = '',
  ...rest
}) => {
  const resolved = useDecorAssetUrl(src);
  if (!src) return null;
  if (!resolved) {
    return (
      <div
        className={`bg-slate-200/60 animate-pulse ${className}`}
        role="img"
        aria-label={alt || 'جاري التحميل'}
      />
    );
  }
  return <img src={resolved} alt={alt} className={className} {...rest} />;
};
