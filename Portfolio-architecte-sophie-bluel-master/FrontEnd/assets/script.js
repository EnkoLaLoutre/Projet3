
// Récupération travaux et catégories
async function recupererDonnees() {
    const reponseTravaux = await fetch("http://localhost:5678/api/works");
    const travaux = await reponseTravaux.json();

    const reponseCategories = await fetch("http://localhost:5678/api/categories");
    const categories = await reponseCategories.json();

    // Affichage filtres et travaux
    afficherFiltres(categories, travaux);
    afficherTravaux(travaux);
}

// Affichage travaux dans galerie
function afficherTravaux(travaux) {
    const galerie = document.querySelector(".gallery");
    galerie.innerHTML = "";

    travaux.forEach(travail => {
        const figure = document.createElement("figure");
        const image = document.createElement("img");
        image.src = travail.imageUrl;
        image.alt = travail.title;

        const legende = document.createElement("figcaption");
        legende.textContent = travail.title;

        figure.appendChild(image);
        figure.appendChild(legende);
        galerie.appendChild(figure);
    });
}


// Création des filtres

function afficherFiltres(categories, travaux) {
    const filtres = document.querySelector(".filters");

    // Création du bouton Tous

    const boutonTous = document.createElement("button");
    boutonTous.textContent = "Tous";
    boutonTous.classList.add("active");
    boutonTous.type = "button";

    filtres.appendChild(boutonTous);

    // Événement au clic sur Tous

    boutonTous.addEventListener("click", () => {
        afficherTravaux(travaux);
        changerFiltreActif(boutonTous);
    });

    // Création boutons catégories

    categories.forEach(categorie => {
        const bouton = document.createElement("button");

        bouton.textContent = categorie.name;
        bouton.type = "button";

        filtres.appendChild(bouton);

        // Événement au clic sur une catégorie

        bouton.addEventListener("click", () => {
            const travauxFiltres = travaux.filter(travail => {
                return travail.categoryId === categorie.id;
            });

            afficherTravaux(travauxFiltres);
            changerFiltreActif(bouton);
        });
    });
}


// Gestion du bouton actif

function changerFiltreActif(boutonSelectionne) {
    const boutons = document.querySelectorAll(".filters button");

    boutons.forEach(bouton => {
        bouton.classList.remove("active");
    });

    boutonSelectionne.classList.add("active");
}

recupererDonnees();

