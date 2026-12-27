import { Modal } from '../modal/modal';

export class HouseModal extends Modal {
  openFor(house: HTMLElement) {
    // В карточке уже стоит фотография выбранного сезона.
    const source = house.querySelector('picture');
    if (!source) return;

    const picture = source.cloneNode(true) as HTMLPictureElement;
    const image = picture.querySelector('img')!;
    image.removeAttribute('class');
    image.removeAttribute('data-loading');
    image.loading = 'eager';
    this.element.querySelector('.house-image')?.replaceChildren(picture);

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
