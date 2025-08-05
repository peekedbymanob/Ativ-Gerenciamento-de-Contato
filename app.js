const {
    adicionarContato,
    listarContatos,
    atualizarContato,
    removerContato
} = require('./Módulos/contato');
const {
    exibirMenu,
    obterOpcao,
    obterDadosCont,
    obterIdCont
} = require('./menu');

function main() {
    let executando = true;

    while (executando) {
        exibirMenu();
        const opcao = obterOpcao();
        let resultado;

        switch (opcao) {
            case '1':
                const {
                    nome: nomeAdd,
                    telefone: telAdd
                } = obterDadosCont();
                resultado = adicionarContato(nomeAdd, telAdd);
                console.log(resultado);
                break;
            case '2':
                const contatos = listarContatos();
                if(typeof contatos === 'string') {
                    console.log(contatos);
                } else {
                    console.log('\n--- LISTA DE CONTATOS ---');
                    contatos.forEach(c => {
                        console.log(`ID: ${c.id} | Nome: ${c.nome} | Telefone: ${c.telefone}`);
                    });
                    console.log('----------------------------------');
                }
                break;
            case '3':
                const idAtualizar = obterIdCont();
                const {
                    nome: novoNome,
                    telefone: novoTel
                } = obterDadosCont('Atualizado');
                resultado = atualizarContato(idAtualizar, novoNome, novoTel);
                console.log(resultado);
                break;
            case '4':
                const idRemover = obterIdCont();
                resultado = removerContato(idRemover);
                console.log(resultado);
                break;
            case '5':
                console.log('SAINDO DO GERENCIADOR DE CONTATOS...');
                executando = false;
                break;
                default:
                    console.log('Opção inválida. Retry.');
            break;
        }
    }
}

main();