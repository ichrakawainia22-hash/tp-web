/* To-Do List
   - ajouter une tâche (avec validation : pas de tâche vide)
   - cocher une tâche (texte barré)
   - supprimer une tâche
   - afficher le nombre de tâches restantes
   - sauvegarder dans le localStorage */

// 1. On récupère les éléments de la page
var formulaire = document.getElementById("formulaire");
var champ = document.getElementById("champ-tache");
var erreur = document.getElementById("erreur");
var liste = document.getElementById("liste");
var compteur = document.getElementById("compteur");

// 2. Le tableau qui contient les tâches
//    Chaque tâche : { texte: "Réviser", terminee: false }
var taches = [];

// 3. Charger les tâches sauvegardées (si elles existent)
var sauvegarde = localStorage.getItem("taches");
if (sauvegarde !== null) {
    taches = JSON.parse(sauvegarde);
}

// 4. Fonction qui affiche toutes les tâches
function afficher() {
    liste.innerHTML = "";        // on vide la liste
    var restantes = 0;

    for (var i = 0; i < taches.length; i++) {
        var li = document.createElement("li");

        // la case à cocher
        var caseCocher = document.createElement("input");
        caseCocher.type = "checkbox";
        caseCocher.checked = taches[i].terminee;
        caseCocher.dataset.numero = i;

        // le texte de la tâche
        var texte = document.createElement("span");
        texte.textContent = taches[i].texte;

        // le bouton supprimer
        var supprimer = document.createElement("button");
        supprimer.textContent = "Supprimer";
        supprimer.dataset.numero = i;

        // si la tâche est terminée, on ajoute la classe (texte barré)
        if (taches[i].terminee) {
            li.classList.add("terminee");
        } else {
            restantes = restantes + 1;
        }

        li.appendChild(caseCocher);
        li.appendChild(texte);
        li.appendChild(supprimer);
        liste.appendChild(li);
    }

    compteur.textContent = restantes + " tâche(s) restante(s)";
}

// 5. Fonction qui sauvegarde les tâches
function sauvegarder() {
    localStorage.setItem("taches", JSON.stringify(taches));
}

// 6. Ajouter une tâche (bouton Ajouter ou touche Entrée)
formulaire.addEventListener("submit", function (e) {
    e.preventDefault();                    // la page ne se recharge pas

    var texte = champ.value.trim();        // enlève les espaces inutiles

    // VALIDATION : on refuse une tâche vide
    if (texte === "") {
        erreur.textContent = "Écris une tâche avant d'ajouter.";
        champ.classList.add("invalide");
        return;
    }

    erreur.textContent = "";
    champ.classList.remove("invalide");

    taches.push({ texte: texte, terminee: false });
    champ.value = "";

    sauvegarder();
    afficher();
});

// 7. Cocher ou supprimer une tâche (clic dans la liste)
liste.addEventListener("click", function (e) {
    var numero = e.target.dataset.numero;

    if (e.target.type === "checkbox") {
        taches[numero].terminee = e.target.checked;
    } else if (e.target.tagName === "BUTTON") {
        taches.splice(numero, 1);          // supprime 1 tâche
    } else {
        return;
    }

    sauvegarder();
    afficher();
});

// 8. Affichage au démarrage
afficher();