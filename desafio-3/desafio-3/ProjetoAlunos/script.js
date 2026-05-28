
const botao = document.getElementById("carregar");
const container = document.getElementById("container");

botao.addEventListener("click", () => {
    fetch("alunos.json")
    .then(resposta => resposta.json())
    .then(alunos => {

        container.innerHTML = "";

        alunos.forEach(aluno => {
            container.innerHTML += `
                <div class="card">
                    <h2>${aluno.nome}</h2>
                    <p><strong>Idade:</strong> ${aluno.idade}</p>
                    <p><strong>Curso:</strong> ${aluno.curso}</p>
                    <p><strong>Cidade:</strong> ${aluno.cidade}</p>
                    <p><strong>Email:</strong> ${aluno.email}</p>
                </div>
            `;
        });
    });
});
