import { describe, it, expect } from 'vitest';
import summaries from '../../src/content/courses/summaries.json';
import {
  themeVideos,
  allVideos,
  embedUrl,
  formatDuration,
  videoKey
} from '../../src/content/videos.js';
import {
  freshProgress,
  createExport,
  parseExport,
  validVideos
} from '../../src/domain/progress.js';

describe('Vidéos explicatives par thème', () => {
  it('propose au moins une vidéo et trois questions pour chaque thème des trois parcours', () => {
    for (const [level, chapters] of Object.entries(summaries)) {
      for (const chapter of chapters) {
        const theme = themeVideos[level]?.[chapter.id];
        expect(theme, `${level}/${chapter.id}`).toBeTruthy();
        expect(theme.videos.length, `${level}/${chapter.id}`).toBeGreaterThanOrEqual(1);
        expect(theme.questions).toHaveLength(3);
        for (const item of theme.questions) {
          expect(item.question.trim()).toMatch(/\?$/);
          expect(item.answer.length).toBeGreaterThan(30);
        }
      }
    }
  });
  it('ne décrit que des thèmes existants', () => {
    for (const [level, chapters] of Object.entries(themeVideos))
      for (const id of Object.keys(chapters))
        expect(
          summaries[level].some((chapter) => chapter.id === id),
          `${level}/${id}`
        ).toBe(true);
  });
  it('donne pour chaque vidéo un identifiant YouTube valide, un auteur, une durée et un résumé', () => {
    const seen = new Set();
    for (const video of allVideos()) {
      expect(video.id).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(seen.has(videoKey(video.level, video.chapter, video.id))).toBe(false);
      seen.add(videoKey(video.level, video.chapter, video.id));
      expect(video.title.length).toBeGreaterThan(3);
      expect(video.channel.length).toBeGreaterThan(1);
      expect(Number.isInteger(video.seconds) && video.seconds > 60).toBe(true);
      expect(['intro', 'approfondissement']).toContain(video.fit);
      expect(video.summary.length).toBeGreaterThan(20);
    }
  });
  it('utilise le lecteur sans cookie publicitaire et formate les durées en français', () => {
    expect(embedUrl('abcdefghijk')).toMatch(
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/abcdefghijk\?/
    );
    expect(formatDuration(420)).toBe('7 min');
    expect(formatDuration(425)).toBe('7 min 05');
    expect(formatDuration(3720)).toBe('1 h 02');
  });
});

describe('Sauvegarde des vidéos regardées', () => {
  it('transporte les marques et les notes dans l’export', () => {
    const p = freshProgress();
    p.videos = {
      'snt/internet/abcdefghijk': { watched: true, note: 'Les paquets voyagent seuls.' }
    };
    expect(parseExport(JSON.stringify(createExport(p))).progress.videos).toEqual(p.videos);
  });
  it('accepte une sauvegarde plus ancienne sans vidéos', () => {
    const p = freshProgress();
    delete p.videos;
    expect(parseExport(JSON.stringify(createExport(p))).progress.videos).toBeUndefined();
  });
  it('refuse des données de vidéo mal formées', () => {
    for (const videos of [
      [],
      { 'snt/internet/court': { watched: true } },
      { 'college/internet/abcdefghijk': { watched: true } },
      { 'snt/internet/abcdefghijk': { watched: 'oui' } },
      { 'snt/internet/abcdefghijk': { note: 'x'.repeat(2001) } },
      { 'snt/internet/abcdefghijk': { watched: true, autre: 1 } }
    ]) {
      expect(validVideos(videos)).toBe(false);
      const p = freshProgress();
      p.videos = videos;
      expect(() => parseExport(JSON.stringify(createExport(p)))).toThrow();
    }
  });
});
