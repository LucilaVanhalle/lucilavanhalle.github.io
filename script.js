// Pour ne pas afficher le bouton retour au haut de la page lorsque l'on est déjà en haut de la page
let backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
}

// Flèches de navigation des captures d'écran pour l'étude de cas

// MyAnimeList
let imgMal = document.getElementById("img-mal");
let nextMal = document.getElementById("next-mal");
let prevMal = document.getElementById("prev-mal");

if (imgMal && nextMal && prevMal) {
    nextMal.onclick = function () {
        imgMal.src = "photos_webp/scroll_accueil_mal.webp";
        nextMal.style.display = "none";
        prevMal.style.display = "flex";
        prevMal.focus();
    };

    prevMal.onclick = function () {
        imgMal.src = "photos_webp/accueil_mal.webp";
        prevMal.style.display = "none";
        nextMal.style.display = "flex";
        nextMal.focus();
    };
}

// AniList
let imgAnilist = document.getElementById("img-anilist");
let nextAnilist = document.getElementById("next-anilist");
let prevAnilist = document.getElementById("prev-anilist");

if (imgAnilist && nextAnilist && prevAnilist) {
    nextAnilist.onclick = function () {
        imgAnilist.src = "photos_webp/scroll_accueil_anilist.webp";
        nextAnilist.style.display = "none";
        prevAnilist.style.display = "flex";
        prevAnilist.focus();
    };

    prevAnilist.onclick = function () {
        imgAnilist.src = "photos_webp/accueil_anilist.webp";
        prevAnilist.style.display = "none";
        nextAnilist.style.display = "flex";
        nextAnilist.focus();
    };
}

// slider de la refonte (3 vues)
let imgRefonte = document.getElementById("img-refonte");
let nextRefonte = document.getElementById("next-refonte");
let prevRefonte = document.getElementById("prev-refonte");
let etapeRefonte = 1;

if (imgRefonte && nextRefonte && prevRefonte) {
    nextRefonte.onclick = function () {
        if (etapeRefonte === 1) {
            imgRefonte.src = "photos_webp/mal_refonte2.webp";
            imgRefonte.alt = "Milieu de la maquette présentant les rubriques Most Popular Anime, Fall 2026 Anime et Most Popular Manga limitées à six affiches homogènes.";
            prevRefonte.style.display = "flex";
            etapeRefonte = 2;
        } else if (etapeRefonte === 2) {
            imgRefonte.src = "photos_webp/mal_refonte3.webp";
            imgRefonte.alt = "Bas de la maquette affichant les sections Latest News et Latest Reviews transformées en cartes visuelles aérées.";
            nextRefonte.style.display = "none";
            prevRefonte.focus();
            etapeRefonte = 3;
        }
    };

    prevRefonte.onclick = function () {
        if (etapeRefonte === 3) {
            imgRefonte.src = "photos_webp/mal_refonte2.webp";
            imgRefonte.alt = "Milieu de la maquette présentant les rubriques Most Popular Anime, Fall 2026 Anime et Most Popular Manga limitées à six affiches homogènes.";
            nextRefonte.style.display = "flex";
            etapeRefonte = 2;
        } else if (etapeRefonte === 2) {
            imgRefonte.src = "photos_webp/mal_refonte1.webp";
            imgRefonte.alt = "Haut de la maquette de refonte de MyAnimeList avec la barre de recherche remontée, le menu simplifié, une bannière publicitaire unique et le bloc présentant les fonctionnalités.";
            prevRefonte.style.display = "none";
            nextRefonte.focus();
            etapeRefonte = 1;
        }
    };
}

// Slider des wireframes Serim (3 vues)
let imgWireframesSerim = document.getElementById("img-wireframes-serim");
let nextWireframesSerim = document.getElementById("next-wireframes-serim");
let prevWireframesSerim = document.getElementById("prev-wireframes-serim");
let legendeWireframesSerim = document.getElementById("legende-wireframes-serim");

