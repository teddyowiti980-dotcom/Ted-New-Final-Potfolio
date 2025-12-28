// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const body = document.body;

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navList.classList.toggle('active');
  body.classList.toggle('menu-open');
});

document.querySelectorAll('.nav-list a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navList.classList.remove('active');
    body.classList.remove('menu-open');
  });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const items = document.querySelectorAll('.gallery-item');
let index = 0;

function open(i) {
  index = i;
  lightboxImg.src = items[i].href;
  lightbox.style.display = 'flex';
  body.style.overflow = 'hidden';
}

function close() {
  lightbox.style.display = 'none';
  body.style.overflow = 'auto';
}

function next() {
  index = (index + 1) % items.length;
  lightboxImg.src = items[index].href;
}

function prev() {
  index = (index - 1 + items.length) % items.length;
  lightboxImg.src = items[index].href;
}

items.forEach((item, i) => item.addEventListener('click', e => { e.preventDefault(); open(i); }));
closeBtn.onclick = close;
nextBtn.onclick = next;
prevBtn.onclick = prev;

document.addEventListener('keydown', e => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'Escape') close();
  }
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) close();
});