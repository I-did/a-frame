import './styles/index';
import { initAccordion } from './components/accordion/accordion';
import { initSeasonSwitcher } from './components/season-switcher/season-switcher';
import { initHeader } from './sections/header/header';
import { updateHouses } from './sections/houses/houses';
import { initMapHouses, preloadMap, updateMap } from './sections/map/map';
import { initCallback } from './sections/callback/callback';
import { initActionLinks } from './components/action-link/action-link';
import { initHouseModal } from './components/house-modal/house-modal';

import.meta.glob('./sections/*/*.scss', { eager: true });

initHeader();
initAccordion();
initActionLinks();
initHouseModal();
initMapHouses();

initSeasonSwitcher({
  onIntent: preloadMap,
  onChange(season) {
    updateHouses(season);
    updateMap(season);
  },
});

initCallback();
