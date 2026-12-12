<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { levels, chapterSummaries } from '../content/courses/catalog.js';
import { allVideos, themeFor, VIDEOS_CHECKED_ON } from '../content/videos.js';
import { useVideos } from '../composables/useVideos.js';
import ThemeVideos from '../components/courses/ThemeVideos.vue';
import AppIcon from '../components/AppIcon.vue';
const route = useRoute(),
  router = useRouter();
const { watchedCount } = useVideos();
const total = computed(() => allVideos().length);
const selected = computed(() =>
  levels.some((level) => level.id === route.query.niveau) ? route.query.niveau : 'snt'
);
const chapters = computed(() =>
  chapterSummaries(selected.value).filter(
    (chapter) => themeFor(selected.value, chapter.id)?.videos.length
  )
);
function choose(id) {
  router.replace({ query: { niveau: id } });
}
</script>
<template>
  <div class="standard-page videos-page">
    <div class="page-heading">
      <span class="eyebrow">Une autre façon d’entrer dans un thème</span>
      <h1>Les vidéos explicatives</h1>
      <p>
        Pour chaque thème des trois parcours, des vidéos choisies pour leur clarté, avec des
        questions pour regarder activement.
      </p>
    </div>
    <section class="panel videos-method">
      <div>
        <h2>Regarder pour apprendre, pas seulement pour voir</h2>
        <ol>
          <li><strong>Avant :</strong> lis les questions du thème pour savoir quoi chercher.</li>
          <li>
            <strong>Pendant :</strong> mets en pause dès que tu trouves un élément de réponse, et
            reviens en arrière si un passage va trop vite.
          </li>
          <li>
            <strong>Après :</strong> écris ce que tu retiens avec tes mots, puis compare avec la
            réponse proposée et passe aux leçons pour manipuler.
          </li>
        </ol>
      </div>
      <div class="videos-counter" role="status">
        <AppIcon name="play" :size="22" weight="fill" />
        <strong>{{ watchedCount }} / {{ total }}</strong>
        <span class="small">vidéos marquées comme vues</span>
      </div>
    </section>
    <nav class="videos-levels" aria-label="Choisir un niveau">
      <button
        v-for="level in levels"
        :key="level.id"
        type="button"
        class="button compact"
        :class="selected === level.id ? 'primary' : 'secondary'"
        :aria-pressed="selected === level.id"
        @click="choose(level.id)"
      >
        {{ level.title }}
      </button>
    </nav>
    <section
      v-for="(chapter, index) in chapters"
      :id="`video-${chapter.id}`"
      :key="`${selected}-${chapter.id}`"
      class="panel videos-chapter"
    >
      <ThemeVideos
        :level="selected"
        :chapter="chapter.id"
        :title="chapter.title"
        :eyebrow="`Chapitre ${index + 1} · le thème en vidéo`"
      />
      <RouterLink
        :to="`/niveau/${selected}/chapitre/${chapter.id}/lecon/${chapter.lessons[0].id}`"
        class="text-link videos-lessons-link"
        >Passer aux leçons du chapitre pour manipuler →</RouterLink
      >
    </section>
    <p class="small muted videos-credits">
      Les vidéos appartiennent à leurs auteurs et sont intégrées depuis YouTube, sans copie. Elles
      complètent les leçons sans les remplacer : une vidéo peut simplifier, dater ou utiliser un
      vocabulaire un peu différent. Sélection vérifiée le {{ VIDEOS_CHECKED_ON }} ; une vidéo peut
      ensuite être retirée par son auteur. Un réseau d’établissement peut aussi bloquer YouTube : le
      lien « Ouvrir sur YouTube » reste alors à essayer depuis un autre réseau.
    </p>
  </div>
</template>
