/**
 * Génère le contenu de la page Contact.
 *
 * Cette fonction crée et affiche les éléments correspondant à la page Contact
 * de l’application (formulaire, informations de contact, etc.) dans le conteneur fourni.
 */
export default function Contact() {
    //----- 1.. Créer l'élément div #divPageContact
    const renduContact = document.createElement('div');
    renduContact.id = "divPageContact";

    //----- 2.. Contenu de la page 
    renduContact.innerHTML = "<h1>Page Contact</h1>";

    //----- 3.. Rendu de la page 
    return renduContact;
}