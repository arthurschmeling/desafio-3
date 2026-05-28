
fetch("filmes.json")
.then(resposta => resposta.json())
.then(filmes => {

    const container = document.getElementById("container");

    filmes.forEach(filme => {
        container.innerHTML += `
            <div class="card">
                <h2>${filme.nome}</h2>
                <p>Nota: ${filme.nota}</p>
                <p>Gênero: ${filme.genero}</p>
            </div>
        `;
    });
});
