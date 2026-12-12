import { computed } from 'vue';
import { useProgress } from './useProgress.js';
import { allVideos, videoKey } from '../content/videos.js';

// Les marques « vue » et les notes de visionnage sont rangées dans la sauvegarde
// habituelle, sous progress.videos, pour être exportées avec le reste du travail.
export function useVideos() {
  const { progress } = useProgress();
  function entry(level, chapter, id) {
    progress.videos ||= {};
    const key = videoKey(level, chapter, id);
    progress.videos[key] ||= { watched: false, note: '' };
    return progress.videos[key];
  }
  const watched = (level, chapter, id) =>
    Boolean(progress.videos?.[videoKey(level, chapter, id)]?.watched);
  const watchedCount = computed(
    () => allVideos().filter((v) => watched(v.level, v.chapter, v.id)).length
  );
  return { entry, watched, watchedCount };
}
