/** Sayfa yüklendiğinde (ve sayfa geçişlerinden sonra) çalıştırır. */
export function onLoad(fn: () => void) {
  if (document.querySelector('meta[name="astro-view-transitions-enabled"]')) document.addEventListener('astro:page-load', fn);
  else fn();
}
