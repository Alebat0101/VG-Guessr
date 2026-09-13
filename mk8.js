const menu = document.getElementById("menu");
const detectiveButton = document.getElementById("detective");
const detectiveConfig = document.getElementById("detective-config");
const cartographeButton = document.getElementById("cartographe");
const cartographeConfig = document.getElementById("cartographe-config");
const cancelDetective = document.getElementById("cancelDetective");
const cancelCarto = document.getElementById("cancelCarto");

// Ouverture configuration - detective
detectiveButton.addEventListener("click", () => {
    menu.classList.add("hide");
    detectiveConfig.classList.add("show");
});

// Ouverture configuration - cartographe
cartographeButton.addEventListener("click", () => {
    alert("Ce mode n'est pas encore disponible. Veuillez jouer en mode détective !");
});

// Retour menu - detective
cancelDetective.addEventListener("click", () => {
    detectiveConfig.classList.remove("show");
    cartographeConfig.classList.remove("show");
    menu.classList.remove("hide");
});

// Retour menu - cartographe
cancelCarto.addEventListener("click", () => {
    detectiveConfig.classList.remove("show");
    cartographeConfig.classList.remove("show");
    menu.classList.remove("hide");
});

// INFOS
const btnInfo = document.getElementById('bouton-info');
const modes = document.getElementById('menu');
const infosGeolm3 = document.getElementById('infos-geolm3');
const btnRetour = document.getElementById('button-modselection')
const boutonRetour = document.getElementById('bouton-retour');

boutonRetour.addEventListener('click', () => {
    window.location.href = 'dispo.html';
});

btnInfo.addEventListener('click', () => {
  modes.style.display = 'none';         // Cache le menu
  infosGeolm3.style.display = 'block'; // Affiche la section infos
});

btnRetour.addEventListener('click', () => {
  modes.style.display = 'block';         
  infosGeolm3.style.display = 'none'; 
});

// Démarrage partie - detective
document.getElementById("startDetective").addEventListener("click", () => {
    const nbPhotosDetective = parseInt(document.getElementById("nbPhotosDetective").value);
    const seedDetective = document.getElementById("seedDetective").value;
    // Vérification nombre de photos
    if (isNaN(nbPhotosDetective) || nbPhotosDetective < 1 || nbPhotosDetective > 167) {
        alert("Le nombre de photos doit être compris entre 1 et 167.");
        return;
    }
    // Vérification seed
    if (!/^\d{6}$/.test(seedDetective)) {
        alert("La seed doit contenir exactement 6 chiffres.");
        return;
    }
    const gameData = generateGame(
        nbPhotosDetective,
        seedDetective
    );
    if (gameData.length === 0) {
        alert("Impossible de générer cette partie.");
        return;
    }

    startGame("detective", gameData);
});

// Démarrage partie - cartographe
document.getElementById("startCartographe").addEventListener("click", () => {
    const nbPhotosCartographe = parseInt(document.getElementById("nbPhotosCartographe").value);
    const seedCartographe = document.getElementById("seedCartographe").value;
    // Vérification nombre de photos
    if (isNaN(nbPhotosCartographe) || nbPhotosCartographe < 1 || nbPhotosCartographe > 167) {
        alert("Le nombre de photos doit être compris entre 1 et 167.");
        return;
    }
    // Vérification seed
    if (!/^\d{6}$/.test(seedCartographe)) {
        alert("La seed doit contenir exactement 6 chiffres.");
        return;
    }
    const gameData = generateGame(
        nbPhotosCartographe,
        seedCartographe
    );
    if (gameData.length === 0) {
        alert("Impossible de générer cette partie.");
        return;
    }
    startGame("cartographe", gameData);
});


// VARIABLES DU JEU
let currentPhotoIndex = 0;
let score = 0;
let correctAnswers = 0;
let attempts = 1;
let floorHintUsed = false;
let roomHintUsed = false;
let currentMaxScore = 100;
let messageTimeout;
let gameMode = "detective";
let xPercent = null;
let yPercent = null;
let validateLocked = false;

