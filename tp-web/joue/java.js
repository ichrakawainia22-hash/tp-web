/* Pierre - Feuille - Ciseaux
   - le joueur choisit pierre, feuille ou ciseaux
   - l'ordinateur choisit au hasard
   - on affiche le résultat (gagné, perdu, égalité)
   - les scores se mettent à jour
   - le bouton Rejouer remet tout à zéro */

// 1. Les choix possibles et leur emoji
var choixPossibles = ["pierre", "feuille", "ciseaux"];
var emojis = {
    pierre: "✊",
    feuille: "✋",
    ciseaux: "✌️"
};

// 2. Les éléments de la page
var boutonsChoix = document.querySelectorAll(".bouton-choix");
var affichageScoreJoueur = document.getElementById("score-joueur");
var affichageScoreOrdi = document.getElementById("score-ordi");
var detail = document.getElementById("detail");
var message = document.getElementById("message");
var boutonReinit = document.getElementById("reinitialiser");

// 3. Les scores
var scoreJoueur = 0;
var scoreOrdi = 0;

// 4. Savoir qui gagne : "joueur", "ordi" ou "egalite"
function trouverGagnant(joueur, ordi) {
    if (joueur === ordi) {
        return "egalite";
    }

    // les 3 cas où le joueur gagne
    if (joueur === "pierre" && ordi === "ciseaux") {
        return "joueur";
    }
    if (joueur === "feuille" && ordi === "pierre") {
        return "joueur";
    }
    if (joueur === "ciseaux" && ordi === "feuille") {
        return "joueur";
    }

    // dans tous les autres cas, l'ordinateur gagne
    return "ordi";
}

// 5. Jouer une manche
function jouer(choixJoueur) {
    // l'ordinateur choisit au hasard un nombre : 0, 1 ou 2
    var nombreHasard = Math.floor(Math.random() * 3);
    var choixOrdi = choixPossibles[nombreHasard];

    var gagnant = trouverGagnant(choixJoueur, choixOrdi);

    detail.textContent = "Toi : " + emojis[choixJoueur] + "   Ordinateur : " + emojis[choixOrdi];

    // on enlève l'ancienne couleur du message
    message.classList.remove("gagne", "perdu", "egalite");

    if (gagnant === "joueur") {
        scoreJoueur = scoreJoueur + 1;
        message.textContent = "Gagné !";
        message.classList.add("gagne");
    } else if (gagnant === "ordi") {
        scoreOrdi = scoreOrdi + 1;
        message.textContent = "Perdu...";
        message.classList.add("perdu");
    } else {
        message.textContent = "Égalité";
        message.classList.add("egalite");
    }

    // on met à jour l'affichage des scores
    affichageScoreJoueur.textContent = scoreJoueur;
    affichageScoreOrdi.textContent = scoreOrdi;
}

// 6. Un clic sur chaque bouton de choix
for (var i = 0; i < boutonsChoix.length; i++) {
    boutonsChoix[i].addEventListener("click", function () {
        jouer(this.dataset.choix);      // "pierre", "feuille" ou "ciseaux"
    });
}

// 7. Bouton Rejouer : on remet tout à zéro
boutonReinit.addEventListener("click", function () {
    scoreJoueur = 0;
    scoreOrdi = 0;
    affichageScoreJoueur.textContent = 0;
    affichageScoreOrdi.textContent = 0;
    detail.textContent = "Clique sur un choix pour commencer.";
    message.textContent = "";
    message.classList.remove("gagne", "perdu", "egalite");
});