import { updatePicture } from '../../utils/update-picture';
import type { Season } from '../../components/season-switcher/season-switcher';

export function updateHouses(season: Season) {
  const images = document.querySelectorAll<HTMLImageElement>('.house__image');

  for (const image of images) {
    const id = image.dataset.house;
    if (!id) continue;

    const src = `${import.meta.env.BASE_URL}images/${season}/house-${id}.webp`;
    updatePicture(image, src);
  }
}
