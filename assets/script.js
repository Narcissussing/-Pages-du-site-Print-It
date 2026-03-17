const slides = [
  {
    image: "slide1.jpg",
    tagLine: "Impressions tous formats <span>en boutique et en ligne</span>",
  },
  {
    image: "slide2.jpg",
    tagLine:
      "Tirages haute définition grand format <span>pour vos bureaux et events</span>",
  },
  {
    image: "slide3.jpg",
    tagLine: "Grand choix de couleurs <span>de CMJN aux pantones</span>",
  },
  {
    image: "slide4.png",
    tagLine: "Autocollants <span>avec découpe laser sur mesure</span>",
  },
];

let selectedImageIndex = 0;

const dots = document.querySelector(".dots");
// Créer les éléments .dot pour chaque slide et les ajouter au conteneur .dots
for (let i = 0; i < slides.length; i++) {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === selectedImageIndex) {
    dot.classList.add("dot_selected");
  }
  dots.append(dot);
}

const bannerImg = document.querySelector(".banner-img");
const tagLine = document.querySelector("#banner p");

// Ajouter un écouteur d'événement pour le clic sur la flèche gauche
document.querySelector(".arrow_left").addEventListener("click", () => {
  selectedImageIndex--;
  if (selectedImageIndex < 0) {
    selectedImageIndex = slides.length - 1;
  }
  changeSlide();
});

// Ajouter un écouteur d'événement pour le clic sur la flèche droite
document.querySelector(".arrow_right").addEventListener("click", () => {
  selectedImageIndex++;
  if (selectedImageIndex > slides.length - 1) {
    selectedImageIndex = 0;
  }
  changeSlide();
});

function changeSlide() {
  // Créer un nouveau slide
  const newSlide = slides[selectedImageIndex];
  // Définir le nouveau slide dans le DOM
  bannerImg.setAttribute("src", `./assets/images/slideshow/${newSlide.image}`);
  // Définir la nouvelle ligne de tag
  tagLine.innerHTML = newSlide.tagLine;

  // Supprimer la classe 'dot_selected' de l'élément .dot actuellement sélectionné
  document.querySelector(".dot_selected").classList.remove("dot_selected");

  // Ajouter la classe 'dot_selected' à l'élément .dot correspondant au nouveau slide affiché
  document
    .querySelectorAll(".dot")
    [selectedImageIndex].classList.add("dot_selected");
}
