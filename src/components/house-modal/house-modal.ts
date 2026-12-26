import { Modal } from '../modal/modal';

export class HouseModal extends Modal {
  openFor(house: HTMLElement) {
    // В карточке уже стоит фотография выбранного сезона.
    const source = house.querySelector<HTMLImageElement>('.house__image');
    if (!source) return;

    const image = new Image();
    image.src = source.src;
    image.alt = source.alt;
    this.element.querySelector('.house-image')?.replaceChildren(image);

    for (const field of ['title', 'guests', 'price']) {
      const value = house.querySelector(`.house__${field}`);
      const target = this.element.querySelector(`.house-data__${field}`);
      if (target) target.textContent = value?.textContent.trim() ?? '';
    }

    const descr = this.element.querySelector('.house-data__descr');
    if (descr) descr.textContent = house.dataset.descr ?? '';

    super.open();
  }
}

export function initHouseModal() {
  const element = document.querySelector<HTMLElement>('#house-modal');
  if (!element) return;

  const modal = new HouseModal(element);

  for (const house of document.querySelectorAll<HTMLElement>('.house')) {
    house.querySelector('.house__open')?.addEventListener('click', () => modal.openFor(house));
  }
}
