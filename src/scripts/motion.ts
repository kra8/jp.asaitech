/**
 * スクロールに応じた表示アニメーションとヒーローの視差。
 * - .reveal / .reveal-photo が画面に入ったら .is-visible を付ける（同時に入った要素は少しずつずらす）
 * - ヒーロー写真は読み込みが終わってから .is-ready で現れる
 * - ヒーローでは写真がページより遅く動き、文言とスクロールの案内が薄れていく
 * prefers-reduced-motion が有効なときは、表示はすべて即時にし、視差も行わない。
 */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = document.querySelector<HTMLElement>('[data-hero]');

function revealOnScroll() {
  const items = [...document.querySelectorAll<HTMLElement>('.reveal, .reveal-photo')];
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) => items.indexOf(a.target as HTMLElement) - items.indexOf(b.target as HTMLElement),
        )
        .forEach((entry, order) => {
          const el = entry.target as HTMLElement;
          const base = hero?.contains(el) ? 0.35 : 0;
          el.style.setProperty('--delay', `${(base + Math.min(order, 5) * 0.09).toFixed(2)}s`);
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  for (const item of items) observer.observe(item);
}

function showHeroPhoto(section: HTMLElement) {
  const photo = section.querySelector('img');
  const ready = () => requestAnimationFrame(() => section.classList.add('is-ready'));
  if (!photo || photo.complete) ready();
  else {
    photo.addEventListener('load', ready, { once: true });
    photo.addEventListener('error', ready, { once: true });
  }
}

function heroParallax(section: HTMLElement) {
  const bg = section.querySelector<HTMLElement>('[data-hero-bg]');
  const copy = section.querySelector<HTMLElement>('[data-hero-copy]');
  const cue = section.querySelector<HTMLElement>('[data-hero-cue]');
  if (!bg || !copy) return;

  let scheduled = false;
  const update = () => {
    scheduled = false;
    const y = scrollY;
    const height = section.offsetHeight;
    if (y > height) return;
    bg.style.transform = `translate3d(0, ${(y * 0.32).toFixed(1)}px, 0)`;
    copy.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
    copy.style.opacity = Math.max(0, 1 - y / (height * 0.35)).toFixed(3);
    if (cue) cue.style.opacity = Math.max(0, 1 - y / 160).toFixed(3);
  };
  addEventListener(
    'scroll',
    () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
}

revealOnScroll();
if (hero) {
  showHeroPhoto(hero);
  if (!reducedMotion) heroParallax(hero);
}
