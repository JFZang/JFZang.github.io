const controlsTemplate = document.getElementById('preview-controls');

for (const strip of document.querySelectorAll('.publication-strip')) {
  const section = strip.closest('section');
  const controls = controlsTemplate.content.firstElementChild.cloneNode(true);
  const [previous, next] = controls.querySelectorAll('button');
  const name = section.querySelector('h3').textContent;

  previous.setAttribute('aria-label', 'Previous ' + name + ' previews');
  next.setAttribute('aria-label', 'Next ' + name + ' previews');
  for (const button of [previous, next]) button.setAttribute('aria-controls', strip.id);
  section.querySelector('.publication-actions').append(controls);

  function updateControls() {
    const end = strip.scrollWidth - strip.clientWidth;
    controls.hidden = end <= 1;
    strip.tabIndex = controls.hidden ? -1 : 0;
    previous.disabled = strip.scrollLeft <= 1;
    next.disabled = strip.scrollLeft >= end - 1;
  }

  function scrollCard(direction) {
    const [first, second] = strip.children;
    if (second) strip.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  previous.addEventListener('click', () => scrollCard(-1));
  next.addEventListener('click', () => scrollCard(1));
  strip.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(strip);
  updateControls();
}
