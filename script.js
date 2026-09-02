
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const playBtn = document.getElementById('playBtn');

    // Gestion du menu de navigation responsive (Mobile)
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');

        // Animation du bouton burger
        burger.classList.toggle('toggle');
    });

    // Effet au clic sur le bouton "Jouer Maintenant"
    playBtn.addEventListener('click', () => {
        alert("Lancement de GameGuessr... Préparez-vous à deviner !");
        // Tu pourras remplacer cette alerte par une redirection plus tard :
        // window.location.href = 'jeu.html';
    });
});

