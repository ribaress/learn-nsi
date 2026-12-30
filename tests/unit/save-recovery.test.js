import { describe, it, expect } from 'vitest';
import {
  createExport,
  freshCourseLesson,
  freshMission,
  freshProgress,
  mergeInto,
  parseExport,
  repairExport
} from '../../src/domain/progress.js';

function workedProgress() {
  const p = freshProgress();
  p.lastMission = 'prevoir';
  p.missions.prevoir = { ...freshMission(), step: 1, reflection: 'Je prévois chaque tour.' };
  p.courses.terminale = {
    lessons: {
      'terminale-bases': {
        ...freshCourseLesson(),
        reflection: 'Une clé primaire est unique.',
        exercises: { ex1: { code: 'SELECT 1;', success: 'autonome' }, ex2: { answer: '42' } }
      }
    }
  };
  p.videos = { 'terminale/bases/jfN68J1xj4w': { watched: true, note: 'Clé étrangère' } };
  return p;
}

describe('Une sauvegarde écrite par le site reste toujours relisible', () => {
  it('borne les nombres et les textes démesurés sans toucher au reste', () => {
    const p = workedProgress();
    p.missions.prevoir.activity = { 0: { predictionRemaining: 123456 } };
    const lesson = p.courses.terminale.lessons['terminale-bases'];
    lesson.activity = { x: 1234567, y: -Infinity, k: NaN };
    lesson.exercises.ex1.code = 'a'.repeat(100001);
    let shortened = 0;
    const saved = JSON.stringify(createExport(p, () => shortened++));
    const restored = parseExport(saved).progress;
    expect(restored.missions.prevoir.activity[0].predictionRemaining).toBe(100000);
    const restoredLesson = restored.courses.terminale.lessons['terminale-bases'];
    expect(restoredLesson.activity).toEqual({ x: 100000, y: -100000, k: 0 });
    expect(restoredLesson.exercises.ex1.code).toHaveLength(100000);
    expect(restoredLesson.exercises.ex2.answer).toBe('42');
    expect(shortened).toBe(1);
  });
});

describe('Récupérer une sauvegarde illisible', () => {
  const broken = (change) => {
    const data = createExport(workedProgress());
    change(data.progress, data);
    return JSON.stringify(data);
  };

  it('relit sans perte une ancienne sauvegarde contenant un nombre trop grand', () => {
    const text = broken((p) => (p.missions.prevoir.activity = { 0: { predictionBoxes: 999999 } }));
    expect(() => parseExport(text)).toThrow();
    const repaired = repairExport(text);
    expect(repaired).toMatchObject({ dropped: 0, shortened: 0 });
    expect(repaired.data.progress.missions.prevoir.reflection).toBe('Je prévois chaque tour.');
    expect(repaired.data.progress.courses).toEqual(workedProgress().courses);
  });

  it('écarte seulement les éléments incorrects', () => {
    const text = broken((p) => {
      p.courses.terminale.lessons['terminale-bases'].exercises.ex2 = { hints: 99, answer: '42' };
      p.courses.terminale.lessons['terminale-bases'].activity = { color: 'rouge' };
      p.missions.inconnue = {};
      p.videos.incorrecte = { watched: true };
    });
    expect(() => parseExport(text)).toThrow();
    const { data, dropped } = repairExport(text);
    const lesson = data.progress.courses.terminale.lessons['terminale-bases'];
    expect(dropped).toBe(4);
    expect(lesson.reflection).toBe('Une clé primaire est unique.');
    expect(lesson.exercises).toEqual({
      ex1: { code: 'SELECT 1;', success: 'autonome' },
      ex2: { answer: '42' }
    });
    expect(lesson.activity).toEqual({});
    expect(Object.keys(data.progress.videos)).toEqual(['terminale/bases/jfN68J1xj4w']);
    expect(() => parseExport(JSON.stringify(data))).not.toThrow();
  });

  it('récupère aussi une sauvegarde historique', () => {
    const text = JSON.stringify({
      formatVersion: 1,
      contentVersion: '2026-10-chapitre-1',
      progress: {
        contentVersion: '2026-10-chapitre-1',
        lastMission: 'comprendre',
        missions: { comprendre: { step: 99, reflection: 'Mon idée' } },
        extensions: {}
      }
    });
    const { data, dropped } = repairExport(text);
    expect(dropped).toBe(1);
    expect(data.progress.missions.comprendre).toEqual({ reflection: 'Mon idée' });
    expect(data.progress.courses).toEqual({});
  });

  it('ne prétend pas récupérer un fichier étranger ou une version inconnue', () => {
    for (const text of ['oops', '{}', 'null', '[]', broken((p, data) => (data.formatVersion = 99))])
      expect(repairExport(text)).toBeNull();
  });
});

describe('Reprendre l’état d’un autre onglet', () => {
  it('met à jour les objets en place, pour que la page affichée reste reliée', () => {
    const target = workedProgress();
    const lesson = target.courses.terminale.lessons['terminale-bases'];
    const next = workedProgress();
    next.courses.terminale.lessons['terminale-bases'].reflection = 'Version de l’autre onglet';
    next.courses.snt = { lessons: {} };
    delete next.videos;
    mergeInto(target, next);
    expect(target).toEqual(next);
    expect(target.courses.terminale.lessons['terminale-bases']).toBe(lesson);
  });
});
