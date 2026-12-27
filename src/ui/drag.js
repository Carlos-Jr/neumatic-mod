/* Acompanha o ponteiro até soltar. Devolve uma função que cancela o arrasto. */
export function dragGesture({ onMove, onEnd, bodyClass = '' }) {
  const move = ev => { ev.preventDefault(); onMove(ev); };
  const end = () => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    if (bodyClass) document.body.classList.remove(bodyClass);
  };
  const up = () => { end(); if (onEnd) onEnd(); };
  if (bodyClass) document.body.classList.add(bodyClass);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  return end;
}
