// Atividade 1 – Lista de compras

// Criando um array com alguns itens do mercado
let listaCompras = ["arroz", "feijão", "leite", "pão", "macarrão"];

// Função que recebe um item como parâmetro
function verificarItem(item) {
    // Verifica se o item existe na lista usando .includes()
    if (listaCompras.includes(item)) {
        console.log("Item encontrado");
    } else {
        console.log("Item não está na lista");
    }
}

// Exemplos de uso
verificarItem("leite");   // Item encontrado
verificarItem("café");    // Item não está na lista
