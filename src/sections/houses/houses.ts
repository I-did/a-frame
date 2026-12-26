import { houseImage, type HouseId } from '../../data/houses';
import type { Season } from '../../components/season-switcher/season-switcher';

export function updateHouses(season: Season) {
  const images = document.querySelectorAll<HTMLImageElement>('.house__image');

  for (const image of images) {
    const id = Number(image.dataset.house) as HouseId;
    image.src = houseImage(id, season);
  }
}
