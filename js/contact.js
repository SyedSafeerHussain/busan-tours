const form = document.getElementById('contact-form');
const result = document.getElementById('result');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // Keep the browser from reloading after form submission.

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pkg = document.getElementById('package').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !pkg || !message) {
    result.textContent = 'Please fill in all fields and select a package.';
    result.className = 'error';
  } else if (!email.includes('@')) {
    result.textContent = 'Please enter a valid email address.';
    result.className = 'error';
  } else {
    result.textContent = `Thank you, ${name}! Your inquiry has been received. We will reply soon.`;
    result.className = 'success';
    form.reset();
  }
});