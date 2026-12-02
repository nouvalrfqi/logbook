/**
 * Scroll container aplikasi adalah <main> di AppShell, bukan window.
 * Simpan/restore scrollTop agar submit data tidak melempar user ke atas.
 */
export function captureMainScroll(): number {
  if (typeof document === 'undefined') return 0;
  const main = document.querySelector('main');
  return main ? main.scrollTop : 0;
}

export function restoreMainScroll(top: number): void {
  if (typeof document === 'undefined') return;
  const apply = () => {
    const main = document.querySelector('main');
    if (main) main.scrollTop = top;
  };
  // Dua frame agar restore terjadi setelah React selesai commit/paint.
  requestAnimationFrame(() => requestAnimationFrame(apply));
}

export async function withPreservedScroll<T>(fn: () => Promise<T>): Promise<T> {
  const top = captureMainScroll();
  try {
    return await fn();
  } finally {
    restoreMainScroll(top);
  }
}
