/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Ícones próprios das ferramentas que a biblioteca não traz. */
import { registerIcons } from '@/ui/index.js';

registerIcons({
  cursor: 'M3 1.5v11.6l3-2.8 2 4.2 2.1-1-2-4.1 4.2-.3z',
  move: 'M8 1l2.6 2.8H8.7v3.5h3.5V5.4L15 8l-2.8 2.6V8.7H8.7v3.5h1.9L8 15l-2.6-2.8h1.9V8.7H3.8v1.9L1 8l2.8-2.6v1.9h3.5V3.8H5.4z',
  flip: 'M7.5 1h1v14h-1zM6 4v8H1zM10 4l5 8h-5z',
  step: 'M2 3.2c0-.8.9-1.3 1.6-.9l6 4.8c.5.4.5 1.4 0 1.8l-6 4.8c-.7.4-1.6-.1-1.6-.9zM11.5 2h2v12h-2z',
});
