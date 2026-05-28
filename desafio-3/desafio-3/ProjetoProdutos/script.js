
fetch("produtos.json")
.then(res => res.json())
.then(produtos => {

    const container = document.getElementById("container");

    produtos.forEach(produto => {
        container.innerHTML += `
            <div class="card">
                <h2>${produto.nome}</h2>
                <p>Preço: R$ ${produto.preco}</p>
                <p>Categoria: ${produto.categoria}</p>
                <p>Estoque: ${produto.estoque}</p>
            </div>
        `;
    });
});
