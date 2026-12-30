<script setup>
import { computed, nextTick, ref, watch, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import AppIcon from './components/AppIcon.vue';
import { useProgress } from './composables/useProgress.js';
import { pageTitle } from './composables/usePageTitle.js';
const route = useRoute();
const title = computed(() => pageTitle.value || route.meta.title);
watchEffect(() => {
  if (title.value) document.title = `${title.value} — Atelier NSI`;
});
// Sur téléphone, la navigation s’ouvre depuis le bouton « Menu ».
const menuOpen = ref(false),
  menuButton = ref(null);
watch(
  () => route.fullPath,
  () => (menuOpen.value = false)
);
async function closeMenu() {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  await nextTick();
  menuButton.value?.focus();
}
function focusMain() {
  document.querySelector('#main-content')?.focus();
  document.querySelector('#main-content')?.scrollIntoView();
}
const { storage } = useProgress();
const nav = [
  { to: '/', label: 'Mon parcours', icon: 'home' },
  { to: '/programme', label: 'Les programmes', icon: 'checklist' },
  { to: '/videos', label: 'Vidéos', icon: 'video' },
  { to: '/annales', label: 'Annales guidées', icon: 'exam' },
  { to: '/competences', label: 'Mes compétences', icon: 'skills' },
  { to: '/sauvegarde', label: 'Ma sauvegarde', icon: 'save' },
  { to: '/sources', label: 'Les sources', icon: 'link' }
];
</script>
<template>
  <a class="skip-link" href="#main-content" @click.prevent="focusMain">Aller au contenu</a>
  <div class="app-shell">
    <aside class="sidebar" @keydown.esc="closeMenu">
      <RouterLink to="/" class="brand" aria-label="Atelier NSI, accueil"
        ><span class="brand-mark"><span></span><span></span></span
        ><span
          >Atelier <strong>NSI<span class="brand-dot">.</span></strong></span
        ></RouterLink
      >
      <button
        ref="menuButton"
        type="button"
        class="nav-toggle"
        :aria-expanded="menuOpen"
        aria-controls="navigation-principale"
        @click="menuOpen = !menuOpen"
      >
        <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />Menu
      </button>
      <nav
        id="navigation-principale"
        :class="{ open: menuOpen }"
        aria-label="Navigation principale"
        @click="menuOpen = false"
      >
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          :class="{
            active:
              item.to === '/'
                ? route.path === '/' ||
                  route.path.startsWith('/mission') ||
                  route.path.startsWith('/niveau')
                : route.path === item.to || route.path.startsWith(`${item.to}/`)
          }"
          ><AppIcon :name="item.icon" :size="21" /><span>{{ item.label }}</span></RouterLink
        >
      </nav>
      <div class="sidebar-note">
        <AppIcon name="hint" :size="25" />
        <p>Les bonnes idées<br />commencent par<br /><strong>de petites étapes.</strong></p>
      </div>
      <div class="sidebar-footer">Un atelier pour apprendre à penser.</div>
    </aside>
    <div class="main-shell" @click="menuOpen = false">
      <header class="topbar">
        <nav class="breadcrumb" aria-label="Fil d’Ariane">
          <RouterLink to="/">L’atelier</RouterLink><AppIcon name="chevron" :size="14" /><span
            aria-current="page"
            >{{ title }}</span
          >
        </nav>
        <RouterLink
          :to="{ path: '/sources', hash: '#fonctionnement' }"
          class="help-link"
          aria-label="Comment ça marche"
          ><AppIcon name="info" :size="17" /><span>Comment ça marche</span></RouterLink
        >
      </header>
      <div v-if="storage.message" class="storage-warning" role="status">
        <AppIcon name="warning" />{{ storage.message }}
        <RouterLink to="/sauvegarde">{{
          storage.recovery ? 'Voir la copie' : 'Exporter'
        }}</RouterLink>
      </div>
      <main id="main-content" tabindex="-1"><RouterView /></main>
      <footer class="page-footer">
        <span>Apprendre. Essayer. Comprendre.</span
        ><RouterLink to="/sources">SNT & NSI · Références officielles</RouterLink>
      </footer>
    </div>
  </div>
</template>
