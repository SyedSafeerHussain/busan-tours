const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
// Toggle the mobile navigation and keep the button state in sync.
navToggle.addEventListener('click', () => {
const isOpen = siteNav.classList.toggle('open'); // toggle returns true if the class is now ON
navToggle.setAttribute('aria-expanded', isOpen);
navToggle.innerHTML = isOpen ? '&times;' : '&#9776;'; // X when open, hamburger when closed
});
// Close the mobile navigation after a visitor selects a page.
siteNav.addEventListener('click', (event) => {
if (event.target.tagName === 'A') {
siteNav.classList.remove('open');
navToggle.innerHTML = '&#9776;';
}
});
// Mark the navigation link that matches the current page URL.
const currentPage = location.pathname.split('/').pop() || 'index.html';
siteNav.querySelectorAll('a').forEach((link) => {
if (link.getAttribute('href') === currentPage) link.classList.add('active');
});