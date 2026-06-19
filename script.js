// Tab switching
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll(`.nav-links a[data-page="${id}"]`).forEach(a => a.classList.add('active'));
  closeMenu();
  window.scrollTo(0, 0);
}

// Hamburger
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function closeMenu() { navLinks.classList.remove('open'); }

hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

// Nav link clicks
navLinks.querySelectorAll('a[data-page]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    showPage(a.dataset.page);
  });
});

// Logo click → home
document.querySelector('.logo').addEventListener('click', () => showPage('home'));

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('cName');
  const email = document.getElementById('cEmail');
  const msg = document.getElementById('cMsg');

  [name, email, msg].forEach(f => {
    f.nextElementSibling.classList.remove('show');
  });

  if (!name.value.trim()) { name.nextElementSibling.classList.add('show'); valid = false; }
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.nextElementSibling.classList.add('show'); valid = false;
  }
  if (!msg.value.trim()) { msg.nextElementSibling.classList.add('show'); valid = false; }

  if (valid) {
    document.getElementById('successMsg').classList.add('show');
    this.reset();
    setTimeout(() => document.getElementById('successMsg').classList.remove('show'), 4000);
  }
});
