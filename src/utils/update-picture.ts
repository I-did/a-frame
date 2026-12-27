export function mobileImageUrl(url: string) {
  return url.replace(/\.webp$/, '-mobile.webp');
}

function showImage(event: Event) {
  if (event.currentTarget instanceof HTMLImageElement) {
    event.currentTarget.removeAttribute('data-loading');
  }
}

export function updatePicture(image: HTMLImageElement, url: string) {
  if (image.getAttribute('src') === url) return;

  image.setAttribute('data-loading', '');
  image.addEventListener('load', showImage, { once: true });

  const mobile = image.closest('picture')?.querySelector('source');
  if (mobile) mobile.srcset = mobileImageUrl(url);
  image.src = url;
}
