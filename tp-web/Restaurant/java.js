
document.getElementById("reservationForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let nom = document.getElementById("nom").value.trim();
    let date = document.getElementById("dat").value;
    let heure = document.getElementById("temp").value;
    let nombre = Number(document.getElementById("num").value);

    // Vérification du nom
    if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(nom) || nom === "") {
        alert("Nom invalide ! Entrez des lettres uniquement.");
        return;
    }

    // Vérification du nombre
    if (nombre <= 1 || nombre >= 10 || document.getElementById("num").value === "") {
        alert("Le nombre doit être entre 2 et 9.");
        return;
    }

    // Vérification de la date
    let aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    let dateReservation = new Date(date + "T00:00:00");

    if (date === "" || dateReservation <= aujourdHui) {
        alert("Choisissez une date après aujourd'hui !");
        return;
    }

    // Vérification de l'heure
    if (heure === "" || heure < "09:00" || heure > "23:00") {
        alert("L'heure doit être entre 09:00 et 23:00 !");
        return;
    }

    alert("Réservation réussie ! Merci " + nom);

});
