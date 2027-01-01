import './style.css';
import { projects, skills } from './data';

const row = document.querySelector<HTMLDivElement>('#projects')!;
row.innerHTML = projects.map((p, i) => `
<article class="card poster" style="background:${p.gradient}" tabindex="0" data-i="${i}">
<div class="num">${i + 1}</div><div class="tag">${p.tag}</div><h3>${p.title}</h3><p>${p.desc}</p></article>`).join('');

document.querySelector<HTMLDivElement>('#skillchips')!.innerHTML =
  skills.map(s => `<span class="chip glass">${s}</span>`).join('');

const modal = document.querySelector<HTMLDivElement>('#modal')!;
function openModal(i: number): void {
  const p = projects[i];
  document.querySelector('#m-tag')!.textContent = p.tag;
  document.querySelector('#m-title')!.textContent = p.title;
  document.querySelector('#m-body')!.textContent = p.desc + ' Details portfolio aur resume mein hain — Resume button upar hai.';
  modal.classList.add('open');
}
function closeModal(): void { modal.classList.remove('open'); }
row.addEventListener('click', e => {
  const card = (e.target as HTMLElement).closest<HTMLElement>('.card');
  if (card) openModal(Number(card.dataset.i));
});
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.querySelector('.close')!.addEventListener('click', closeModal);

row.addEventListener('wheel', e => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); row.scrollLeft += e.deltaY; }
}, { passive: false });

let down = false, sx = 0, sl = 0;
row.addEventListener('pointerdown', e => { down = true; sx = e.clientX; sl = row.scrollLeft; });
addEventListener('pointermove', e => { if (down) row.scrollLeft = sl - (e.clientX - sx); });
addEventListener('pointerup', () => { down = false; });

let edgeTimer: number | undefined;
row.addEventListener('mousemove', e => {
  const r = row.getBoundingClientRect(), x = e.clientX - r.left;
  clearInterval(edgeTimer);
  if (x < 90) edgeTimer = setInterval(() => { row.scrollLeft -= 14; }, 16);
  else if (x > r.width - 90) edgeTimer = setInterval(() => { row.scrollLeft += 14; }, 16);
});
row.addEventListener('mouseleave', () => clearInterval(edgeTimer));

const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && x.target.classList.add('in')), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

addEventListener('scroll', () => {
  const hero = document.querySelector<HTMLElement>('.hero')!;
  hero.style.backgroundPosition = `center calc(32% + ${scrollY * .25}px)`;
}, { passive: true });
