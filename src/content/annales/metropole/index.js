// Sujets Métropole complets : fiches du jour 2 (le jour 1 est dans catalog.js) et
// chargement à la demande du contenu intégral des deux jours, année par année.
import { summary as j2021 } from './catalog-2021.js';
import { summary as j2022 } from './catalog-2022.js';
import { summary as j2023 } from './catalog-2023.js';
import { summary as j2024 } from './catalog-2024.js';
import { summary as j2025 } from './catalog-2025.js';
import { summary as j2026 } from './catalog-2026.js';

export const metropoleDay2 = [j2021, j2022, j2023, j2024, j2025, j2026];

export const metropoleLoaders = {
  2021: () => import('./2021.js'),
  2022: () => import('./2022.js'),
  2023: () => import('./2023.js'),
  2024: () => import('./2024.js'),
  2025: () => import('./2025.js'),
  2026: () => import('./2026.js')
};