// RÉCUPÉRER LES ÉLÉMENTS D'UN MODE
function getGameElements(mode) {
    const game = document.getElementById(`${mode}-game`);
    if (!game) {
        console.error(`Le jeu "${mode}" n'existe pas dans le HTML.`);
        return null;
    }
    return {
        game: game,
        image: game.querySelector(".game-image"),
        progress: game.querySelector(".progress"),
        score: game.querySelector(".score"),
        message: game.querySelector(".gameMessage"),
        // Éléments uniquement présents dans le mode détective
        coupe: game.querySelector(".answer-coupe"),
        circuit: game.querySelector(".answer-circuit"),
        // Boutons communs
        skip: game.querySelector(".skip"),
        validate: game.querySelector(".validate"),
        floorHint: game.querySelector(".floorHint"),
        roomHint: game.querySelector(".roomHint"),
        // Textes des indices
        coupeHintText: game.querySelector(".coupeHintText"),
        circuitHintText: game.querySelector(".circuitHintText"),
        // Bouton uniquement présent dans le cartographe
        afficheCarte: game.querySelector(".affiche-carte")
    };
}

// Récupérer les deux modes
const detective = getGameElements("detective");
const cartographe = getGameElements("cartographe");
// RÉCUPÉRER LE MODE ACTUEL
function getCurrentElements() {
    if (gameMode === "detective") {
        return detective;
    }
    if (gameMode === "cartographe") {
        return cartographe;
    }
    console.error("Mode de jeu inconnu :", gameMode);
    return null;
}

// AFFICHER UNE PHOTO
function displayPhoto() {
    const elements = getCurrentElements();
    if (!elements) {
        return;
    }

    // Réactiver le bouton Valider pour la nouvelle photo
    validateLocked = false;
    if (elements.validate) {
        elements.validate.disabled = false;
    }

    const photo = currentGame[currentPhotoIndex];
    if (!photo) {
        console.error("Photo introuvable :", currentPhotoIndex);
        return;
    }
    // Image
    elements.image.src = photo.image;
    // Progression
    elements.progress.textContent =
        `Photo ${currentPhotoIndex + 1} / ${currentGame.length}`;
    // Score
    elements.score.textContent =
        `Score : ${score}`;
    // Réinitialiser les indices
    floorHintUsed = false;
    roomHintUsed = false;
    currentMaxScore = 100;
    // Effacer les textes des indices
    elements.coupeHintText.textContent = "";
    elements.circuitHintText.textContent = "";
    // Réinitialiser les tentatives
    attempts = 1;
    // Cacher le message
    clearTimeout(messageTimeout);
    elements.message.style.display = "none";
    elements.message.textContent = "";
}

function nextPhoto() {
    validateLocked = false;
    // Cacher l'écran de résultats du cartographe
    if (cartographeResults) {
        cartographeResults.style.display = "none";
    }
    // Afficher à nouveau l'écran principal du cartographe
    if (gameMode === "cartographe") {
        cartographeGame.style.display = "block";
    }
    currentPhotoIndex++;
    // Fin de partie
    if (currentPhotoIndex >= currentGame.length) {
        endGame();
        return;
    }
    const elements = getCurrentElements();

    // Mode détective
    if (gameMode === "detective") {
        if (elements.coupe) {
            elements.coupe.value = "";
        }
        if (elements.circuit) {
            elements.circuit.value = "";
        }
    }

    // Mode cartographe
    if (gameMode === "cartographe") {
        xPercent = null;
        yPercent = null;
        floorInput.value = "";
        landingInput.value = "";
        mapContainer.style.display = "none";
        floorMap.onload = null;
        floorMap.onerror = null;
        floorMap.removeAttribute("src");
        mapMarker.style.display = "none";
        mapMarker.style.left = "0";
        mapMarker.style.top = "0";
    }
    // Afficher la nouvelle photo
    displayPhoto();
}

