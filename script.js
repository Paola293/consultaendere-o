// script.js
async function buscarEndereco() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    
    if (cep.length !== 8) {
        alert("Por favor, digite um CEP válido com 8 dígitos.");
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado!");
            return;
        }

        document.getElementById('rua').innerText = data.logradouro;
        document.getElementById('bairro').innerText = data.bairro;
        document.getElementById('cidade').innerText = data.localidade;
        document.getElementById('uf').innerText = data.uf;
        document.getElementById('cep-info').innerText = data.cep;

    } catch (error) {
        console.error("Erro ao buscar o CEP:", error);
        alert("Erro ao conectar com o servidor.");
    }
}