if (imgWireframesSerim && nextWireframesSerim && prevWireframesSerim) {
    let imagesWireframes = [
        "photos_webp/serim_wireframe_tableaudebord.webp",
        "photos_webp/serim_wireframe_character_builder.webp",
        "photos_webp/serim_wireframe_player_dashboard.webp"
    ];

    let altsWireframes = [
        "Wireframe en niveaux de gris du tableau de bord principal de Serim séparant l'espace Maître du Jeu et l'espace Joueur.",
        "Wireframe de la cinquième étape de création de personnage : kits d'équipement, choix d'armes et récapitulatif complet avec statistiques et encombrement.",
        "Wireframe du dashboard joueur en trois colonnes : caractéristiques à gauche, attaques, actions et sorts au centre, notes et historique à droite."
    ];

    let legendesWireframes = [
        "1/3 — Wireframe du tableau de bord principal : zonage des espaces Maître du Jeu et Joueur.",
        "2/3 — Wireframe création de personnage (Équipement) : organisation des kits et du récapitulatif.",
        "3/3 — Wireframe du dashboard joueur (Combat & Sorts) : structure en trois colonnes sans défilement."
    ];

    let indexWireframes = 0;

    function afficherWireframeSerim() {
        imgWireframesSerim.src = imagesWireframes[indexWireframes];
        imgWireframesSerim.alt = altsWireframes[indexWireframes];
        if (legendeWireframesSerim) {
            legendeWireframesSerim.textContent = legendesWireframes[indexWireframes];
        }

        // On cache la flèche gauche sur la première image
        if (indexWireframes === 0) {
            prevWireframesSerim.style.display = "none";
        } else {
            prevWireframesSerim.style.display = "flex";
        }

        // On cache la flèche droite sur la dernière image
        if (indexWireframes === imagesWireframes.length - 1) {
            nextWireframesSerim.style.display = "none";
        } else {
            nextWireframesSerim.style.display = "flex";
        }
    }

    nextWireframesSerim.addEventListener("click", function () {
        if (indexWireframes < imagesWireframes.length - 1) {
            indexWireframes++;
            afficherWireframeSerim();
            if (indexWireframes === imagesWireframes.length - 1) {
                prevWireframesSerim.focus();
            }
        }
    });

    prevWireframesSerim.addEventListener("click", function () {
        if (indexWireframes > 0) {
            indexWireframes--;
            afficherWireframeSerim();
            if (indexWireframes === 0) {
                nextWireframesSerim.focus();
            }
        }
    });
}

// Slider des maquettes de Serim (3 vues)
let imgSerim = document.getElementById("img-serim");
let nextSerim = document.getElementById("next-serim");
let prevSerim = document.getElementById("prev-serim");
let legendeSerim = document.getElementById("legende-serim");

// On vérifie que l'on est bien sur la page de l'étude de cas Serim avant d'exécuter le code
if (imgSerim && nextSerim && prevSerim) {
    let imagesSerim = [
        "photos_webp/serim_maquette_tableaudebord.webp",
        "photos_webp/serim_maquette_creationperso_equipement.webp",
        "photos_webp/serim_maquette_player_dashboard.webp",
    ];

    let altsSerim = [
        "Tableau de bord principal de Serim séparant l'espace Maître du Jeu et l'espace Joueur.",
        "Cinquième étape de création de personnage : sélection de l'équipement et calcul automatique des statistiques et de l'encombrement.",
        "Dashboard joueur onglet Combat et Sorts en thème sombre : barre de vie et caractéristiques à gauche, attaques, actions et sorts au centre, notes, quêtes et historique à droite."
    ];

    let legendesSerim = [
        "1/3 — Tableau de bord principal : séparation entre espace Maître du Jeu et espace Joueur.",
        "2/3 — Création de personnage (étape 5) : équipement, statistiques et barre d'encombrement.",
        "3/3 — Dashboard du joueur : affichage des informations du personnage et de l'avancement dans la campagne."
    ];

    let indexSerim = 0;

    // Fonction pour mettre à jour l'image, son alt, la légende et l'affichage des flèches
    function afficherVueSerim() {
        imgSerim.src = imagesSerim[indexSerim];
        imgSerim.alt = altsSerim[indexSerim];
        if (legendeSerim) {
            legendeSerim.textContent = legendesSerim[indexSerim];
        }

        // On cache la flèche gauche sur la première image
        if (indexSerim === 0) {
            prevSerim.style.display = "none";
        } else {
            prevSerim.style.display = "flex";
        }

        // On cache la flèche droite sur la dernière image
        if (indexSerim === imagesSerim.length - 1) {
            nextSerim.style.display = "none";
        } else {
            nextSerim.style.display = "flex";
        }
    }

    nextSerim.addEventListener("click", function () {
        if (indexSerim < imagesSerim.length - 1) {
            indexSerim++;
            afficherVueSerim();
            if (indexSerim === imagesSerim.length - 1) {
                prevSerim.focus();
            }
        }
    });

    prevSerim.addEventListener("click", function () {
        if (indexSerim > 0) {
            indexSerim--;
            afficherVueSerim();
            if (indexSerim === 0) {
                nextSerim.focus();
            }
        }
    });
}

