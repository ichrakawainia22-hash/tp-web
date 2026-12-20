/* ---------- 4. Formulaire de contact ---------- */
var formulaire = document.getElementById("formulaire");

// Affiche ou efface une erreur sous un champ
function afficherErreur(idChamp, idErreur, texte) {
    document.getElementById(idErreur).textContent = texte;
    if (texte === "") {
        document.getElementById(idChamp).classList.remove("invalide");
    } else {
        document.getElementById(idChamp).classList.add("invalide");
    }
}

formulaire.addEventListener("submit", function (e) {
    e.preventDefault();

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var tout_est_bon = true;

    // Nom : au moins 3 caractères
    if (nom.length < 3) {
        afficherErreur("nom", "erreur-nom", "Le nom doit contenir au moins 3 caractères.");
        tout_est_bon = false;
    } else {
        afficherErreur("nom", "erreur-nom", "");
    }

    // Email : doit contenir @ et un point après
    if (email.indexOf("@") === -1 || email.indexOf(".", email.indexOf("@")) === -1) {
        afficherErreur("email", "erreur-email", "Entrez une adresse e-mail valide.");
        tout_est_bon = false;
    } else {
        afficherErreur("email", "erreur-email", "");
    }

    // Message : au moins 10 caractères
    if (message.length < 10) {
        afficherErreur("message", "erreur-message", "Le message doit contenir au moins 10 caractères.");
        tout_est_bon = false;
    } else {
        afficherErreur("message", "erreur-message", "");
    }

    // Si tout est bon : message de succès et on vide le formulaire
    if (tout_est_bon) {
        document.getElementById("succes").textContent = "Merci " + nom + ", votre message a bien été envoyé !";
        formulaire.reset();
    } else {
        document.getElementById("succes").textContent = "";
    }
});