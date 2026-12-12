<script setup>
import { computed, ref } from 'vue';
import AppIcon from '../AppIcon.vue';
import { useVideos } from '../../composables/useVideos.js';
import { embedUrl, formatDuration, watchUrl } from '../../content/videos.js';
const props = defineProps({
  video: { type: Object, required: true },
  level: { type: String, required: true },
  chapter: { type: String, required: true },
  headingTag: { type: String, default: 'h3' }
});
const playing = ref(false);
const { entry } = useVideos();
const state = computed(() => entry(props.level, props.chapter, props.video.id));
const fitLabel = computed(() =>
  props.video.fit === 'intro' ? 'Pour découvrir' : 'Pour approfondir'
);
</script>
<template>
  <article class="video-card" :class="{ watched: state.watched }">
    <div class="video-frame">
      <iframe
        v-if="playing"
        :src="embedUrl(video.id)"
        :title="`Vidéo : ${video.title} (${video.channel})`"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
        loading="lazy"
      ></iframe>
      <button
        v-else
        type="button"
        class="video-facade"
        :aria-label="`Lancer la vidéo « ${video.title} », ${formatDuration(video.seconds)}`"
        @click="playing = true"
      >
        <span class="video-play"><AppIcon name="play" :size="26" weight="fill" /></span>
        <span class="video-facade-title">Lancer la vidéo</span>
        <span class="video-facade-meta"
          ><AppIcon name="clock" :size="14" />{{ formatDuration(video.seconds) }} ·
          {{ video.channel }}</span
        >
      </button>
    </div>
    <div class="video-body">
      <span class="video-fit" :class="video.fit">{{ fitLabel }}</span>
      <component :is="headingTag" class="video-title">{{ video.title }}</component>
      <p class="small muted">{{ video.channel }} · {{ formatDuration(video.seconds) }}</p>
      <p>{{ video.summary }}</p>
      <p class="video-privacy small">
        <AppIcon name="info" :size="15" />
        <span
          >La vidéo ne se charge qu’après ton clic : elle est alors fournie par YouTube, en mode
          sans cookie publicitaire. Sous-titres demandés en français quand ils existent.
          <a :href="watchUrl(video.id)" target="_blank" rel="noopener noreferrer" class="text-link"
            >Ouvrir sur YouTube ↗</a
          ></span
        >
      </p>
      <label class="video-watched"
        ><input v-model="state.watched" type="checkbox" /><span
          >J’ai regardé cette vidéo en entier</span
        ></label
      >
      <label class="video-note"
        >Ce que je retiens, en une ou deux phrases
        <textarea
          v-model="state.note"
          rows="2"
          maxlength="2000"
          placeholder="L’idée principale, c’est…"
        ></textarea>
      </label>
    </div>
  </article>
</template>
