document.addEventListener('DOMContentLoaded', function () {
  const navToggles = document.querySelectorAll('.nav-toggle');
  navToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const menu = document.querySelector('#nav-menu');
      const isOpen = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Active link
  const links = document.querySelectorAll('[data-link]');
  const pathname = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === pathname) a.classList.add('active');
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => io.observe(r));

  // Contact form validation
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFeedback();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let valid = true;
      if (!name.value.trim()) { showFeedback('nameFeedback', 'Por favor, informe seu nome.'); valid = false; }
      if (!email.value.trim()) { showFeedback('emailFeedback', 'Por favor, informe seu email.'); valid = false; }
      else if (!validateEmail(email.value.trim())) { showFeedback('emailFeedback', 'Email inválido.'); valid = false; }
      if (!message.value.trim()) { showFeedback('messageFeedback', 'Escreva uma mensagem.'); valid = false; }
      else if (message.value.trim().length < 10) { showFeedback('messageFeedback', 'A mensagem deve ter ao menos 10 caracteres.'); valid = false; }
      const resultEl = document.getElementById('formResult');
      if (!valid) { resultEl.textContent = 'Por favor, corrija os campos acima.'; resultEl.style.color = 'var(--primary)'; return; }
      resultEl.style.color = 'var(--text)';
      resultEl.textContent = 'Enviando...';
      setTimeout(() => { resultEl.textContent = 'Mensagem enviada com sucesso. Obrigada!'; form.reset(); }, 800);
    });
  }

  function showFeedback(id, msg) { const el = document.getElementById(id); if (el) el.textContent = msg; }
  function clearFeedback() { ['nameFeedback','emailFeedback','messageFeedback','formResult'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ''; }); }
  function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
});
