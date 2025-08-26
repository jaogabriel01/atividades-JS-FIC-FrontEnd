// Atividade 2 – Sistema de login simples

// Array com usuários cadastrados
let usuarios = ["Levi", "joao", "maria"];

// Função que recebe um nome digitado
function login(nome) {
    // Verifica se o nome está no array
    if (usuarios.includes(nome)) {
        console.log(`Bem-vindo, ${nome}!`);
    } else {
        console.log("Usuário não encontrado");
    }
}

// Exemplos de uso
login("Levi");   // Bem-vindo, Levi!
login("Pedro");  // Usuário não encontrado
