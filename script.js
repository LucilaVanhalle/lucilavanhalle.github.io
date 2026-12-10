/* ============================================================
   PORTFOLIO — LUCILA VANHALLE
   ============================================================

   Script commun à la page d'accueil et aux études de cas.

   Objectifs :
   - Faciliter la navigation au sein du portfolio.
   - Permettre la consultation des livrables UX/UI.
   - Proposer des interactions accessibles au clavier.
   - Mutualiser les fonctionnalités communes aux pages.

   SOMMAIRE

   01. Navigation générale
   02. Fonctions réutilisables
   03. Étude de cas MyAnimeList
   04. Étude de cas Serim
   05. Étude de cas CineSwipe
   06. Lightbox et accessibilité

   ============================================================ */

/* ============================================================
   01. NAVIGATION GÉNÉRALE
   ============================================================ */

/* Affichage du bouton de retour en haut de page
   uniquement lorsque l'utilisateur a suffisamment défilé.

   Ce bouton facilite la navigation dans les contenus longs
   sans encombrer inutilement le premier écran. */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    function actualiserRetourEnHaut() {

        if (window.scrollY > 300) {
            backToTop.style.display = "flex";
        } else {
            backToTop.style.display = "none";
        }
    }

    window.addEventListener("scroll", actualiserRetourEnHaut);

    actualiserRetourEnHaut();
}

/* ============================================================
   02. FONCTIONS RÉUTILISABLES
   ============================================================ */

/* Fonction commune aux carrousels des études de cas.

   La mutualisation du comportement des carrousels permet
   de limiter les répétitions et de faciliter la maintenance.

   Paramètres :
   - identifiant : suffixe des identifiants HTML du carrousel.
   - vues : tableau contenant les images, leurs textes
     alternatifs et leurs éventuelles légendes. */

function initialiserCarrousel(identifiant, vues) {

    /* Récupération des éléments du DOM */

    const image = document.getElementById("img-" + identifiant);
    const boutonSuivant = document.getElementById("next-" + identifiant);
    const boutonPrecedent = document.getElementById("prev-" + identifiant);
    const legende = document.getElementById("legende-" + identifiant);


    /* Le script étant partagé entre plusieurs pages,
       la fonction s'arrête si le carrousel est absent. */

    if (!image || !boutonSuivant || !boutonPrecedent || vues.length === 0) {
        return;
    }


    /* L'index correspond à la position de l'image
       actuellement consultée dans le tableau. */

    let index = 0;


    /* Mise à jour du contenu et des commandes */

    function afficherVue() {

        image.src = vues[index].src;
        image.alt = vues[index].alt;

        /* Mise à jour de la légende lorsqu'elle existe. */

        if (legende && vues[index].legende !== undefined) {
            legende.textContent = vues[index].legende;
        }

        /* La flèche précédente est masquée
           lorsque la première image est affichée. */

        if (index === 0) {
            boutonPrecedent.style.display = "none";
        } else {
            boutonPrecedent.style.display = "flex";
        }

        /* La flèche suivante est masquée
           lorsque la dernière image est affichée. */

        if (index === vues.length - 1) {
            boutonSuivant.style.display = "none";
        } else {
            boutonSuivant.style.display = "flex";
        }
    }


    /* Navigation vers l'image suivante */

    boutonSuivant.addEventListener("click", function () {

        if (index < vues.length - 1) {

            index++;
            afficherVue();

            /* Déplacement du focus lorsque le bouton
               qui vient d'être utilisé disparaît. */

            if (index === vues.length - 1) {
                boutonPrecedent.focus();
            }
        }
    });


    /* Navigation vers l'image précédente */

    boutonPrecedent.addEventListener("click", function () {

        if (index > 0) {

            index--;
            afficherVue();

            if (index === 0) {
                boutonSuivant.focus();
            }
        }
    });
}

/* ============================================================
   03. ÉTUDE DE CAS MYANIMELIST
   ============================================================ */

/* 3.1 — Analyse de l'interface MyAnimeList */

initialiserCarrousel("mal", [
    {
        src: "photos_webp/accueil_mal.webp",
        alt: "Haut de la page d'accueil actuelle de MyAnimeList"
    },
    {
        src: "photos_webp/scroll_accueil_mal.webp",
        alt: "Suite de la page d'accueil actuelle de MyAnimeList"
    }
]);


/* 3.2 — Analyse de l'interface AniList */

initialiserCarrousel("anilist", [
    {
        src: "photos_webp/accueil_anilist.webp",
        alt: "Haut de la page d'accueil d'AniList"
    },
    {
        src: "photos_webp/scroll_accueil_anilist.webp",
        alt: "Suite de la page d'accueil d'AniList"
    }
]);


/* 3.3 — Présentation de la refonte */

initialiserCarrousel("refonte", [
    {
        src: "photos_webp/mal_refonte1.webp",
        alt: "Haut de la maquette de refonte de MyAnimeList avec la barre de recherche remontée, le menu simplifié, une bannière publicitaire unique et le bloc présentant les fonctionnalités."
    },
    {
        src: "photos_webp/mal_refonte2.webp",
        alt: "Milieu de la maquette présentant les rubriques Most Popular Anime, Fall 2026 Anime et Most Popular Manga limitées à six affiches homogènes."
    },
    {
        src: "photos_webp/mal_refonte3.webp",
        alt: "Bas de la maquette affichant les sections Latest News et Latest Reviews transformées en cartes visuelles aérées."
    }
]);

