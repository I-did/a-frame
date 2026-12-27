import { bindPrepositions } from '../../utils/bind-prepositions';
import { preloadImage } from '../../utils/preload-image';
import { mobileImageUrl, updatePicture } from '../../utils/update-picture';
import type { Season } from '../../components/season-switcher/season-switcher';

const image = document.querySelector<HTMLImageElement>('.map__image');
const descr = document.querySelector('.map .section-heading__descr');

const descriptions: Record<Season, string> = {
  winter: descr?.textContent ?? '',
  spring: 'Звон капели, первая зелень и утренний кофе на залитой солнцем террасе',
  summer: 'Запах хвои, тёплый ветер и долгие вечера у костра под звёздным небом',
  autumn: 'Шорох листвы, шум дождя по крыше и горячий чай у панорамного окна',
};

export function initMapHouses() {
  for (const area of document.querySelectorAll<SVGGElement>('.map__house')) {
    const house = document.getElementById(`house-${area.dataset.house}`);
    const button = house?.querySelector<HTMLButtonElement>('.house__open');
    if (!button) continue;

    area.addEventListener('click', () => button.click());
    area.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat) button.click();
    });
  }
}

function getMapImageUrl(season: Season) {
  return `${import.meta.env.BASE_URL}images/${season}/map.webp`;
}

export function preloadMap(season: Season) {
  if (!image) return;

  const media = image.closest('picture')?.querySelector('source')?.media;
  const url = getMapImageUrl(season);

  preloadImage(media && matchMedia(media).matches ? mobileImageUrl(url) : url);
}

export function updateMap(season: Season) {
  if (image) updatePicture(image, getMapImageUrl(season));
  if (descr) {
    const text = descriptions[season];
    descr.textContent = import.meta.env.PROD ? bindPrepositions(text) : text;
  }
}
