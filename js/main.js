const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
// 1. Hamburger opens/closes the menu
navToggle.addEventListener('click', () => {
const isOpen = siteNav.classList.toggle('open'); // toggle returns true if the class is now ON
navToggle.setAttribute('aria-expanded', isOpen);
navToggle.innerHTML = isOpen ? '&times;' : '&#9776;'; // X when open, hamburger when closed
});
// 2. Close the menu after tapping a link
siteNav.addEventListener('click', (event) => {
if (event.target.tagName === 'A') {
siteNav.classList.remove('open');
navToggle.innerHTML = '&#9776;';
}
});
// 3. Highlight the link of the page you are on (no need to edit every HTML file)
const currentPage = location.pathname.split('/').pop() || 'index.html';
siteNav.querySelectorAll('a').forEach((link) => {
if (link.getAttribute('href') === currentPage) link.classList.add('active');
});