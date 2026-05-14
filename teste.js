
// isso aqui é só debugging xd 
function entradaProdutos() {
    alert('Botão clicado!')
}

function abrirForm() {
    var formDiv = document.getElementById('modal');
        if (formDiv.style.display === 'none' || formDiv.style.display === '') {
            formDiv.style.display = 'block';
        } else {
            formDiv.style.display = 'none'; 
        }
}

 function closeForm() {
            document.getElementById('modal').style.display = 'none';
        }

// aqui é a função principal incluindo o api request localhost pois usamos mongodb
 function submitForm() {
            var nome = document.getElementById('nomeProduto').value;
            var desc = document.getElementById('descProduto').value;
            var qntd = document.getElementById('quantidadeProduto').value
            var data = document.getElementById('dataProduto').value
            
            alert('Nome do Produto: ' + nome + '\nDescriçao: ' + desc + '\nQuantidade do Produto: ' + qntd + '\nData de Entrada: ' + data);
             fetch('http://localhost:3000/produtos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ nome: nome, quantidade: qntd, data: data, desc: desc })
            })
            .then(response => response.text())
            .then(data => {
                alert('Success: ' + data);
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error submitting product');
            });
            abrirForm();
        }

function verProds() {

        var formDiv = document.getElementById('listaProdutos');
        if (formDiv.style.display === 'none' || formDiv.style.display === '') {
            formDiv.style.display = 'block';
        } else {
            formDiv.style.display = 'none'; 
        }

  fetch('http://localhost:3000/produtos')
    .then(response => response.json())
    .then(data => {
      const lista = document.getElementById('listaProdutos');
      lista.innerHTML = ''; 

      if (data.length === 0) {
        lista.innerText = 'Nenhum produto encontrado.';
        return;
      }

     
      const ul = document.createElement('ul');

      data.forEach(produto => {
        const li = document.createElement('li');
        li.textContent = `ID: ${produto._id} | Nome: ${produto.nome} | Descrição: ${produto.desc || '-'} | Quantidade: ${produto.quantidade} | Data: ${produto.data || '-'}`;
        ul.appendChild(li);
      });

      lista.appendChild(ul);
    })
    .catch(error => {
      console.error('Erro ao buscar produtos:', error);
      alert('Erro ao buscar produtos');
    });
}


function editarQuantidade() {

     var formDiv = document.getElementById('retirarLista');
        if (formDiv.style.display === 'none' || formDiv.style.display === '') {
            formDiv.style.display = 'block';
        } else {
            formDiv.style.display = 'none'; 
        }

    const id = prompt('Digite o ID do produto que deseja atualizar:');
    const novaQuantidade = prompt('Digite a nova quantidade:');

    fetch(`http://localhost:3000/produtos/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ quantidade: novaQuantidade })
    })
    .then(response => response.text())
    .then(data => {
        alert('Resposta do servidor: ' + data);
    })
    .catch(error => {
        console.error('Erro ao atualizar produto:', error);
        alert('Erro ao atualizar produto');
    });
}

function verHistorico() {

      var formDiv = document.getElementById('historicoDiv');
        if (formDiv.style.display === 'none' || formDiv.style.display === '') {
            formDiv.style.display = 'block';
        } else {
            formDiv.style.display = 'none'; 
        }

fetch('http://localhost:3000/historico')
    .then(response => response.json())
    .then(data => {
      const lista = document.getElementById('historicoDiv');
      lista.innerHTML = '';

      if (data.length === 0) {
        lista.innerText = 'Nenhum histórico encontrado.';
        return;
      }

      const ul = document.createElement('ul');

      data.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `ID Produto: ${item.produtoId} | Ação: ${item.acao} | De: ${item.quantidadeAntes} → Para: ${item.quantidadeDepois} | Data: ${new Date(item.data).toLocaleString()}`;
        ul.appendChild(li);
      });

      lista.appendChild(ul);
    })
    .catch(error => {
      console.error('Erro ao buscar histórico:', error);
      alert('Erro ao buscar histórico');
    });

}


            
        
    