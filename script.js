// ================================
// ANIMATION SCROLL — CARDS REVEAL
// TON CODE ORIGINAL
// ================================

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
});

// Pour CHAQUE élément .reveal : on demande à observer de le surveiller
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


// ================================
// TYPING EFFECT — MACHINE À ÉCRIRE
// TON CODE ORIGINAL
// ================================

const text = "Fondateur BMTech · Développeur Python & Web · Étudiant en Informatique";
let i = 0;

function type() {
  if (i < text.length) {
    // text.charAt(i) : récupère chaque lettre une par une
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    // innerHTML += ajoute progressivement les caractères
    setTimeout(type, 70);
    // Relance la fonction après 70ms → effet machine à écrire
  }
}
type();


// ================================
// ANIMATION BARRES DE COMPETENCES
// NOUVEAU CODE
// ================================

// On crée un observateur spécial pour les barres de compétences
// Principe : dès que la section #skills devient visible à l'écran,
// on lance l'animation de remplissage des barres

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {

    // Si la section skills est visible à l'écran
    if (entry.isIntersecting) {

      // On sélectionne toutes les barres de remplissage
      document.querySelectorAll(".skill-fill").forEach(bar => {

        // On lit la largeur cible définie dans le HTML (ex: "75%")
        const targetWidth = bar.style.width;

        // On remet d'abord à 0 pour que l'animation parte de zéro
        bar.style.width = "0%";

        // Après un court délai, on lance le remplissage vers la cible
        setTimeout(() => {
          bar.style.width = targetWidth;
        }, 200);
      });

      // On arrête d'observer après la première animation
      // (pour ne pas relancer à chaque scroll)
      skillObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3
  // threshold: 0.3 signifie : déclencher quand 30% de la section
  // est visible à l'écran
});

// On cible la section #skills pour l'observer
const skillsSection = document.querySelector("#skills");
if (skillsSection) {
  skillObserver.observe(skillsSection);
}


// ================================
// MENU BURGER MOBILE
// NOUVEAU CODE
// ================================

// Sur mobile, la sidebar est cachée (voir CSS)
// On crée un bouton ☰ qui apparaît uniquement sur mobile
// pour ouvrir/fermer le menu

// Création dynamique du bouton burger
const burger = document.createElement("button");
burger.innerHTML = "☰";
burger.id = "burger-btn";
burger.style.cssText = `
  display: none;
  position: fixed;
  top: 15px;
  left: 15px;
  z-index: 1000;
  background: red;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 20px;
  cursor: pointer;
`;
document.body.appendChild(burger);

// On affiche le bouton uniquement sur mobile (écran <= 768px)
function checkMobile() {
  if (window.innerWidth <= 768) {
    burger.style.display = "block";
  } else {
    burger.style.display = "none";
    // Sur desktop, on s'assure que la sidebar est toujours visible
    document.querySelector(".sidebar").style.left = "0";
  }
}

// Vérification au chargement et à chaque redimensionnement
checkMobile();
window.addEventListener("resize", checkMobile);

// Clic sur le burger : ouvre/ferme la sidebar
burger.addEventListener("click", () => {
  const sidebar = document.querySelector(".sidebar");

  // Si la sidebar est cachée (hors écran), on la montre
  if (sidebar.style.left === "0px" || sidebar.style.left === "0") {
    sidebar.style.left = "-240px"; // Cache la sidebar
    burger.innerHTML = "☰";
  } else {
    sidebar.style.left = "0px";   // Montre la sidebar
    burger.innerHTML = "✕";       // Change l'icône en croix
  }
});

// Fermer la sidebar automatiquement quand on clique sur un lien (mobile)
document.querySelectorAll(".sidebar a").forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      document.querySelector(".sidebar").style.left = "-240px";
      burger.innerHTML = "☰";
    }
  });
});
