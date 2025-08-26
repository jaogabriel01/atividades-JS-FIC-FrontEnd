// Atividade 5 – Usando includes + filter

// Criando um array de 1 a 10
let numeros = [1,2,3,4,5,6,7,8,9,10];

// Verifica se o número 7 está no array
if (numeros.includes(7)) {
    console.log("O número 7 está na lista");
} else {
    console.log("O número 7 não está na lista");
}

// Filtra apenas os números maiores que 5
let maioresQueCinco = numeros.filter(num => num > 5);

// Mostra o resultado no console
console.log("Números maiores que 5:", maioresQueCinco);
