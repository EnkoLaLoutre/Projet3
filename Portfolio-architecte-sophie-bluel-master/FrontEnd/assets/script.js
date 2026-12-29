
// Récupération des données
async function getData() {
    const answerWorks = await fetch("http://localhost:5678/api/works");
    const works = await answerWorks.json();

    const answerCategories = await fetch("http://localhost:5678/api/categories");
    const categories = await answerCategories.json();

    return { works, categories };
}

// Initialisation
async function init() {
    const { works, categories } = await getData();

    showWorks(works);
    showFilters(categories, works);
}

// Affichage des travaux
function showWorks(works, filter = 0) {
    const gallery = document.querySelector(".gallery");
    gallery.innerHTML = "";

    const filteredWorks = filter === 0
        ? works
        : works.filter(work => work.categoryId === filter);

    const fragment = document.createDocumentFragment();

    for (const work of filteredWorks) {
        const figure = document.createElement("figure");

        figure.innerHTML = `
            <img src="${work.imageUrl}" alt="${work.title}">
            <figcaption>${work.title}</figcaption>
        `;

        fragment.appendChild(figure);
    }

    gallery.appendChild(fragment);
}

// Création des filtres
function showFilters(categories, works) {
    const filters = document.querySelector(".filters");
    const fragment = document.createDocumentFragment();

    // Bouton Tous
    const buttonAll = document.createElement("button");
    buttonAll.textContent = "Tous";
    buttonAll.type = "button";
    buttonAll.classList.add("active");

    buttonAll.addEventListener("click", () => {
        showWorks(works);
        changeActifFilter(buttonAll);
    });

    fragment.appendChild(buttonAll);

    // Boutons des catégories
    for (const category of categories) {
        const button = document.createElement("button");
        button.textContent = category.name;
        button.type = "button";

        button.addEventListener("click", () => {
            showWorks(works, category.id);
            changeActifFilter(button);
        });

        fragment.appendChild(button);
    }

    filters.appendChild(fragment);
}

// Gestion du filtre actif
function changeActifFilter(selectedButton) {
    document.querySelector(".active").classList.remove("active");

    selectedButton.classList.add("active");
}

// Lancement du programme
init();

// mini 5, mais jusqu'à étape 7 au mieux
