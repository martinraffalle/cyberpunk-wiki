const liste = document.getElementById("liste");
const recherche = document.getElementById("recherche");
const filtre = document.getElementById("filtre");

let possedes = JSON.parse(localStorage.getItem("possedes") || "[]");

const categorie = [...new Set(ITEMS.map(i => i.categorie))];
categorie.forEach(element => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    filtre.appendChild(opt)
});

function afficher() {
    const texte = recherche.value.toLowerCase ();
    const cat = filtre.value;
    liste.innerHTML = "";
}

ITEMS.filter(i =>
    i.nom.toLowerCase().includes(texte) && (cat === "" || i.categorie === cat)
  ).forEach(i => {
    const carte = document.createElement("div");
    carte.className = "carte" + (possedes.includes(i.id) ? " possede" : "");
    carte.innerHTML = `
      <label>
        <input type="checkbox" ${possedes.includes(i.id) ? "checked" : ""}>
        <strong>${i.nom}</strong>
      </label>
      <span class="tag">${i.categorie}</span>
      <p>${i.desc}</p>
    `;
    carte.querySelector("input").addEventListener("change", () => {
      if (possedes.includes(i.id)) {
        possedes = possedes.filter(id => id !== i.id);
      } else {
        possedes.push(i.id);
      }
      localStorage.setItem("possedes", JSON.stringify(possedes));
      afficher();
    });
    liste.appendChild(carte);
  });
}

recherche.addEventListener("input", afficher);
filtre.addEventListener("change", afficher);
afficher();