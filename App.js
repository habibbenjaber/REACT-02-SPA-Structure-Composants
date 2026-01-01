/**
 * App.js
 * Composant principal de l’application SPA.
 *
 * - Centralise la structure générale de l’application
 * - Gère l’affichage des différentes pages (Accueil, Services, Contact)
 * - Orchestre les composants de l’application
 * - Retourne le contenu principal à injecter dans la balise "root" : 
 */
import Entete from "./composants/Entete.js";
import PiedPage from "./composants/PiedPage.js";
import Accueil from "./pages/Accueil.js";
import Contact from "./pages/Contact.js";
import Services from "./pages/Services.js";

function App() {
    const renduApp = document.createElement("div");

    const renduEntete = Entete();
    const renduPiedPage = PiedPage();
    const renduPage = Page("accueil");

    renduApp.appendChild(renduEntete);
    renduApp.appendChild(renduPage);
    renduApp.appendChild(renduPiedPage);

    //Rendu du composant App
    return renduApp;

}


/**
 * Gère la navigation entre les pages de l’application.
 *
 * Cette fonction permet d’afficher dynamiquement le contenu de la page
 * **accueil**, **services** ou **contact** en fonction de la page demandée.
 * Le contenu correspondant est injecté dans le conteneur principal de l’application.
 *
 * @param {string} page - Le nom de la page à afficher. Valeurs possibles : "accueil", "services", "contact".
 */
function Page(page) {
    let divPageContenu = document.getElementById("divPageContenu");
    if (!divPageContenu) {
        divPageContenu = document.createElement("div");
        divPageContenu.id = "divPageContenu";
    }
    else
        divPageContenu.innerHTML = "";
    //---- 1.. creer le code de la page demandée
    if (page === 'accueil')
        divPageContenu.appendChild(Accueil());
    else if (page === 'services')
        divPageContenu.appendChild(Services());
    else if (page === 'contact')
        divPageContenu.appendChild(Contact());

    return divPageContenu;
}

export { App, Page };