const seasons = ['winter', 'spring', 'summer', 'autumn'] as const;

export type Season = (typeof seasons)[number];

const storageKey = 'a-frame:season';

interface SeasonSwitcherOptions {
  onChange?: (season: Season) => void;
  onIntent?: (season: Season) => void;
}

export function initSeasonSwitcher({ onChange, onIntent }: SeasonSwitcherOptions = {}) {
  const group = document.querySelector<HTMLElement>('.seasons');
  const selector = '.seasons__button[data-season]';
  let hoverTimer: number | undefined;

  function applySeason(season: Season) {
    document.documentElement.dataset.season = season;
    group?.querySelector(`${selector}.active`)?.classList.remove('active');
    group?.querySelector(`${selector}[data-season="${season}"]`)?.classList.add('active');
    onChange?.(season);
  }

  applySeason(readSeason());
  if (!group) return;

  function getSeason(event: Event) {
    if (!(event.target instanceof Element)) return;
    
    const button = event.target.closest(selector);
    if (!button || button.classList.contains('active')) return;
    if (event instanceof PointerEvent && event.relatedTarget instanceof Node && button.contains(event.relatedTarget)) return;

    const season = button.getAttribute('data-season');
    return isSeason(season) ? season : undefined;
  }

  group.addEventListener('click', (event) => {
    clearTimeout(hoverTimer);
    const season = getSeason(event);
    if (!season) return;

    applySeason(season);
    saveSeason(season);
  });

  if (!onIntent) return;

  group.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse') return;
    
    const season = getSeason(event);
    if (!season) return;

    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => onIntent(season), 80);
  });

  group.addEventListener('pointerout', (event) => {
    if (event.pointerType === 'mouse' && getSeason(event)) clearTimeout(hoverTimer);
  });

  function preload(event: Event) {
    clearTimeout(hoverTimer);
    const season = getSeason(event);
    if (season) onIntent?.(season);
  }

  group.addEventListener('pointerdown', preload);
  group.addEventListener('focusin', preload);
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
