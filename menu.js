const prompt = require('prompt-sync') ({
    sigint: true
});

function exibirMenu() {
    console.log('\n--- GERENCIADOR DE CONTATOS ---');
    console.log('1. Adicionar Contato');
    console.log('2. Listar Contato');
    console.log('3. Atualizar Contato');
    console.log('4. Remover Contato');
    console.log('5. Sair');
}

function obterOpcao() {
    return prompt('Escolha uma opção: ');
}

function obterDadosCont(tipo = 'novo') {
    const nome = prompt(`Digite o nome do contato ${tipo}: `);
    const telefone = prompt(`Digite o telefone do ${tipo} contato: `);
    return {
        nome,
        telefone
    };
}

function obterIdCont() {
    return prompt('Digite o ID do contato: ');
}

module.exports = {
    exibirMenu,
    obterOpcao,
    obterDadosCont,
    obterIdCont,
}