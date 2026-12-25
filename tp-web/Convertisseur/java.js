/* Convertisseur d'unités
   - 3 catégories : longueur, masse, température
   - résultat affiché automatiquement
   - bouton pour inverser les deux unités
   - validation : valeur vide ou qui n'est pas un nombre */

// 1. Les unités de chaque catégorie.
//    "facteur" = combien vaut l'unité par rapport à l'unité de base
//    (le mètre pour la longueur, le gramme pour la masse).
var categories = {
    longueur: [
        { nom: "Kilomètre (km)", facteur: 1000 },
        { nom: "Mètre (m)", facteur: 1 },
        { nom: "Centimètre (cm)", facteur: 0.01 },
        { nom: "Millimètre (mm)", facteur: 0.001 }
    ],
    masse: [
        { nom: "Kilogramme (kg)", facteur: 1000 },
        { nom: "Gramme (g)", facteur: 1 },
        { nom: "Milligramme (mg)", facteur: 0.001 }
    ],
    temperature: [
        { nom: "Celsius (°C)" },
        { nom: "Fahrenheit (°F)" },
        { nom: "Kelvin (K)" }
    ]
};

// 2. Les éléments de la page
var selectCategorie = document.getElementById("categorie");
var champValeur = document.getElementById("valeur");
var erreur = document.getElementById("erreur");
var selectDepart = document.getElementById("unite-depart");
var selectArrivee = document.getElementById("unite-arrivee");
var boutonInverser = document.getElementById("inverser");
var resultat = document.getElementById("resultat");

// 3. Remplir les deux listes d'unités selon la catégorie choisie
function remplirUnites() {
    var unites = categories[selectCategorie.value];
    selectDepart.innerHTML = "";
    selectArrivee.innerHTML = "";

    for (var i = 0; i < unites.length; i++) {
        selectDepart.innerHTML += "<option value='" + i + "'>" + unites[i].nom + "</option>";
        selectArrivee.innerHTML += "<option value='" + i + "'>" + unites[i].nom + "</option>";
    }
    selectArrivee.value = 1;     // deux unités différentes au départ
}

// 4. Convertir une température (on passe toujours par les degrés Celsius)
function convertirTemperature(valeur, depart, arrivee) {
    var celsius;

    if (depart === 0) {
        celsius = valeur;
    } else if (depart === 1) {
        celsius = (valeur - 32) * 5 / 9;
    } else {
        celsius = valeur - 273.15;
    }

    if (arrivee === 0) {
        return celsius;
    } else if (arrivee === 1) {
        return celsius * 9 / 5 + 32;
    } else {
        return celsius + 273.15;
    }
}

// 5. Valider la valeur, calculer et afficher le résultat
function calculer() {
    var texte = champValeur.value.trim();

    // VALIDATION 1 : valeur vide
    if (texte === "") {
        erreur.textContent = "Entrez une valeur à convertir.";
        champValeur.classList.add("invalide");
        resultat.textContent = "-";
        return;
    }

    // VALIDATION 2 : valeur qui n'est pas un nombre
    var valeur = Number(texte);
    if (isNaN(valeur)) {
        erreur.textContent = "La valeur doit être un nombre.";
        champValeur.classList.add("invalide");
        resultat.textContent = "-";
        return;
    }

    // la valeur est correcte : on efface l'erreur
    erreur.textContent = "";
    champValeur.classList.remove("invalide");

    var depart = Number(selectDepart.value);
    var arrivee = Number(selectArrivee.value);
    var unites = categories[selectCategorie.value];
    var nombre;

    if (selectCategorie.value === "temperature") {
        nombre = convertirTemperature(valeur, depart, arrivee);
    } else {
        nombre = valeur * unites[depart].facteur / unites[arrivee].facteur;
    }

    // on arrondit à 4 chiffres après la virgule
    nombre = Math.round(nombre * 10000) / 10000;

    resultat.textContent = nombre + " " + unites[arrivee].nom;
}

// 6. Les événements : le résultat se met à jour tout seul
selectCategorie.addEventListener("change", function () {
    remplirUnites();
    calculer();
});
champValeur.addEventListener("input", calculer);
selectDepart.addEventListener("change", calculer);
selectArrivee.addEventListener("change", calculer);

// bouton inverser : on échange les deux unités
boutonInverser.addEventListener("click", function () {
    var memoire = selectDepart.value;
    selectDepart.value = selectArrivee.value;
    selectArrivee.value = memoire;
    calculer();
});

// 7. Au démarrage
remplirUnites();