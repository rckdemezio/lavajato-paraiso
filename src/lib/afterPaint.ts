/** Duas animações consecutivas deixam o navegador pintar o HTML antes de
 * agendar trabalho opcional. O prazo evita esperar indefinidamente em rolagem. */
export function afterPaint(task: () => void) {
  let idle: number | undefined;
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(task, { timeout: 1200 });
      else task();
    });
  });
  return () => {
    cancelAnimationFrame(frame);
    if (idle !== undefined) window.cancelIdleCallback(idle);
  };
}
