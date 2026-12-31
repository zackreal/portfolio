import { REDUCED_MOTION } from "@/lib/use-media";

/** Mengubah halaman dengan View Transition. Browser yang belum mendukung langsung berganti tanpa gerakan. */
export function transitionPage(kind: "theme" | "text" | "zoom", update: () => void | Promise<void>) {
  if (!("startViewTransition" in document) || matchMedia(REDUCED_MOTION).matches) {
    update();
    return Promise.resolve();
  }
  const root = document.documentElement;
  root.dataset.transition = kind;
  const transition = document.startViewTransition(update);
  // Transisi yang dilewati browser (misalnya tab tersembunyi) tetap menjalankan `update`.
  transition.ready.catch(() => {});
  return transition.finished.catch(() => {}).finally(() => {
    if (root.dataset.transition === kind) delete root.dataset.transition;
  });
}

/** Titik asal lingkaran saat tema berganti: posisi tombol yang ditekan. */
export function setTransitionOrigin(element: Element | null) {
  const box = element?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : innerWidth / 2;
  const y = box ? box.top + box.height / 2 : 0;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const { style } = document.documentElement;
  style.setProperty("--reveal-x", `${x}px`);
  style.setProperty("--reveal-y", `${y}px`);
  style.setProperty("--reveal-reach", `${reach}px`);
}
