import { ref, watchEffect } from 'vue';
// Titre précis de la page ouverte (leçon, mission, sujet…). Vide : celui de la route est utilisé.
export const pageTitle = ref('');
export function usePageTitle(title) {
  watchEffect(() => {
    pageTitle.value = title() || '';
  });
}
