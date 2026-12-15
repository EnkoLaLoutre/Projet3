async function recupererTravaux() {
    const reponse = await fetch("http://localhost:5678/api/works");
    const travaux = await reponse.json();

    // Sélection de la galerie
    const galerie = document.querySelector(".gallery");

    // Parcours des travaux
    travaux.forEach(travail => {

        // Création balise figure
        const figure = document.createElement("figure");

        // Création balise image
        const image = document.createElement("img");
        image.src = travail.imageUrl;
        image.alt = travail.title;

        // Création légende
        const legende = document.createElement("figcaption");
        legende.textContent = travail.title;

        // Lien parent/enfant dans le html
        figure.appendChild(image);
        figure.appendChild(legende);
        galerie.appendChild(figure);
    });
}

recupererTravaux();