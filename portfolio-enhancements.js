document.addEventListener('DOMContentLoaded', () => {
  // Open external links safely and reduce the risk of tabnabbing.
  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
    rel.add('noopener');
    rel.add('noreferrer');
    link.setAttribute('rel', Array.from(rel).join(' '));
  });

  // Improve image loading without changing the existing layout.
  document.querySelectorAll('img').forEach((image, index) => {
    if (!image.classList.contains('logo') && image.closest('.project-card') ||
        image.closest('.grid') ||
        index > 0 && image.closest('.slider')) {
      image.loading = 'lazy';
    }
  });

  // Add useful alt text where project context is available.
  document.querySelectorAll('.project-card').forEach(card => {
    const title = card.querySelector('h2')?.textContent.trim();
    const image = card.querySelector('img');
    if (title && image) image.alt = `${title} thumbnail`;
  });

  document.querySelectorAll('.gallery-section').forEach(section => {
    const title = section.querySelector('h1')?.textContent.trim();
    section.querySelectorAll('.slider img').forEach((image, index) => {
      image.alt = title ? `${title} — still ${index + 1}` : `Project still ${index + 1}`;
      if (index > 0) image.loading = 'lazy';
    });

    if (!section.querySelector('.back-to-portfolio')) {
      const backLink = document.createElement('a');
      backLink.href = 'index.html';
      backLink.className = 'back-to-portfolio';
      backLink.textContent = 'Back to portfolio';
      section.insertBefore(backLink, section.firstChild);
    }
  });

  const aboutImage = document.querySelector('.about-content img');
  if (aboutImage) {
    aboutImage.alt = 'Portrait of Sam Bogstedt';
    aboutImage.loading = 'lazy';
  }

  document.querySelectorAll('.logo img').forEach(image => {
    image.alt = 'Sam Bogstedt portfolio logo';
  });

  // Reflect the existing filter toggle state visually.
  document.querySelectorAll('.categories a').forEach(link => {
    const syncFilterState = () => {
      link.classList.toggle('is-active', link.getAttribute('aria-pressed') === 'true');
    };

    syncFilterState();
    new MutationObserver(syncFilterState).observe(link, {
      attributes: true,
      attributeFilter: ['aria-pressed']
    });
  });
});
