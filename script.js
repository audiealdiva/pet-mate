const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = navLinks.querySelectorAll('a');
const form = document.querySelector('.adopt-form');
const messageBar = document.getElementById('messageBar');

function setNavLinksTop() {
  const navbarHeight = navbar.offsetHeight;
  navLinks.style.top = navbarHeight + 'px';
  navLinks.style.setProperty('--navbar-height', navbarHeight + 'px');
}

window.addEventListener('load', setNavLinksTop);
window.addEventListener('resize', setNavLinksTop);

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');

  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', !expanded);
});

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  messageBar.classList.remove('hidden');

  setTimeout(() => {
    messageBar.classList.add('hidden');
  }, 3000);
});