/* ============================================================
   04. ÉTUDE DE CAS SERIM
   ============================================================ */

/* 4.1 — Wireframes */

initialiserCarrousel("wireframes-serim", [
    {
        src: "photos_webp/serim_wireframe_tableaudebord.webp",
        alt: "Wireframe en niveaux de gris du tableau de bord principal de Serim séparant l'espace Maître du Jeu et l'espace Joueur.",
        legende: "1/3 — Wireframe du tableau de bord principal : zonage des espaces Maître du Jeu et Joueur."
    },
    {
        src: "photos_webp/serim_wireframe_character_builder.webp",
        alt: "Wireframe de la cinquième étape de création de personnage : kits d'équipement, choix d'armes et récapitulatif complet avec statistiques et encombrement.",
        legende: "2/3 — Wireframe création de personnage (Équipement) : organisation des kits et du récapitulatif."
    },
    {
        src: "photos_webp/serim_wireframe_player_dashboard.webp",
        alt: "Wireframe du dashboard joueur en trois colonnes : caractéristiques à gauche, attaques, actions et sorts au centre, notes et historique à droite.",
        legende: "3/3 — Wireframe du dashboard joueur (Combat & Sorts) : structure en trois colonnes sans défilement."
    }
]);


/* 4.2 — Maquettes haute fidélité */

initialiserCarrousel("serim", [
    {
        src: "photos_webp/serim_maquette_tableaudebord.webp",
        alt: "Tableau de bord principal de Serim séparant l'espace Maître du Jeu et l'espace Joueur.",
        legende: "1/3 — Tableau de bord principal : séparation entre espace Maître du Jeu et espace Joueur."
    },
    {
        src: "photos_webp/serim_maquette_creationperso_equipement.webp",
        alt: "Cinquième étape de création de personnage : sélection de l'équipement et calcul automatique des statistiques et de l'encombrement.",
        legende: "2/3 — Création de personnage (étape 5) : équipement, statistiques et barre d'encombrement."
    },
    {
        src: "photos_webp/serim_maquette_player_dashboard.webp",
        alt: "Dashboard joueur onglet Combat et Sorts en thème sombre : barre de vie et caractéristiques à gauche, attaques, actions et sorts au centre, notes, quêtes et historique à droite.",
        legende: "3/3 — Dashboard du joueur : affichage des informations du personnage et de l'avancement dans la campagne."
    }
]);

/* ============================================================
   05. ÉTUDE DE CAS CINESWIPE
   ============================================================ */

/* 5.1 — Parcours utilisateurs (User flows) */

initialiserCarrousel("flows-cineswipe", [
    {
        src: "photos_webp/cineswipe_userflow_swipe.webp",
        alt: "Diagramme user flow de l'écran principal Swipe de CineSwipe détaillant les quatre gestes directionnels (gauche, droite, haut, bas), l'accès aux bulles d'amis pour organiser une séance et le panneau d'informations techniques du film.",
        legende: "1/5 — User flow de l'écran Swipe : quatre gestes directionnels, fiches techniques et bulles d'amis."
    },
    {
        src: "photos_webp/cineswipe_userflow_profil.webp",
        alt: "Diagramme user flow de l'onglet Profil de CineSwipe : en-tête avec niveau et barre d'XP, édition du profil, statistiques de visionnage et onglets Favoris, À voir, Vus, Mes listes et Badges.",
        legende: "2/5 — User flow de l'onglet Profil : statistiques cinéphiles, listes personnelles et édition du profil."
    },
    {
        src: "photos_webp/cineswipe_userflow_explorer.webp",
        alt: "Diagramme user flow de l'onglet Explorer de CineSwipe : sélections personnalisées Pour vous, barre de recherche thématique avec auto-complétion et tendances du moment.",
        legende: "3/5 — User flow de l'onglet Explorer : recommandations personnalisées, recherche thématique et tendances."
    },
    {
        src: "photos_webp/cineswipe_userflow_amis.webp",
        alt: "Diagramme user flow de l'onglet Amis de CineSwipe : fil d'actualité, films en commun, ajout par QR code et organisation de séances de groupe avec sondage.",
        legende: "4/5 — User flow de l'onglet Amis : films en commun et organisation de séances avec sondage."
    },
    {
        src: "photos_webp/cineswipe_userflow_missions.webp",
        alt: "Diagramme user flow en cours de conception de l'onglet Missions de CineSwipe : barre d'XP, quêtes quotidiennes, hebdomadaires et d'exploration par pays ou époque, succès et classement.",
        legende: "5/5 — User flow de l'onglet Missions (en cours de conception avant la pause du projet) : quêtes d'exploration, badges et XP."
    }
]);


/* 5.2 — Du croquis papier au wireframe numérique */

