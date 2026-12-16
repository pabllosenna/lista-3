const campoBusca = document.getElementById('campo-busca');
const inputNovoItem = document.getElementById('novo-item');
const botaoAdicionar = document.getElementById('botao-adicionar');
const listaItens = document.getElementById('lista-itens');

let itens = ['Lasanha', 'Macarronada', 'Pizza', 'Sorvete', 'Hambúrguer', 'Salgadinhos', 'Churrasco', 'Feijoada', 'Coxinha', 'Panelada'];

function atualizarLista() {
  listaItens.innerHTML = '';
  const termoBusca = campoBusca.value.toLowerCase().trim();
  const itensFiltrados = itens.filter(item =>
    item.toLowerCase().includes(termoBusca)
  );

  itensFiltrados.forEach(item => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center mb-0';

    const texto = document.createElement('span');
    texto.textContent = item;

    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = 'Remover';
    botaoRemover.className = 'botao-remover btn btn-danger btn-sm';

    botaoRemover.addEventListener('click', function () {
      const posicao = itens.indexOf(item);
      if (posicao > -1) {
        itens.splice(posicao, 1);
        atualizarLista();
      }
    });

    li.appendChild(texto);
    li.appendChild(botaoRemover);
    listaItens.appendChild(li);
  });
}

function adicionarItem() {
  const valor = inputNovoItem.value.trim();
  if (valor !== '') {
    itens.push(valor);
    inputNovoItem.value = '';
    inputNovoItem.focus();
    atualizarLista();
  }
}

botaoAdicionar.addEventListener('click', adicionarItem);

inputNovoItem.addEventListener('keypress', function (event) {
  if (event.key === 'Enter') {
    adicionarItem();
  }
});

campoBusca.addEventListener('input', atualizarLista);

atualizarLista();