const cache = new Map<string, HTMLImageElement>();

export function preloadImage(url: string) {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData || cache.has(url)) return;

  const image = new Image();
  cache.set(url, image);
  image.src = url;

  void image.decode().catch(() => cache.delete(url));
}
