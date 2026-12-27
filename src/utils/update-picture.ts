function showImage(event: Event) {
  if (event.currentTarget instanceof HTMLImageElement) {
    event.currentTarget.removeAttribute('data-loading');
  }
}

export function updatePicture(image: HTMLImageElement, url: string) {
  if (image.getAttribute('src') === url) return;

  // При смене сезона браузер может показывать старый кадр до загрузки нового.
  image.setAttribute('data-loading', '');
  image.addEventListener('load', showImage, { once: true });

  const mobile = image.closest('picture')?.querySelector('source');
  if (mobile) mobile.srcset = url.replace(/\.webp$/, '-mobile.webp');
  image.src = url;
}
