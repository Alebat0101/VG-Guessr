let currentGame = [];

/*Générateur pseudo-aléatoire basé sur une seed
Même seed = même résultat*/
function seededRandom(seed){
    let value = seed % 2147483647;
    if(value <= 0){
        value += 2147483646;
    }
    return function(){
        value = value * 16807 % 2147483647;
        return (value - 1) / 2147483646;
    }
}

/*Mélange un tableau avec une seed*/
function shuffle(array, random){
    let result = [...array];
    for(let i = result.length - 1; i > 0; i--){
        let j = Math.floor(random() * (i + 1));
        [result[i], result[j]] =
        [result[j], result[i]];
    }
    return result;
}

/*Création de la partie*/
function generateGame(nombrePhotos, seed){
    const random = seededRandom(Number(seed));
    const melange = shuffle(photosmk8, random);
    function chercher(partie, restantes, derniersCircuits){
        // Partie terminée
        if(partie.length === nombrePhotos){
            return partie;
        }
        // On mélange les choix possibles pour garder l'effet seed
        let choixPossibles = shuffle(restantes, random);
        for(let photo of choixPossibles){
            // Vérification de la règle des 3 derniers circuits
            if(derniersCircuits.includes(photo.circuit)){
                continue;
            }          
            let nouveauxDerniersCircuits = [
                ...derniersCircuits,
                photo.circuit
            ];           
            if(nouveauxDerniersCircuits.length > 3){
                nouveauxDerniersCircuits.shift();
            }
            let nouvellesRestantes = restantes.filter(p => 
                p.id !== photo.id
            );
            let resultat = chercher(
                [...partie, photo],
                nouvellesRestantes,
                nouveauxDerniersCircuits
            );
            // Une solution trouvée
            if(resultat){
                return resultat;
            }
        }
        // Aucun chemin possible → retour arrière
        return null;
    } 
    let resultat = chercher(
        [],
        melange,
        []
    );
    if(!resultat){
        console.error("Aucune partie possible avec ces paramètres.");
        return [];
    }
    return resultat;
}