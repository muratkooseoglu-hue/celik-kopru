// Kalıcı kayıt: altın, yıldızlar, rekorlar ve mağaza yükseltmeleri.
// Tarayıcıda localStorage altında tek anahtarda tutulur.
const KEY = 'celikKopruSave.v1';

export const STAGE_COUNT = 12;
export const ENDLESS_UNLOCK = 3; // Sonsuz Köprü için bitirilmesi gereken bölüm sayısı

export const STAGE_NAMES = [
  'ŞAFAK KÖPRÜSÜ',
  'DEMİR ELDİVEN',
  'FIRTINA KIRICI',
  'YAN RÜZGÂR',
  'UZUN AÇIKLIK',
  'SON SAVUNMA',
  'DEMİR DALGA',
  'DALGAKIRAN',
  'KARA AKIN',
  'KİLİTLENME',
  'ÇELİK KUŞAK',
  'KIZIL UFUK',
];

export const UPGRADES = [
  { id: 'start', name: 'Başlangıç Ordusu', short: 'AS', desc: 'Her bölüme +3 asker ile başla.', per: '+3 asker', max: 5, cost: [30, 60, 100, 150, 220] },
  { id: 'dmg', name: 'Asker Hasarı', short: 'HS', desc: 'Tüm askerlerin hasarı +%8 artar.', per: '+%8 hasar', max: 5, cost: [40, 80, 130, 190, 270] },
  { id: 'hero', name: 'Kahraman Gücü', short: 'KH', desc: 'Kahramanın hasarı +%25 artar.', per: '+%25 hasar', max: 5, cost: [40, 85, 140, 200, 280] },
  { id: 'gold', name: 'Altın Kesesi', short: 'AL', desc: 'Kazanılan altın +%15 artar.', per: '+%15 altın', max: 5, cost: [50, 100, 160, 230, 320] },
];

const fresh = () => ({
  coins: 0,
  stars: Array(STAGE_COUNT).fill(0),
  best: Array(STAGE_COUNT).fill(0),
  upgrades: { start: 0, dmg: 0, hero: 0, gold: 0 },
  endlessBest: 0,
});

export function loadMeta() {
  const m = fresh();
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw || typeof raw !== 'object') return m;
    m.coins = Math.max(0, Math.floor(Number(raw.coins) || 0));
    if (Array.isArray(raw.stars)) for (let i = 0; i < STAGE_COUNT; i++) m.stars[i] = Math.max(0, Math.min(3, Math.floor(Number(raw.stars[i]) || 0)));
    if (Array.isArray(raw.best)) for (let i = 0; i < STAGE_COUNT; i++) m.best[i] = Math.max(0, Math.floor(Number(raw.best[i]) || 0));
    m.endlessBest = Math.max(0, Math.floor(Number(raw.endlessBest) || 0));
    if (raw.upgrades && typeof raw.upgrades === 'object') {
      for (const u of UPGRADES) m.upgrades[u.id] = Math.max(0, Math.min(u.max, Math.floor(Number(raw.upgrades[u.id]) || 0)));
    }
  } catch (e) { /* bozuk kayıt: sıfırdan başla */ }
  return m;
}

export function saveMeta(m) {
  try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) { /* depolama kapalı olabilir */ }
}

export function starsFor(remaining) {
  return remaining >= 120 ? 3 : remaining >= 80 ? 2 : 1;
}

export function clearedCount(m) {
  return m.stars.filter((s) => s > 0).length;
}

export function totalStars(m) {
  return m.stars.reduce((a, b) => a + b, 0);
}

export function isStageUnlocked(m, i) {
  return i === 0 || m.stars[i - 1] > 0;
}

export function endlessUnlocked(m) {
  return clearedCount(m) >= ENDLESS_UNLOCK;
}

// Sıradaki oynanacak bölüm: ilk bitirilmemiş bölüm (tümü bitmişse 0).
export function nextStageIndex(m) {
  const i = m.stars.findIndex((s) => s === 0);
  return i < 0 ? 0 : i;
}

export function upgradeCost(u, level) {
  return level >= u.max ? 0 : u.cost[level];
}

// Kampanya ve sonsuz mod için altın ödülü (altın yükseltmesi çarpanıyla).
export function calcReward({ stage = 0, alive = 0, stars = 1, endless = false, depth = 1, coinMul = 1 }) {
  const base = endless
    ? 24 + depth * 6 + alive * 0.25 + 12
    : 20 + stage * 4 + alive * 0.35 + stars * 15;
  return Math.round(base * coinMul);
}
