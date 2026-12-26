import { houseImage } from '../../data/houses';
import type { Season } from '../../components/season-switcher/season-switcher';

export function updateHero(season: Season) {
  const image = document.querySelector<HTMLImageElement>('.hero__image');
  if (image) image.src = houseImage(1, season);
}