initialiserCarrousel("cineswipe", [
    {
        src: "photos_webp/cineswipe_wireframe_explorer.webp",
        alt: "Comparaison entre le croquis papier et le wireframe Figma de l'écran Explorer de CineSwipe : barre de recherche, sélections personnalisées, thèmes populaires et tendances.",
        legende: "1/3 — Écran Explorer : du croquis papier au wireframe Figma pour chercher par thème, ambiance ou recommandation d'amis."
    },
    {
        src: "photos_webp/cineswipe_wireframe_missions.webp",
        alt: "Comparaison entre les croquis papier et les wireframes Figma de l'onglet Missions de CineSwipe : quêtes quotidiennes, grille de badges et classement entre amis.",
        legende: "2/3 — Onglet Missions : quêtes d'exploration, badges à débloquer et classement amical."
    },
    {
        src: "photos_webp/cineswipe_wireframe_profil.webp",
        alt: "Comparaison entre les croquis papier et les wireframes Figma de l'onglet Profil de CineSwipe : niveau et barre d'XP, collections de films, statistiques de visionnage et favoris.",
        legende: "3/3 — Onglet Profil : suivi du niveau d'XP, listes de films et statistiques cinéphiles."
    }
]);

/* ============================================================
   06. LIGHTBOX ET ACCESSIBILITÉ
   ============================================================ */

/* L'agrandissement des livrables permet de consulter
   leurs détails sans quitter l'étude de cas.

   La fenêtre modale est créée uniquement sur les pages
   contenant des livrables visuels. */

const imagesLivrables = document.querySelectorAll(".livrable-visuel img");

if (imagesLivrables.length > 0) {

    /* 6.1 — Création de la fenêtre modale */

    const modale = document.createElement("div");

    modale.className = "lightbox-modale";
    modale.setAttribute("role", "dialog");
    modale.setAttribute("aria-modal", "true");
    modale.setAttribute("aria-label", "Aperçu agrandi du visuel");

    modale.innerHTML = `
        <div class="lightbox-contenu">
            <button type="button"
                    class="lightbox-fermer"
                    aria-label="Fermer l'aperçu">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <img alt="">
            <p class="lightbox-legende"></p>
        </div>
    `;

    document.body.appendChild(modale);


    /* 6.2 — Récupération des éléments interactifs */

    const imgModale = modale.querySelector("img");
    const legendeModale = modale.querySelector(".lightbox-legende");
    const btnFermerModale = modale.querySelector(".lightbox-fermer");

    /* Mémorisation de l'élément à l'origine de l'ouverture
       afin de restaurer le focus après la fermeture. */

    let dernierElementFocus = null;


    /* 6.3 — Ouverture de la fenêtre modale */

    function ouvrirModale(imageCliquee) {

        dernierElementFocus = imageCliquee;

        /* Récupération de l'image actuellement affichée
           et de son texte alternatif. */

        imgModale.src = imageCliquee.src;
        imgModale.alt = imageCliquee.alt;


        /* Récupération de la légende associée au livrable. */

        const figureParent = imageCliquee.closest("figure");

        if (figureParent && figureParent.querySelector("figcaption")) {
            legendeModale.textContent =
                figureParent.querySelector("figcaption").textContent;
        } else {
            legendeModale.textContent = "";
        }


        /* Affichage de la modale et déplacement du focus
           vers la commande de fermeture. */

        modale.classList.add("active");
        btnFermerModale.focus();
    }


    /* 6.4 — Fermeture de la fenêtre modale */

    function fermerModale() {

        modale.classList.remove("active");

        /* Retour du focus vers le livrable consulté
           pour maintenir la continuité de navigation. */

        if (dernierElementFocus) {
            dernierElementFocus.focus();
        }
    }


    /* 6.5 — Interactions avec les livrables */

    for (let i = 0; i < imagesLivrables.length; i++) {

        const image = imagesLivrables[i];

        /* Les images interactives doivent pouvoir
           recevoir le focus lors de la navigation au clavier. */

        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");


        /* Ouverture à la souris ou au toucher. */

        image.addEventListener("click", function () {
            ouvrirModale(image);
        });


        /* Ouverture au clavier avec les touches
           Entrée ou Espace. */

        image.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                ouvrirModale(image);
            }
        });
    }


    /* 6.6 — Commandes de fermeture */

    btnFermerModale.addEventListener("click", fermerModale);


    /* Fermeture par un clic en dehors du contenu. */

    modale.addEventListener("click", function (event) {

        if (event.target === modale) {
            fermerModale();
        }
    });


    /* 6.7 — Navigation au clavier */

    document.addEventListener("keydown", function (event) {

        /* Les raccourcis ne sont actifs que lorsque
           la fenêtre modale est ouverte. */

        if (!modale.classList.contains("active")) {
            return;
        }


        /* Fermeture avec la touche Échap. */

        if (event.key === "Escape") {
            fermerModale();
        }


        /* Maintien du focus dans la fenêtre modale.
           Celle-ci ne possède qu'un seul élément interactif :
           le bouton de fermeture. */

        if (event.key === "Tab") {

            event.preventDefault();
            btnFermerModale.focus();
        }
    });
}