// Agrandissement des contenus
let imagesLivrables = document.querySelectorAll(".livrable-visuel img");

if (imagesLivrables.length > 0) {
    let modale = document.createElement("div");
    modale.className = "lightbox-modale";
    modale.setAttribute("role", "dialog");
    modale.setAttribute("aria-modal", "true");
    modale.setAttribute("aria-label", "Aperçu agrandi du visuel");

    modale.innerHTML = `
        <div class="lightbox-contenu">
            <button type="button" class="lightbox-fermer" aria-label="Fermer l'aperçu">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <img src="" alt="">
            <p class="lightbox-legende"></p>
        </div>
    `;

    document.body.appendChild(modale);

    let imgModale = modale.querySelector("img");
    let legendeModale = modale.querySelector(".lightbox-legende");
    let btnFermerModale = modale.querySelector(".lightbox-fermer");
    let dernierElementFocus = null;

    function ouvrirModale(imageCliquee) {
        dernierElementFocus = imageCliquee;
        imgModale.src = imageCliquee.src;
        imgModale.alt = imageCliquee.alt;

        let figureParent = imageCliquee.closest("figure");
        if (figureParent && figureParent.querySelector("figcaption")) {
            legendeModale.textContent = figureParent.querySelector("figcaption").textContent;
        } else {
            legendeModale.textContent = "";
        }

        modale.classList.add("active");
        btnFermerModale.focus();
    }

    function fermerModale() {
        modale.classList.remove("active");
        if (dernierElementFocus) {
            dernierElementFocus.focus();
        }
    }

    for (let i = 0; i < imagesLivrables.length; i++) {
        let img = imagesLivrables[i];
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "Agrandir l'image");

        img.addEventListener("click", function () {
            ouvrirModale(img);
        });

        img.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                ouvrirModale(img);
            }
        });
    }

    btnFermerModale.addEventListener("click", fermerModale);

    modale.addEventListener("click", function (event) {
        if (event.target === modale) {
            fermerModale();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modale.classList.contains("active")) {
            fermerModale();
        }
    });
}

// Slider des user flows CineSwipe (5 vues)
let imgFlowsCineswipe = document.getElementById("img-flows-cineswipe");
let nextFlowsCineswipe = document.getElementById("next-flows-cineswipe");
let prevFlowsCineswipe = document.getElementById("prev-flows-cineswipe");
let legendeFlowsCineswipe = document.getElementById("legende-flows-cineswipe");

if (imgFlowsCineswipe && nextFlowsCineswipe && prevFlowsCineswipe) {
    let imagesFlowsCineswipe = [
        "photos_webp/cineswipe_userflow_swipe.webp",
        "photos_webp/cineswipe_userflow_profil.webp",
        "photos_webp/cineswipe_userflow_explorer.webp",
        "photos_webp/cineswipe_userflow_amis.webp",
        "photos_webp/cineswipe_userflow_missions.webp"
    ];

    let altsFlowsCineswipe = [
        "Diagramme user flow de l'écran principal Swipe de CineSwipe détaillant les quatre gestes directionnels (gauche, droite, haut, bas), l'accès aux bulles d'amis pour organiser une séance et le panneau d'informations techniques du film.",
        "Diagramme user flow de l'onglet Profil de CineSwipe : en-tête avec niveau et barre d'XP, édition du profil, statistiques de visionnage et onglets Favoris, À voir, Vus, Mes listes et Badges.",
        "Diagramme user flow de l'onglet Explorer de CineSwipe : sélections personnalisées Pour vous, barre de recherche thématique avec auto-complétion et tendances du moment.",
        "Diagramme user flow de l'onglet Amis de CineSwipe : fil d'actualité, films en commun, ajout par QR code et organisation de séances de groupe avec sondage.",
        "Diagramme user flow en cours de conception de l'onglet Missions de CineSwipe : barre d'XP, quêtes quotidiennes, hebdomadaires et d'exploration par pays ou époque, succès et classement."
    ];

    let legendesFlowsCineswipe = [
        "1/5 — User flow de l'écran Swipe : quatre gestes directionnels, fiches techniques et bulles d'amis.",
        "2/5 — User flow de l'onglet Profil : statistiques cinéphiles, listes personnelles et édition du profil.",
        "3/5 — User flow de l'onglet Explorer : recommandations personnalisées, recherche thématique et tendances.",
        "4/5 — User flow de l'onglet Amis : films en commun et organisation de séances avec sondage.",
        "5/5 — User flow de l'onglet Missions (en cours de conception avant la pause du projet) : quêtes d'exploration, badges et XP."
    ];

    let indexFlowsCineswipe = 0;

    function afficherFlowCineswipe() {
        imgFlowsCineswipe.src = imagesFlowsCineswipe[indexFlowsCineswipe];
        imgFlowsCineswipe.alt = altsFlowsCineswipe[indexFlowsCineswipe];
        if (legendeFlowsCineswipe) {
            legendeFlowsCineswipe.textContent = legendesFlowsCineswipe[indexFlowsCineswipe];
        }

        if (indexFlowsCineswipe === 0) {
            prevFlowsCineswipe.style.display = "none";
        } else {
            prevFlowsCineswipe.style.display = "flex";
        }

        if (indexFlowsCineswipe === imagesFlowsCineswipe.length - 1) {
            nextFlowsCineswipe.style.display = "none";
        } else {
            nextFlowsCineswipe.style.display = "flex";
        }
    }

    nextFlowsCineswipe.addEventListener("click", function () {
        if (indexFlowsCineswipe < imagesFlowsCineswipe.length - 1) {
            indexFlowsCineswipe++;
            afficherFlowCineswipe();
            if (indexFlowsCineswipe === imagesFlowsCineswipe.length - 1) {
                prevFlowsCineswipe.focus();
            }
        }
    });

    prevFlowsCineswipe.addEventListener("click", function () {
        if (indexFlowsCineswipe > 0) {
            indexFlowsCineswipe--;
            afficherFlowCineswipe();
            if (indexFlowsCineswipe === 0) {
                nextFlowsCineswipe.focus();
            }
        }
    });
}