// NORMALISER UNE RÉPONSE
function normalizeAnswer(text) {
    return text
        .toString()
        .toLowerCase()
        // Enlever les accents
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        // Enlever espaces, tirets et underscores
        .replace(/[\s\-_]/g, "")
        // Enlever caractères spéciaux
        .replace(/[^\w]/g, "")
        .trim();
}

// VALIDATION DU MODE DÉTECTIVE
function validateDetective() {
    if (validateLocked) {
        return;
    }
    const elements = detective;
    const coupe = elements.coupe.value.trim();
    const circuit = elements.circuit.value.trim();
    // Vérifier que les trois champs sont remplis
    if (
        coupe === "" ||
        circuit === "" 
    ) {
        alert("Veuillez remplir les trois champs.");
        return;
    }
    const vraiePhoto =
        currentGame[currentPhotoIndex];
    // Calcul du score maximal actuel
    const maxPoints = Math.max(
        0,
        currentMaxScore - (attempts - 1) * 25
    );
    // Vérification coupe
    const coupeBon =
        normalizeAnswer(coupe) ===
        normalizeAnswer(vraiePhoto.coupe);
    // Vérification palier
    const circuitBon =
        normalizeAnswer(circuit) ===
        normalizeAnswer(vraiePhoto.circuit);

    // BONNE RÉPONSE
    if (
        coupeBon &&
        circuitBon
    ) {
        const points = maxPoints;
        if (points === 100) {
            correctAnswers++;
        }
        score += points;
        validateLocked = true;
        elements.validate.disabled = true;
        const message = elements.message;
        message.style.display = "block";
        message.style.color = "#5cff5c";
        message.textContent =
            `✅ Bonne réponse ! +${points} points`;
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => {
            nextPhoto();
        }, 1500);
        return;
    }

    // MAUVAISE RÉPONSE
    attempts++;
    const message = elements.message;
    clearTimeout(messageTimeout);
    message.style.display = "block";
    message.style.color = "#ff5555";
    const scoreRestant = Math.max(
        0,
        maxPoints - 25
    );
    message.textContent =
        `❌ Mauvaise réponse ! Tentative ${attempts}
Score maximal restant : ${scoreRestant} points`;
    messageTimeout = setTimeout(() => {
        message.style.display = "none";
    }, 3000);
}

// VALIDATION DU MODE CARTOGRAPHE
function validateCartographe() {
    const elements = cartographe;
    // 1. Vérification que la position sur la carte a été sélectionnée
    if (xPercent === null || yPercent === null) {
        elements.message.style.display = "block";
        elements.message.style.color = "#ff5555";
        elements.message.textContent =
            "❌ Veuillez sélectionner une position sur la carte.";
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => {
            elements.message.style.display = "none";
        }, 3000);
        return;
    }

    const photo = currentGame[currentPhotoIndex];
    const etageUtilisateur = floorInput.value.trim();
    const palierUtilisateur = landingInput.value.trim();
    // 2. Vérification des champs
    if (etageUtilisateur === "" || palierUtilisateur === "") {
        elements.message.style.display = "block";
        elements.message.style.color = "#ff5555";
        elements.message.textContent =
            "❌ Veuillez renseigner l'étage et le palier.";
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => {
            elements.message.style.display = "none";
        }, 3000);
        return;
    }

    // 3. Vérification de l'étage
    const etageBon =
        normalizeAnswer(etageUtilisateur) ===
        normalizeAnswer(photo.etage);
    // ÉTAGE FAUX
    if (!etageBon) {
        const message =
            "❌ Mauvaise réponse ! L'étage est incorrect.";
        showCartographeResult(
            message,
            "#ff5555"
        );
        return;
    }

    // Étage correct
    let pointsGagnes = 50;
    let penaliteIndices = 0;
    if (floorHintUsed) penaliteIndices += 75;
    if (roomHintUsed) penaliteIndices += 50;
    // 4. Vérification du palier
    const palierBon =
        normalizeAnswer(palierUtilisateur) ===
        normalizeAnswer(photo.palier);
    // PALIER CORRECT
    if (palierBon) {
        // Distance entre le clic du joueur et la vraie position
        const deltaX = xPercent - photo.x;
        const deltaY = yPercent - photo.y;
        const distanceEcissure = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        // 1 point de pénalité par tranche de 1.7%
        const penalite = Math.floor(distanceEcissure/1.7);
        // Bonus carte : 0 à 50
        const pointsCarte = Math.max(0, 50 - penalite);
        pointsGagnes += pointsCarte;
        pointsGagnes = Math.max(0, pointsGagnes - penaliteIndices);
        score += pointsGagnes;
        if (pointsGagnes >= 90) {
            correctAnswers++;
        }
        const message =
            `✅ Étage et palier corrects ! +${pointsGagnes} points`;
        showCartographeResult(message, "#5cff5c");
    } else {
        // Palier faux : uniquement les 50 points de l'étage
        pointsGagnes = Math.max(0, pointsGagnes - penaliteIndices);
        score += pointsGagnes;
        const message = `⚠️ Étage correct ! +${pointsGagnes} points. Le palier est incorrect.`;
        showCartographeResult(message, "#ffcc00");
    }
}

