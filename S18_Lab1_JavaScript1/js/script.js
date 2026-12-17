function genererContenu() {
  // 1. Obtenir le conteneur "demo" et vider son contenu actuel
  let demo = document.getElementById("demo");
  demo.innerHTML = "";

  // 2. Lire les valeurs entrées dans le 1er formulaire
  let qty = document.getElementById("qty").value;
  let titre = document.getElementById("titre").value;
  let contenu = document.getElementById("contenu").value;

  // 3. Générer N sections (h2, aside, p)
  for (let i = 0; i < qty; i++) {
    // Création du titre h2
    let h2 = document.createElement("h2");
    h2.textContent = titre + " " + i;
    h2.setAttribute("monId", "Id" + i);
    demo.appendChild(h2);

    // Création de l'élément aside (placé entre h2 et p)
    let aside = document.createElement("aside");
    aside.textContent = "Plus de détails à propos de: " + i;
    demo.appendChild(aside);

    // Création du paragraphe p
    let p = document.createElement("p");
    p.textContent = contenu + " " + i;
    demo.appendChild(p);

    // Événement mousedown sur le h2
    h2.addEventListener("mousedown", function (event) {
      console.log(event);
      console.log(event.target);
      console.log(event.target.getAttribute("monId"));

      if (event.target.style.backgroundColor === "gray") {
        event.target.style.backgroundColor = "white";
      } else {
        event.target.style.backgroundColor = "gray";
      }
    });

    // Événement mouseenter sur le h2 : affiche le aside
    h2.addEventListener("mouseenter", function () {
      aside.classList.add("show");
    });

    // Événement mouseleave sur le h2 : cache le aside
    h2.addEventListener("mouseleave", function () {
      aside.classList.remove("show");
    });
  }
}

function changerStyle() {
  // Obtenir uniquement les éléments p à l'intérieur du div "demo"
  let demo = document.getElementById("demo");
  let paragraphes = demo.getElementsByTagName("p");
  let couleur = document.getElementById("couleur").value;

  for (let i = 0; i < paragraphes.length; i++) {
    paragraphes[i].style.color = couleur;
  }
}

function changerClassBoutons() {
  // Obtenir tous les boutons de la page et remplacer leur className
  let boutons = document.getElementsByTagName("button");
  let nouvelleClasse = document.getElementById("btnClass").value;

  for (let i = 0; i < boutons.length; i++) {
    boutons[i].className = nouvelleClasse;
  }
}
