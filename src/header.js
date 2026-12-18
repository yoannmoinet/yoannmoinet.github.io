const header = document.querySelector('header');
const title = header.querySelector('h1');

// Reuse the profile and the links so the compact version stays in sync.
const bar = document.createElement('div');
bar.className = 'compact';
const identity = document.createElement('a');
identity.href = '#top';
identity.className = 'identity';
identity.append(
  header.querySelector('img').cloneNode(),
  title.querySelector('span').cloneNode(true),
  header.querySelector('.role').cloneNode(true),
);
bar.append(identity, header.querySelector('nav').cloneNode(true));
header.after(bar);

// Wait for the resume button to scroll past the top, not just the blue background.
const observer = new IntersectionObserver(([entry]) => {
  bar.classList.toggle('visible', entry.boundingClientRect.bottom <= 0);
});
observer.observe(header.querySelector('nav'));
