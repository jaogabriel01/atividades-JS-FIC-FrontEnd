// Atividade 3 – Filtrar jogadores do time

// Array com idades dos jogadores
let jogadores = [16, 22, 19, 15, 30, 25];

// Função que filtra apenas os maiores ou iguais a 18 anos
function jogadoresAdultos(lista) {
    // filter cria um novo array com apenas os valores >= 18
    return lista.filter(idade => idade >= 18);
}

// Exibindo o resultado no console
console.log("Jogadores maiores de idade:", jogadoresAdultos(jogadores));
