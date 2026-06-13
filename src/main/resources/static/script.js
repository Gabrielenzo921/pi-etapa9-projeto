document.getElementById('formProduto').addEventListener('submit', function(event) {
    event.preventDefault();

    let nome = document.getElementById('nome').value;
    let preco = parseFloat(document.getElementById('preco').value);
    let estoque = parseInt(document.getElementById('estoque').value);
    let divMensagem = document.getElementById('mensagem');

    divMensagem.className = '';

    if (nome.trim() === '' || isNaN(preco) || preco <= 0 || isNaN(estoque) || estoque < 0) {
        divMensagem.textContent = 'Erro: Preencha todos os campos corretamente.';
        divMensagem.className = 'erro';
        divMensagem.style.display = 'block';
        return;
    }

    const produto = { nome: nome, preco: preco, quantidadeEstoque: estoque };

    // Enviando para a API do Java
    fetch('/api/produtos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produto)
    })
    .then(response => {
        if (response.ok) {
            divMensagem.textContent = 'Sucesso! Produto salvo no Banco de Dados.';
            divMensagem.className = 'sucesso';
            divMensagem.style.display = 'block';
            document.getElementById('formProduto').reset();
        } else {
            return response.text().then(text => { throw new Error(text) });
        }
    })
    .catch(error => {
        divMensagem.textContent = 'Erro do Servidor: ' + error.message;
        divMensagem.className = 'erro';
        divMensagem.style.display = 'block';
    });
});