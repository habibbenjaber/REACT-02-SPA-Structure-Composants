/**
 * Génère le contenu de la page Accueil.
 *
 * Cette fonction crée et affiche les éléments correspondant à la page d’accueil
 * de l’application (titre, texte de présentation, etc.) dans le conteneur fourni.
 */
export default function Accueil() {
    //----- 1.. Créer l'élément div #divPageAccueil
    const renduAccueil = document.createElement('div');
    renduAccueil.id = "divPageAccueil";

    //----- 2.. Contenu de la page 
    renduAccueil.innerHTML = "<h1>Page d'accueil</h1>";

    //----- 3.. Rendu de la page 
    return renduAccueil;
}
