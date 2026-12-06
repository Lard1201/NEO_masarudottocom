// フィルタ
const btns = document.querySelectorAll('.filter__btn');
const cards = document.querySelectorAll('.card');
btns.forEach(b => b.addEventListener('click', () => {
  btns.forEach(x => x.classList.remove('is-active'));
  b.classList.add('is-active');
  const g = b.dataset.gen;
  cards.forEach(c => {
    const show = g === 'all' || c.dataset.gen === g;
    c.classList.toggle('is-hidden', !show);
    if (show) { c.classList.remove('is-in'); requestAnimationFrame(() => c.classList.add('is-in')); }
  });
}));
// スクロールで現れる
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { threshold: .12 });
cards.forEach(c => io.observe(c));
