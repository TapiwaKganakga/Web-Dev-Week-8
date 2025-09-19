// Main JS: responsive nav, contact form validation, small utilities

function setupNav(toggleId, navId){
  const btn = document.getElementById(toggleId);
  const nav = document.getElementById(navId);
  if(!btn || !nav) return;
  btn.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
}
setupNav('navToggle', 'siteNav');
setupNav('navToggle2', 'siteNav2');
setupNav('navToggle3', 'siteNav3');
setupNav('navToggle4', 'siteNav4');

const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMsg = document.getElementById('formMsg');
    if(!name || !email || !message){
      formMsg.textContent = 'Please complete all fields before submitting.';
      return;
    }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
      formMsg.textContent = 'Please provide a valid email address.';
      return;
    }
    formMsg.textContent = 'Thanks — your message has been received (mock).';
    form.reset();
    setTimeout(()=> formMsg.textContent = '', 5000);
  });
}

// Accessibility helper
document.addEventListener('keydown', function(e){
  if(e.key === 'Tab') document.body.classList.add('user-is-tabbing');
});
// Reveal cards/services on scroll
const revealElements = document.querySelectorAll('.card, .service-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

revealElements.forEach(el => observer.observe(el));
/****************************************
 * Page Transitions
 ****************************************/

// Fade in content when page loads
document.body.classList.add('fade-in');

// Handle link clicks for smooth transition
const links = document.querySelectorAll('a[href]');

links.forEach(link => {
  const target = link.getAttribute('href');

  // Only apply transition to internal pages (not external or #)
  if (target && !target.startsWith('http') && !target.startsWith('#')) {
    link.addEventListener('click', function (e) {
      e.preventDefault(); // Stop instant navigation
      document.body.classList.add('fade-out');
      setTimeout(() => {
        window.location.href = target;
      }, 400); // Match fadeOut duration
    });
  }
});
// Reveal cards/services on scroll
const revealElements = document.querySelectorAll('.card, .service-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

revealElements.forEach(el => observer.observe(el));