// BOUTON VALIDER
function validateCurrentGame() {
    if (gameMode === "detective") {
        validateDetective();
        return;
    }
    if (gameMode === "cartographe") {
        validateCartographe();
        return;
    }
}

// INDICE ÉTAGE
function useFloorHint() {
    const elements = getCurrentElements();
    if (!elements) {
        return;
    }
    // Indice déjà utilisé
    if (floorHintUsed) {
        return;
    }
    floorHintUsed = true;
    // Retirer 75 points du score maximal
    currentMaxScore = Math.max(0, currentMaxScore - 75);
    const photo = currentGame[currentPhotoIndex];
    elements.coupeHintText.textContent =
        "💡 Coupe : " + photo.coupe ;
}

// INDICE DLC
function useRoomHint() {
    const elements = getCurrentElements();
    if (!elements) {
        return;
    }

    // Indice déjà utilisé
    if (roomHintUsed) {
        return;
    }

    roomHintUsed = true;

    // Retirer 50 points du score maximal
    currentMaxScore = Math.max(0, currentMaxScore - 50);

    const photo = currentGame[currentPhotoIndex];

    // Coupes dont les circuits sont inclus dans le DLC
    const coupesDLC = [
        "Coupe Oeuf",
        "Coupe Triforce",
        "Coupe Clochette",
        "Coupe Crossing"
    ];

    if (coupesDLC.includes(photo.coupe)) {
        elements.circuitHintText.textContent =
            "💡 Circuit inclus dans le DLC";
    } else {
        elements.circuitHintText.textContent =
            "💡 Circuit non inclus dans le DLC";
    }
}


// CONFIGURATION DES BOUTONS

// DÉTECTIVE
detective.skip.addEventListener("click", () => {
    nextPhoto();
});
detective.validate.addEventListener("click", () => {
    validateCurrentGame();
});
detective.floorHint.addEventListener("click", () => {
    useFloorHint();
});
detective.roomHint.addEventListener("click", () => {
    useRoomHint();
});

// CARTOGRAPHE
cartographe.skip.addEventListener("click", () => {
    nextPhoto();
});
cartographe.validate.addEventListener("click", () => {
    validateCurrentGame();
});
cartographe.floorHint.addEventListener("click", () => {
    useFloorHint();
});
cartographe.roomHint.addEventListener("click", () => {
    useRoomHint();
});

// BOUTON AFFICHER LA CARTE
if (cartographe.afficheCarte) {
    cartographe.afficheCarte.addEventListener("click", () => {
        console.log("Bouton Afficher la carte cliqué");
    });
}

