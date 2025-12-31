// Basic interactions: mobile nav toggle and signup feedback
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', ()=>{
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  if(navLinks) navLinks.style.display = expanded ? 'none' : 'flex';
});

const form = document.getElementById('signup-form');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('email')?.value || '';
  if(!email) return alert('Please enter an email.');
  // Fake submit — show success briefly
  const btn = form.querySelector('button');
  const prev = btn.textContent;
  btn.textContent = 'Thanks!';
  btn.disabled = true;
  setTimeout(()=>{ btn.textContent = prev; btn.disabled = false; form.reset(); }, 1600);
});
