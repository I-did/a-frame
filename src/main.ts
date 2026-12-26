import './styles/index';
import { initSeasonSwitcher } from './components/season-switcher/season-switcher';
import { initHeader } from './sections/header/header';
import { updateHero } from './sections/hero/hero';
import { updateHouses } from './sections/houses/houses';
import { initMapHouses, updateMap } from './sections/map/map';
import { initCallback } from './sections/callback/callback';
import { initActionLinks } from './components/action-link/action-link';
import { initHouseModal } from './components/house-modal/house-modal';

import.meta.glob('./sections/*/*.scss', { eager: true });

initHeader();
initActionLinks();
initHouseModal();
initMapHouses();

initSeasonSwitcher((season) => {
  updateHero(season);
  updateHouses(season);
  updateMap(season);
});

initCallback();
