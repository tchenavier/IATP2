const inputNombreUn = document.createElement('input');
const inputNombreDeux = document.createElement('input'); 
const bouton = document.createElement('button');
const somme = 0;
document.body.appendChild(inputNombreUn);
document.body.appendChild(inputNombreDeux);
document.body.appendChild(bouton);
bouton.textContent = "Calculer la somme";

addEventListener("click", function() {
    somme = parseInt(inputNombreUn.value) + parseInt(inputNombreDeux.value);
    console.log("la somme de " + inputNombreUn.value + " et " + inputNombreDeux.value + " est " + somme);
});