// FIN DE PARTIE
function endGame() {
    // Cacher tous les écrans du cartographe
    cartographeGame.style.display = "none";
    cartographeChoice.style.display = "none";
    cartographeResults.style.display = "none";
    // Cacher le jeu détective
    detective.game.style.display = "none";
    const resultScreen =
        document.getElementById("result-screen");
    resultScreen.style.display = "block";
    // Score maximal
    const scoreMax =
        currentGame.length * 100;
    document.getElementById("final-score")
        .textContent =
        `Score : ${score} / ${scoreMax}`;
    if (gameMode === "cartographe") {
        document.getElementById("final-correct")
            .textContent =
            `Photos identifiées (+= 90 pts) : ${correctAnswers} / ${currentGame.length}`;
    }
    if (gameMode === "detective") {
        document.getElementById("final-correct")
            .textContent =
            `Photos identifiées immédiatement (100 pts) : ${correctAnswers} / ${currentGame.length}`;
    }

}

// RETOUR AU MENU
document.getElementById("return-menu")
    .addEventListener("click", () => {
        // Cacher les résultats
        document.getElementById("result-screen")
            .style.display = "none";
        // Afficher le menu
        menu.classList.remove("hide");
        menu.style.display = "block";
    });

// DÉMARRER UN MODE
function startGame(mode, gameData) {
    menu.classList.add("hide");
    menu.style.display = "none";
    // Définir le mode
    gameMode = mode;
    validateLocked = false;
    // Définir les photos
    currentGame = gameData;
    // Réinitialiser le jeu
    currentPhotoIndex = 0;
    score = 0;
    correctAnswers = 0;
    attempts = 1;
    floorHintUsed = false;
    roomHintUsed = false;
    currentMaxScore = 100;
    // Cacher les deux jeux
    detective.game.style.display = "none";
    cartographe.game.style.display = "none";
    cartographeResults.style.display = "none";
    // Cacher l'écran de configuration
    detectiveConfig.classList.remove("show");
    cartographeConfig.classList.remove("show");
    // Cacher l'écran de résultats
    document.getElementById("result-screen")
        .style.display = "none";
    // Afficher le bon mode
    const elements = getCurrentElements();
    elements.game.style.display = "block";
    // Afficher la première photo
    displayPhoto();
}


// CARTES

const cartographeGame = document.getElementById("cartographe-game");
const cartographeChoice = document.getElementById("cartographe-choice");
const afficheCarteBtn = document.querySelector(".affiche-carte");
const backToGameBtn = document.getElementById("backToGame");
const showMapBtn = document.getElementById("showMap");
const floorInput = document.getElementById("floorInput");
const landingInput = document.getElementById("landingInput");
const mapContainer = document.getElementById("mapContainer");
const floorMap = document.getElementById("floorMap");
const cartographeResults = document.getElementById("cartographe-results");
const trueMapContainer = document.getElementById("TrueMapContainer");
const trueMapWrapper = document.getElementById("TrueMapWrapper");
const trueFloorMap = document.getElementById("TrueFloorMap");
const trueMapMarker = document.getElementById("TrueMapMarker");
const cartographeResultMessage = document.getElementById("cartographe-result-message");
const nextCartographePhoto = document.getElementById("nextCartographePhoto");

nextCartographePhoto.addEventListener("click", () => {
    nextPhoto();
});

// Afficher la scène de choix
afficheCarteBtn.addEventListener("click", () => {
    cartographeGame.style.display = "none";
    cartographeChoice.style.display = "block";
    // Réinitialiser les champs
    floorInput.value = "";
    landingInput.value = "";
    mapContainer.style.display = "none";
    floorMap.onload = null;
    floorMap.onerror = null;
    floorMap.removeAttribute("src");
});

