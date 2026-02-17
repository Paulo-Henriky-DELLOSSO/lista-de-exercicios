import gerarDiaDaSemana from "./gerarDiaDaSemana.js";
const inputItem = document.getElementById("input-search");  
let contador = 0;

export function criarItemDaLista () {
    if (inputItem.value === '') {
        alert("You must digite some exercise!");
        return;
    }

    const itemList = document.createElement("li");
    itemList.classList.add("item-list");

    const checkboxConteiner = document.createElement("div");
    checkboxConteiner.classList.add("checkbox-conteiner");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "checkbox-n" + contador++;
    checkbox.classList.add("checkbox"); 

    const itemName = document.createElement("p");
    itemName.classList.add("item-nome");
    itemName.innerText = inputItem.value;

    console.log(itemName.innerText + " = " + checkbox.id); //so para atribuir o indice a cada checkbox no console!
    
    checkbox.addEventListener('click', function () {
        if (checkbox.checked) {
            itemName.style.textDecoration = "line-through";
        } else {
            itemName.style.textDecoration = "none"; 
        }
    });
    
    checkboxConteiner.appendChild(checkbox);
    checkboxConteiner.appendChild(itemName);
    itemList.appendChild(checkboxConteiner);

    const dataCompleta = gerarDiaDaSemana();
    const itemData = document.createElement("p");
    itemData.innerText = dataCompleta;
    itemData.classList.add("item-data");

    itemList.appendChild(itemData);

    return itemList;
};