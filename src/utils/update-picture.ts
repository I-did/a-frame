export function updatePicture(image: HTMLImageElement, url: string) {
  const mobile = image.closest('picture')?.querySelector('source');
  if (mobile) mobile.srcset = url.replace(/\.webp$/, '-mobile.webp');
  image.src = url;
}
