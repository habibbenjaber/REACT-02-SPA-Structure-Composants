/**
 * Génère le contenu de la page Services.
 *
 * Cette fonction crée et affiche les éléments correspondant à la page Services
 * de l’application (liste des services, descriptions, etc.) dans le conteneur fourni.
 */
export default function Services() {
    //----- 1.. Créer l'élément div #divPageServices
    const renduServices = document.createElement('div');
    renduServices.id = "divPageServices";

    //----- 2.. Contenu de la page 
    renduServices.innerHTML = "<h1>Page Services</h1>";

    //----- 3.. Rendu de la page 
    return renduServices;
}
