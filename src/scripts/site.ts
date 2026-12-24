/**
 * Site-wide behaviour, shared by every page.
 *
 * The ClientRouter keeps this module alive while it swaps documents, so every listener is
 * registered once on `document` and looks its elements up on demand. Nothing holds on to nodes
 * of a page that has already been replaced.
 */
import { copyText } from '../lib/clipboard';

const root = document.documentElement;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Theme ----------
const THEME_COLORS = { light: '#d8cfc0', dark: '#0f1512' } as const;
type Theme = keyof typeof THEME_COLORS;
const currentTheme = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

function syncThemeUi() {
  const theme = currentTheme();
  const button = document.getElementById('theme-toggle');
  button?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

function applyTheme(theme: Theme) {
  root.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* storage can be blocked */ }
  syncThemeUi();
}

/** Switches the theme with a circular reveal that starts at the toggle button. */
export function toggleTheme() {
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
  if (!document.startViewTransition || reducedMotion()) {
    applyTheme(next);
    return;
  }
  const box = document.getElementById('theme-toggle')?.getBoundingClientRect();
  root.style.setProperty('--theme-x', `${box ? box.left + box.width / 2 : window.innerWidth / 2}px`);
  root.style.setProperty('--theme-y', `${box ? box.top + box.height / 2 : 0}px`);
  // Scopes the reveal to theme changes; page navigations use their own short fade.
  root.classList.add('theme-switching');
  const transition = document.startViewTransition(() => applyTheme(next));
  void transition.finished.finally(() => root.classList.remove('theme-switching'));
}

// ---------- Mobile menu ----------
function setMenu(open: boolean) {
  const menu = document.getElementById('mobile-navigation');
  const toggle = document.querySelector('[data-menu-toggle]');
  if (!menu || !toggle || menu.classList.contains('is-open') === open) return;
  menu.classList.toggle('is-open', open);
  menu.toggleAttribute('inert', !open);
  menu.setAttribute('aria-hidden', String(!open));
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

// ---------- Copying ----------
/** Copies `text` and shows the outcome in `status` for a moment. */
async function copyWithStatus(text: string, status: Element | null, done: string) {
  const ok = await copyText(text);
  if (!status) return;
  const idle = status.textContent;
  status.textContent = ok ? done : 'Copying is blocked. Please copy it manually.';
  window.setTimeout(() => { status.textContent = idle; }, 2500);
}

export const openEmailDialog = () =>
  (document.getElementById('email-modal') as HTMLDialogElement | null)?.showModal();

// ---------- Image viewer ----------
// Large article and project images open full size. The dialog is built on first use.
const ZOOMABLE = '.prose img[width], .detail-image-frame img, .screenshot-frame img';

function openImage(source: HTMLImageElement) {
  let dialog = document.getElementById('image-viewer') as HTMLDialogElement | null;
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'image-viewer';
    dialog.className = 'image-viewer';
    dialog.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button type="button" data-modal-close aria-label="Close image">&times;</button>';
    document.body.append(dialog);
  }
  const image = dialog.querySelector('img')!;
  image.src = source.src;
  image.alt = source.alt;
  dialog.querySelector('figcaption')!.textContent = source.alt;
  dialog.showModal();
}

function prepareImages() {
  document.querySelectorAll<HTMLImageElement>(ZOOMABLE).forEach((image) => {
    if (image.closest('a') || Number(image.getAttribute('width')) < 400) return;
    image.dataset.zoom = '';
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `Enlarge image: ${image.alt}`);
  });
}

// ---------- Events ----------
document.addEventListener('click', (event) => {
  const target = event.target as Element;

  if (target.closest('#theme-toggle')) toggleTheme();
  else if (target.closest('.email-trigger')) openEmailDialog();
  else if (target.closest('[data-modal-close]')) target.closest('dialog')?.close();
  else if (target.closest('[data-copy-email]')) {
    const email = document.getElementById('email-text')?.textContent?.trim() ?? '';
    void copyWithStatus(email, document.querySelector('[data-copy-status]'), '✓ Email copied to clipboard');
  } else if (target.closest('[data-copy-link]')) {
    void copyWithStatus(location.origin + location.pathname, target.closest('[data-copy-link]')!.querySelector('span'), 'Copied!');
  } else if (target.closest('#back-to-top')) {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  const zoomed = target.closest<HTMLImageElement>('img[data-zoom]');
  if (zoomed) openImage(zoomed);
  else if (target.closest('.image-viewer')) target.closest('dialog')?.close();

  // Safari has no `closedby` yet: a click on the dialog element itself is a click on its backdrop,
  // because the content fills the box.
  if (target instanceof HTMLDialogElement && target.getAttribute('closedby') === 'any') target.close();

  const menuToggle = target.closest('[data-menu-toggle]');
  setMenu(Boolean(menuToggle) && menuToggle!.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
  const image = event.target as HTMLElement;
  if ((event.key === 'Enter' || event.key === ' ') && image.matches('img[data-zoom]')) {
    event.preventDefault();
    openImage(image as HTMLImageElement);
  }
});

// ---------- Back to top ----------
// An observer on a marker near the top replaces a scroll listener, so scrolling runs no script.
const topObserver = new IntersectionObserver(([entry]) => {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  button.classList.toggle('is-visible', !entry.isIntersecting);
  button.tabIndex = entry.isIntersecting ? -1 : 0;
});

// ---------- Looping clips in articles ----------
// Play only while visible; people who prefer reduced motion start them with the controls.
const clipObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const video = target as HTMLVideoElement;
    if (isIntersecting) void video.play().catch(() => {});
    else video.pause();
  }
}, { threshold: 0.25 });

document.addEventListener('astro:page-load', () => {
  syncThemeUi();
  prepareImages();
  topObserver.disconnect();
  clipObserver.disconnect();
  const marker = document.querySelector('[data-top-marker]');
  if (marker) topObserver.observe(marker);
  if (!reducedMotion()) {
    document.querySelectorAll('video[data-autoplay]').forEach((video) => clipObserver.observe(video));
  }
});
