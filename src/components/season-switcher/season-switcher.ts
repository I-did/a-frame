const seasons = ['winter', 'spring', 'summer', 'autumn'] as const;

export type Season = (typeof seasons)[number];

const storageKey = 'a-frame:season';

export function initSeasonSwitcher(onChange?: (season: Season) => void) {

  const seasonsBlockClassName = 'seasons';
  const seasonButtonClassName = `${seasonsBlockClassName}__button`;
  const seasonButtonActiveClassName = 'active';

  const initial = readSeason();
  const seasonsBlock = document.querySelector(`.${seasonsBlockClassName}`);

  seasonsBlock?.addEventListener('click', e => {
    if (!(e.target instanceof Element)) return;

    const target = e.target.closest(`.${seasonButtonClassName}:not(.${seasonButtonActiveClassName})`);
    if (!target) return;

    const selectedSeason = target.getAttribute('data-season');
    if (!selectedSeason || !isSeason(selectedSeason)) return;

    applySeason(selectedSeason);
    saveSeason(selectedSeason);
  });

  applySeason(initial);

  function applySeason(season: Season) {
    document.documentElement.dataset.season = season;
    onChange?.(season);

    document.querySelector(`.${seasonButtonClassName}.${seasonButtonActiveClassName}`)?.classList.remove(seasonButtonActiveClassName);
    document.querySelector(`.${seasonButtonClassName}[data-season="${season}"]`)?.classList.add(seasonButtonActiveClassName);
  }
}

function isSeason(value: string | null): value is Season {
  return seasons.some((season) => season === value);
}

function readSeason(): Season {
  try {
    const saved = localStorage.getItem(storageKey);
    return isSeason(saved) ? saved : 'winter';
  } catch {
    return 'winter';
  }
}

function saveSeason(season: Season) {
  try {
    localStorage.setItem(storageKey, season);
  } catch (e) {
    console.warn(e);
  }
}