// Slider des planches croquis + wireframes CineSwipe (3 vues)
let imgCineswipe = document.getElementById("img-cineswipe");
let nextCineswipe = document.getElementById("next-cineswipe");
let prevCineswipe = document.getElementById("prev-cineswipe");
let legendeCineswipe = document.getElementById("legende-cineswipe");

if (imgCineswipe && nextCineswipe && prevCineswipe) {
    let imagesCineswipe = [
        "photos_webp/cineswipe_wireframe_explorer.webp",
        "photos_webp/cineswipe_wireframe_missions.webp",
        "photos_webp/cineswipe_wireframe_profil.webp"
    ];

    let altsCineswipe = [
        "Comparaison entre le croquis papier et le wireframe Figma de l'écran Explorer de CineSwipe : barre de recherche, sélections personnalisées, thèmes populaires et tendances.",
        "Comparaison entre les croquis papier et les wireframes Figma de l'onglet Missions de CineSwipe : quêtes quotidiennes, grille de badges et classement entre amis.",
        "Comparaison entre les croquis papier et les wireframes Figma de l'onglet Profil de CineSwipe : niveau et barre d'XP, collections de films, statistiques de visionnage et favoris."
    ];

    let legendesCineswipe = [
        "1/3 — Écran Explorer : du croquis papier au wireframe Figma pour chercher par thème, ambiance ou recommandation d'amis.",
        "2/3 — Onglet Missions : quêtes d'exploration, badges à débloquer et classement amical.",
        "3/3 — Onglet Profil : suivi du niveau d'XP, listes de films et statistiques cinéphiles."
    ];

    let indexCineswipe = 0;

    function afficherVueCineswipe() {
        imgCineswipe.src = imagesCineswipe[indexCineswipe];
        imgCineswipe.alt = altsCineswipe[indexCineswipe];
        if (legendeCineswipe) {
            legendeCineswipe.textContent = legendesCineswipe[indexCineswipe];
        }

        if (indexCineswipe === 0) {
            prevCineswipe.style.display = "none";
        } else {
            prevCineswipe.style.display = "flex";
        }

        if (indexCineswipe === imagesCineswipe.length - 1) {
            nextCineswipe.style.display = "none";
        } else {
            nextCineswipe.style.display = "flex";
        }
    }

    nextCineswipe.addEventListener("click", function () {
        if (indexCineswipe < imagesCineswipe.length - 1) {
            indexCineswipe++;
            afficherVueCineswipe();
            if (indexCineswipe === imagesCineswipe.length - 1) {
                prevCineswipe.focus();
            }
        }
    });

    prevCineswipe.addEventListener("click", function () {
        if (indexCineswipe > 0) {
            indexCineswipe--;
            afficherVueCineswipe();
            if (indexCineswipe === 0) {
                nextCineswipe.focus();
            }
        }
    });
}