// Afficher la carte
showMapBtn.addEventListener("click", function () {
    // Récupération des valeurs
    const floor = floorInput.value.trim().toUpperCase();
    const landing = landingInput.value.trim();
    // Vérification
    if (floor === "" || landing === "") {
        alert("Veuillez renseigner l'étage et le palier.");
        return;
    }
    // Nom du fichier sans extension
    const mapName = `${floor} - ${landing}`;
    // Cacher la carte précédente
    mapContainer.style.display = "none";
    // On commence par chercher le PNG
    floorMap.src = `MK8G/${mapName}.png`;
    floorMap.onload = function () {
        // Le PNG existe
        mapContainer.style.display = "block";
    };
    floorMap.onerror = function () {
        floorMap.src = `LM3M/${mapName}.jpg`;
        floorMap.onload = function () {
            // Le JPG existe
            mapContainer.style.display = "block";
        };
        floorMap.onerror = function () {
            // Aucun fichier trouvé
            mapContainer.style.display = "none";
            alert(`L'étage ou le palier recherché n'existe pas !`);
        };
    };
});

// Retour à l'écran principal
backToGameBtn.addEventListener("click", () => {
    cartographeChoice.style.display = "none";
    cartographeGame.style.display = "block";
});

// Marqueur sur la carte
const mapWrapper = document.getElementById("mapWrapper");
const mapMarker = document.getElementById("mapMarker");

mapWrapper.addEventListener("click", function(event) {
    // Dimensions et position de la carte
    const rect = floorMap.getBoundingClientRect();
    // Position du clic par rapport à la carte
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    // Conversion en pourcentage
    xPercent = (x / rect.width) * 100;
    yPercent = (y / rect.height) * 100;
    // Affichage très précis dans la console
    console.log(`X: ${xPercent.toFixed(4)}% | Y: ${yPercent.toFixed(4)}%`);
    // Position du marqueur
    mapMarker.style.left = `${xPercent}%`;
    mapMarker.style.top = `${yPercent}%`;
    // Afficher le marqueur
    mapMarker.style.display = "block";
});

function showCartographeResult(message, color) {
    const photo = currentGame[currentPhotoIndex];
    // Cacher l'écran principal
    cartographeGame.style.display = "none";
    // Afficher l'écran résultat
    cartographeResults.style.display = "block";
    // Mettre à jour progression et score
    cartographeResults.querySelector(".progress").textContent =
        `Photo ${currentPhotoIndex + 1} / ${currentGame.length}`;
    cartographeResults.querySelector(".score").textContent =
        `Score : ${score}`;
    // Afficher le message
    cartographeResultMessage.style.display = "block";
    cartographeResultMessage.style.color = color;
    cartographeResultMessage.textContent = message;
    // Réinitialiser la carte
    trueMapContainer.style.display = "none";
    trueMapMarker.style.display = "none";
    trueFloorMap.onload = null;
    trueFloorMap.onerror = null;
    // Récupération de l'étage et du palier
    const floor = photo.etage.toString().trim().toUpperCase();
    const landing = photo.palier.toString().trim();
    const mapName = `${floor} - ${landing}`;
    // Recherche PNG puis JPG
    trueFloorMap.src = `LM3M/${mapName}.png`;
    trueFloorMap.onload = function () {
        trueMapContainer.style.display = "block";
        // Positionner le marqueur une fois la carte chargée
        trueMapMarker.style.left = `${photo.x}%`;
        trueMapMarker.style.top = `${photo.y}%`;
        trueMapMarker.style.display = "block";
    };
    trueFloorMap.onerror = function () {
        trueFloorMap.src = `LM3M/${mapName}.jpg`;
        trueFloorMap.onload = function () {
            trueMapContainer.style.display = "block";
            // Positionner le marqueur
            trueMapMarker.style.left = `${photo.x}%`;
            trueMapMarker.style.top = `${photo.y}%`;
            trueMapMarker.style.display = "block";
        };
        trueFloorMap.onerror = function () {
            trueMapContainer.style.display = "none";
            console.error(`Impossible de trouver la carte ${mapName}.png ou ${mapName}.jpg`);
        };
    };
}
