
/**
 * main.js
 * Point d’entrée de l’application SPA.
 *
 * - Récupère la balise HTML principale ayant l’id "root"
 * - Cette balise sert de conteneur à l’application
 * - Initialise et affiche le composant principal de l’application
 * - Assure le lien entre la page HTML et le code JavaScript
 */

import { App } from './App.js';
const root = document.getElementById('root');
const renduApp = App()
root.appendChild(renduApp);