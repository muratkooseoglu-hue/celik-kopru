// Sonsuz Köprü: her turda zorlaşan, tohumla üretilen bölümler.
// Kapı satırları kampanyadaki aynı üreticiden gelir; düşman canı, ateş sıklığı
// ve boss sayıları derinlikle birlikte büyür.
import { buildGateRows } from './gateplan.js';

const THEMES = ['day', 'sunset', 'storm'];
const POWERS_CYCLE = ['rage', 'shield', 'freeze', 'nuke', 'reinforce', 'missile'];

export function makeEndlessLevel(depth) {
  const d = Math.max(1, Math.floor(depth) || 1);
  const theme = THEMES[(d - 1) % THEMES.length];
  const tier = d <= 2 ? 0 : d <= 5 ? 1 : 2;

  const gates = buildGateRows({
    seed: 7001 + d * 131,
    rows: d < 8 ? 14 : 15,
    t0: 1.9,
    t1: 24,
    d0: 10 + Math.min(8, d),
    d1: 58 + Math.min(26, d * 2),
    target: Math.max(92, 124 - Math.max(0, d - 6) * 2),
    cap: 150,
    tier,
  });

  const hpBase = 2 + Math.floor((d - 1) / 2);
  const hpDiv = Math.max(8, 19 - d);
  const midCount = d < 3 ? 1 : d < 7 ? 2 : 3;
  const bossMul = 1 + 0.32 * (d - 1);

  const bosses = [];
  for (let i = 0; i < midCount; i++) {
    const kind = i % 2 ? 1 : 0;
    bosses.push({
      kind,
      atD: 10 + i * 7.5,
      hp: Math.round((5200 + kind * 1400 + i * 600) * bossMul),
    });
  }

  // Her bölümde üç güçlendirme: ikisi tanıdık, biri derinliğe göre döner.
  const pickPower = (k) => ({ atD: 8 + k * 13, kind: POWERS_CYCLE[(d - 1 + k * 2) % POWERS_CYCLE.length] });

  return {
    name: 'SONSUZ ' + d,
    theme,
    squadSpeed: 1.3 + Math.min(0.15, d * 0.01),
    beltSpeed: 7.2 + Math.min(2.4, d * 0.18),
    horde: {
      x0: -6.3,
      x1: 3.2,
      d0: 26.5,
      d1: 62 + Math.min(20, d * 2),
      spacing: Math.max(0.5, 0.6 - d * 0.008),
      hpBase,
      hpDiv,
    },
    cage: { x: -4.9, d: 18.5, hp: d < 3 ? 0 : 100 },
    chargeSpeed: 4.8 + Math.min(0.8, d * 0.05),
    aggroRange: 5.4,
    aggroWidth: 3.0,
    bosses,
    dMax: 58 + Math.min(10, d * 0.6),
    finalHp: Math.round((14000 + Math.min(6000, d * 900)) * bossMul),
    powers: [pickPower(0), pickPower(1), pickPower(2)],
    gates,
    fireBonus: Math.min(0.5, Math.max(0, (d - 4) * 0.04)),
  };
}
