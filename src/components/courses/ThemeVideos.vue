<script setup>
import { computed } from 'vue';
import AppIcon from '../AppIcon.vue';
import VideoCard from './VideoCard.vue';
import { formatDuration, themeFor } from '../../content/videos.js';
import { useVideos } from '../../composables/useVideos.js';
const props = defineProps({
  level: { type: String, required: true },
  chapter: { type: String, required: true },
  title: { type: String, default: '' },
  eyebrow: { type: String, default: 'Le thème en vidéo' },
  compact: { type: Boolean, default: false }
});
const theme = computed(() => {
  const found = themeFor(props.level, props.chapter);
  return found?.videos.length ? found : null;
});
const { watched } = useVideos();
const totalSeconds = computed(() =>
  (theme.value?.videos || []).reduce((sum, video) => sum + video.seconds, 0)
);
const seen = computed(
  () =>
    (theme.value?.videos || []).filter((video) => watched(props.level, props.chapter, video.id))
      .length
);
</script>
<template>
  <details v-if="theme && compact" class="theme-videos compact">
    <summary>
      <span class="theme-videos-icon"><AppIcon name="play" :size="18" weight="fill" /></span>
      <span
        ><strong>Le thème en vidéo</strong>
        <span class="small muted"
          >{{ theme.videos.length }} vidéo{{ theme.videos.length > 1 ? 's' : '' }} ·
          {{ formatDuration(totalSeconds) }} au total · {{ seen }} vue{{
            seen > 1 ? 's' : ''
          }}</span
        ></span
      >
    </summary>
    <div class="theme-videos-content">
      <p class="small">
        Une autre voix et un autre rythme pour aborder le même thème. Lis d’abord les questions,
        puis regarde activement : mets en pause dès que tu trouves un élément de réponse.
      </p>
      <div class="video-guide">
        <h3>Pendant le visionnage, cherche…</h3>
        <ol>
          <li v-for="item in theme.questions" :key="item.question">
            <span>{{ item.question }}</span>
            <details>
              <summary>Comparer avec une réponse possible</summary>
              <p>{{ item.answer }}</p>
            </details>
          </li>
        </ol>
      </div>
      <div class="video-grid">
        <VideoCard
          v-for="video in theme.videos"
          :key="video.id"
          :video="video"
          :level="level"
          :chapter="chapter"
          heading-tag="h4"
        />
      </div>
    </div>
  </details>
  <section v-else-if="theme" class="theme-videos">
    <div class="theme-videos-header">
      <span class="eyebrow">{{ eyebrow }}</span>
      <h2 v-if="title">{{ title }}</h2>
      <p class="small muted">
        {{ theme.videos.length }} vidéo{{ theme.videos.length > 1 ? 's' : '' }} ·
        {{ formatDuration(totalSeconds) }} au total · {{ seen }} vue{{ seen > 1 ? 's' : '' }}
      </p>
    </div>
    <div class="video-guide">
      <h3>Pendant le visionnage, cherche…</h3>
      <ol>
        <li v-for="item in theme.questions" :key="item.question">
          <span>{{ item.question }}</span>
          <details>
            <summary>Comparer avec une réponse possible</summary>
            <p>{{ item.answer }}</p>
          </details>
        </li>
      </ol>
    </div>
    <div class="video-grid">
      <VideoCard
        v-for="video in theme.videos"
        :key="video.id"
        :video="video"
        :level="level"
        :chapter="chapter"
      />
    </div>
  </section>
</template>
