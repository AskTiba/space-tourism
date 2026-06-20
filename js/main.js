const nav = document.querySelector('#primary-navigation');
const toggle = document.querySelector('.mobile-nav-toggle');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const visible = nav.getAttribute('data-visible') === 'true';
    nav.setAttribute('data-visible', !visible);
    toggle.setAttribute('aria-expanded', !visible);
  });
}
