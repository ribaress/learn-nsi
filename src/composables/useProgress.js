import { reactive, computed, watch } from 'vue';
import {
  freshProgress,
  freshMission,
  STORAGE_KEY,
  RECOVERY_KEY,
  createExport,
  parseExport,
  repairExport,
  mergeInto,
  recordSuccess,
  missionComplete,
  getBadges
} from '../domain/progress.js';
import { missions } from '../content/missions.js';
const FULL =
  'La sauvegarde locale est indisponible. Pense à exporter ton travail avant de fermer cette page.';
const TOO_LONG =
  'Un de tes textes dépasse 100 000 caractères : seul son début est enregistré. Raccourcis-le pour tout conserver.';
const storage = reactive({ available: true, message: '', recovery: false });
let lastSaved = null; // dernier texte écrit ou repris, pour reconnaître le travail d’un autre onglet
let paused = false; // vrai quand écrire détruirait une sauvegarde que l’on ne sait pas relire
let rewrite = false; // vrai quand l’état récupéré doit remplacer tout de suite la version abîmée
let applying = false; // vrai pendant la reprise d’un état : ne pas le réécrire aussitôt

// Met de côté le texte d’origine avant toute écriture. Une copie plus complète déjà
// présente est gardée.
function keepCopy(text) {
  try {
    const existing = localStorage.getItem(RECOVERY_KEY);
    if (!existing || existing.length <= text.length) localStorage.setItem(RECOVERY_KEY, text);
    return true;
  } catch {
    return false;
  }
}
function read() {
  let saved;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
    storage.recovery = Boolean(localStorage.getItem(RECOVERY_KEY));
  } catch {
    storage.message =
      'La sauvegarde locale n’est pas accessible. Tu peux continuer et exporter ton travail.';
    storage.available = false;
    return freshProgress();
  }
  if (!saved) return freshProgress();
  lastSaved = saved;
  try {
    return parseExport(saved).progress;
  } catch {
    // La suite essaie de récupérer ce qui peut l’être.
  }
  const repaired = repairExport(saved);
  if (repaired && !repaired.dropped && !repaired.shortened) return repaired.data.progress;
  if (keepCopy(saved)) {
    storage.recovery = true;
    rewrite = Boolean(repaired);
    storage.message = repaired
      ? 'Une partie de ta sauvegarde était illisible. Le reste a été récupéré et une copie de l’original est conservée.'
      : 'Ta sauvegarde n’a pas pu être lue. Une copie est conservée : ne l’efface pas si tu veux la faire examiner.';
  } else {
    paused = true;
    storage.available = false;
    storage.message =
      'Ta sauvegarde est abîmée et il n’y a plus de place pour en garder une copie. Elle n’est pas modifiée : exporte ton nouveau travail avant de fermer cette page.';
  }
  return repaired ? repaired.data.progress : freshProgress();
}
const progress = reactive(read());
function persist() {
  if (applying || paused) return;
  let shortened = false;
  try {
    const text = JSON.stringify(createExport(progress, () => (shortened = true)));
    localStorage.setItem(STORAGE_KEY, text);
    lastSaved = text;
    storage.available = true;
    if (shortened) storage.message = TOO_LONG;
    else if ([FULL, TOO_LONG].includes(storage.message)) storage.message = '';
  } catch {
    storage.available = false;
    storage.message = FULL;
  }
}
watch(progress, persist, { deep: true, flush: 'sync' });
if (rewrite) persist();
function apply(next) {
  applying = true;
  try {
    mergeInto(progress, next);
  } finally {
    applying = false;
  }
}
// Un autre onglet a enregistré : reprendre son état, sinon le prochain changement
// d’ici effacerait son travail.
function adopt(text) {
  if (!text || text === lastSaved || paused) return;
  let next;
  try {
    next = parseExport(text).progress;
  } catch {
    paused = true;
    storage.available = false;
    storage.message =
      'Une autre version du site a enregistré ton travail dans un autre onglet. Recharge cette page pour continuer.';
    return;
  }
  apply(next);
  lastSaved = text;
}
function adoptStored() {
  try {
    adopt(localStorage.getItem(STORAGE_KEY));
  } catch {
    // Stockage bloqué : le travail continue en mémoire.
  }
}
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) adopt(event.newValue);
  });
  // Un onglet mis en veille peut avoir manqué l’événement précédent.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') adoptStored();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) adoptStored();
  });
}
function recoveryText() {
  try {
    return localStorage.getItem(RECOVERY_KEY);
  } catch {
    return null;
  }
}
function discardRecovery() {
  // Sans cela, une version illisible encore en place recréerait la copie au rechargement.
  persist();
  try {
    localStorage.removeItem(RECOVERY_KEY);
  } catch {
    return;
  }
  storage.recovery = false;
  if (storage.available && storage.message !== TOO_LONG) storage.message = '';
}
export function useProgress() {
  const entry = (id) => {
    if (!progress.missions[id]) progress.missions[id] = freshMission();
    const value = progress.missions[id];
    for (const [key, defaultValue] of Object.entries(freshMission()))
      if (value[key] === undefined) value[key] = defaultValue;
    return value;
  };
  const success = (id, round) =>
    recordSuccess(progress, id, round, (entry(id).hints[round] || 0) >= 3);
  const complete = (id) => missionComplete(progress, id);
  const completed = computed(() => missions.filter((m) => complete(m.id)).length);
  const badges = computed(() => getBadges(progress));
  function replace(next) {
    apply(next);
    persist();
  }
  return {
    progress,
    storage,
    entry,
    success,
    complete,
    completed,
    badges,
    replace,
    recoveryText,
    discardRecovery,
    reset: () => replace(freshProgress())
  };
}
