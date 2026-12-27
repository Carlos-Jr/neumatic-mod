/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Escoamento entre volumes, integrado por Runge-Kutta de 4ª ordem.
// A ordem das multiplicações é diferente nas duas funções e deve ser mantida.

/** Entre dois nós; altera massa e pressão de ambos. */
export function computeFlow(node1, node2, conductance, dt) {
  const m1 = node1.mass;
  const m2 = node2.mass;
  const volume1 = node1.volume;
  const volume2 = node2.volume;

  function flow(m1, m2) {
    const dp = m1 / volume1 - m2 / volume2;
    return conductance * Math.sign(dp) * Math.sqrt(Math.abs(dp));
  }

  const k1 = dt * flow(m1, m2);
  const k2 = dt * flow(m1 - 0.5 * k1, m2 + 0.5 * k1);
  const k3 = dt * flow(m1 - 0.5 * k2, m2 + 0.5 * k2);
  const k4 = dt * flow(m1 - k3, m2 + k3);
  const dm = (k1 + 2 * k2 + 2 * k3 + k4) / 6;

  node1.mass -= dm;
  node2.mass += dm;
  node1.pressure = node1.mass / node1.volume;
  node2.pressure = node2.mass / node2.volume;
}

/** Entre um nó e uma câmara de cilindro; devolve a nova massa da câmara. */
export function chamberFlow(node, mass, volume, conductance, dt) {
  const m1 = node.mass;
  const m2 = mass;
  const volume1 = node.volume;

  function flow(a, b) {
    const dp = a / volume1 - b / volume;
    return Math.sign(dp) * Math.sqrt(Math.abs(dp));
  }

  const k1 = dt * flow(m1, m2) * conductance;
  const k2 = dt * flow(m1 - 0.5 * k1, m2 + 0.5 * k1) * conductance;
  const k3 = dt * flow(m1 - 0.5 * k2, m2 + 0.5 * k2) * conductance;
  const k4 = dt * flow(m1 - k3, m2 + k3) * conductance;
  const dm = (k1 + 2 * k2 + 2 * k3 + k4) / 6;

  node.mass -= dm;
  node.pressure = node.mass / volume1;
  return mass + dm;
}
