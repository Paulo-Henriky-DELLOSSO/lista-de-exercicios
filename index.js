import { criarItemDaLista } from "./scripts/criarItemDaLista.js";
import verificarListaVazia from "./scripts/verificadorDaListaVazia.js";
const addItem = document.getElementById("input-btn");
const listaDeCompras = document.getElementById("lista-de-compras");

addItem.addEventListener('click', function(evento) {
    evento.preventDefault();
    const novoItem = criarItemDaLista();
    listaDeCompras.appendChild(novoItem);
    verificarListaVazia(listaDeCompras);
});

verificarListaVazia(listaDeCompras);