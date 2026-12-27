export function initHeader() {
  const mobileMenuButton = document.querySelector('.header__burger');
  const mobileMenu = document.querySelector('.header__nav');
  
  if (!mobileMenuButton || !mobileMenu) return;

  mobileMenuButton.addEventListener('click', toggleMenu);
  mobileMenu.addEventListener('click', (e) => {
    if (!(e.target instanceof HTMLAnchorElement)) return;
    if (!e.target.href.includes('#')) return;
    
    if (mobileMenu.classList.contains('active')) toggleMenu();
  });
  
  function toggleMenu() {
    const expanded = mobileMenu?.classList.toggle('active');
    mobileMenuButton?.setAttribute('aria-expanded', String(expanded));
  }
}
