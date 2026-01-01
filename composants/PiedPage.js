/**
 * Crée la structure du pied de page de l’application.
 *
 * Cette fonction initialise le pied de page qui apparaîtra en bas de l'application.
 * Il peut contenir des informations telles que les crédits, les liens importants ou
 * toute autre information pertinente.
 */

export default function PiedPage() {
    //----- 1.. Créer l'élément #piedPage
    let divPiedPage = document.createElement('div');
    divPiedPage.id = "piedPage";

    //----- 2.. Création du contenu du pied de page
    const p = document.createElement('p');
    p.textContent = '© 2025 Mon Application SPA';
    divPiedPage.appendChild(p);

    // ----- 3.. Rendu de la fonction PiedPage 
    return divPiedPage;
}