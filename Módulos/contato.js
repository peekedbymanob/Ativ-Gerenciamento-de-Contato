const contato = [];
let nextID = 1;


function adicionarContato(nome, telefone) {
    
if (!nome || !telefone) {

return 'Nome e telefone são obrigatórios.';
}

const novoContato = {

    id: nextID++,
    nome,
    telefone,
}
contato.push(novoContato);
return `Contato "${nome}" adicionado com sucesso!`
}

function listarContatos() {
if (contato.length === 0) {
    return 'Nenhum contato encontrado.'
}
return contato;
}

function buscarContatosID(id) {
    return contato.find((c) => c.id === parseInt(id));
} 
function atualizarContato(id, novoNome, novoTel) {
    const contatoEncontrado = buscarContatosID(id);
    if (!contatoEncontrado) {
        return 'Não encontrado.';
    }
if (novoNome) {
    contatoEncontrado.nome = novoNome;
}
if (novoTel) {
    contatoEncontrado.telefone = novoTel
}    
return `Contato com ID ${id} atualizado com sucesso.`;
}
function removerContato(id) {
    const indice = contato.findIndex((contato) => contato.id === parseInt(id));

    if (indice === -1) {
        return 'Contato não localizado.';
    }
    contato.splice(indice, 1);
    return `Contato com ID ${id} removido com sucesso.`
}
module.exports = {
    adicionarContato,
    listarContatos,
    atualizarContato,
    removerContato,
    buscarContatosID,
};





































