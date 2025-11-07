// Exemple de script JS personnalisé (si besoin)
document.addEventListener('DOMContentLoaded', function() {
    // Ici, vous pouvez ajouter des scripts pour des animations,
    // des interactions, ou la validation de formulaire plus complexe.
    console.log("Portfolio chargé !");
});

// 1. Définir une variable pour stocker la position de défilement précédente
let dernierePositionConnue = 0;

// 2. Récupérer l'élément de menu (Assurez-vous que l'ID correspond à votre menu dans le HTML)
const menu = document.getElementById('navbarMenu'); 

// Vérifiez si l'élément existe avant de continuer
if (menu) {
    // 3. Définir une fonction pour cacher/afficher le menu
    function gererAffichageMenu() {
        // Position actuelle du défilement
        const positionActuelle = window.scrollY;
        
        // La hauteur de la barre de navigation
        const hauteurMenu = menu.offsetHeight;
        
        // Définir un seuil de défilement pour éviter les micro-sauts au début
        const seuil = 50; 
        
        // --- LOGIQUE DE DÉFILEMENT ---
        
        // Si la position actuelle est très proche du haut de page, on l'affiche toujours
        if (positionActuelle < seuil) {
            menu.style.transform = 'translateY(0)';
            menu.style.opacity = '1';
        } 
        // Si l'utilisateur défile vers le HAUT (positionActuelle < dernierePositionConnue)
        else if (positionActuelle < dernierePositionConnue) {
            // Afficher le menu (le fait glisser vers le bas)
            menu.style.transform = 'translateY(0)';
            menu.style.opacity = '1';
        } 
        // Si l'utilisateur défile vers le BAS (positionActuelle > dernierePositionConnue)
        else {
            // Cacher le menu (le fait glisser vers le haut)
            // On le cache en le décalant par sa propre hauteur pour qu'il ne soit plus visible
            menu.style.transform = `translateY(-${hauteurMenu}px)`; 
            menu.style.opacity = '0';
        }

        // Mettre à jour la dernière position connue
        dernierePositionConnue = positionActuelle;
    }

    // 4. Écouter l'événement 'scroll'
    // Utiliser requestAnimationFrame pour optimiser les performances lors du défilement
    let enCours = false;

    window.addEventListener('scroll', () => {
        if (!enCours) {
            window.requestAnimationFrame(() => {
                gererAffichageMenu();
                enCours = false;
            });
            enCours = true;
        }
    });

    // 5. Appeler la fonction une première fois au chargement pour s'assurer que le menu est bien positionné
    gererAffichageMenu(); 
} else {
    console.error("Élément de menu avec l'ID 'navbarMenu' non trouvé.");
}
/*
 * SCRIPT POUR LA SECTION DE LIVRES : DÉFILEMENT MANUEL PAR L'UTILISATEUR
 * Tout le code d'animation automatique (setInterval, vitesseDefilement)
 * a été retiré pour permettre le défilement au doigt/souris.
 */
document.addEventListener('DOMContentLoaded', function() {
    const scrollingSection = document.getElementById('scrollingSection');
    const scrollingWrapper = document.getElementById('scrollingWrapper');
    
    // Vérifie si les éléments existent, mais n'ajoute aucune fonction de défilement.
    if (!scrollingSection || !scrollingWrapper) {
        console.warn("Éléments 'scrollingSection' ou 'scrollingWrapper' non trouvés pour les livres.");
        return;
    }

    // Ce bloc est volontairement vide. Le défilement est géré par le CSS.
});

document.addEventListener('DOMContentLoaded', function() {
    const commentForm = document.getElementById('commentForm');
    const commentsContainer = document.getElementById('commentsContainer');
    const compteurCommentaires = document.getElementById('compteurCommentaires');

    // Tableau pour stocker les commentaires (pour la session actuelle)
    let commentaires = []; 

    // Simulation de commentaires existants (pour l'affichage initial)
    const commentairesInitiaux = [
        { name: "Lecteur 1", text: "Excellent article, très instructif ! Merci à l'auteur.", date: new Date(Date.now() - 86400000).toLocaleString('fr-FR') },
        { name: "Visiteur", text: "Je suis d'accord avec ce point, mais j'aurais aimé plus de détails sur le Sous-titre II.", date: new Date().toLocaleString('fr-FR') }
    ];

    commentaires = commentairesInitiaux;
    mettreAJourAffichage();

    // 1. Gérer la soumission du formulaire
    commentForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Empêcher le rechargement de la page

        const nameInput = document.getElementById('commentName');
        const textInput = document.getElementById('commentText');

        const nouveauCommentaire = {
            name: nameInput.value,
            text: textInput.value,
            date: new Date().toLocaleString('fr-FR')
        };

        commentaires.push(nouveauCommentaire);
        
        // Réinitialiser les champs
        nameInput.value = '';
        textInput.value = '';

        mettreAJourAffichage();
    });

    // 2. Fonction pour créer le HTML d'un commentaire
    function creerCommentaireHTML(comment) {
        // Utilisation des classes Bootstrap pour le style
        return `
            <div class="card p-3 mb-3 border-light shadow-sm">
                <div class="d-flex align-items-center mb-2">
                    <img src="img/default-avatar.png" alt="Avatar" class="rounded-circle me-3" style="width: 40px; height: 40px; background: #007bff; object-fit: cover;">
                    <div>
                        <h6 class="mb-0 fw-bold">${comment.name}</h6>
                        <small class="text-muted">${comment.date}</small>
                    </div>
                </div>
                <p class="card-text">${comment.text}</p>
            </div>
        `;
    }

    // 3. Fonction pour mettre à jour la liste et le compteur
    function mettreAJourAffichage() {
        // Vider le conteneur actuel
        commentsContainer.innerHTML = ''; 

        // Insérer chaque commentaire du tableau
        commentaires.forEach(comment => {
            commentsContainer.innerHTML += creerCommentaireHTML(comment);
        });

        // Mettre à jour le compteur
        compteurCommentaires.textContent = commentaires.length;
    }
});