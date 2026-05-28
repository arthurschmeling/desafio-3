
const container = document.getElementById("container-cursos");
const filtro = document.getElementById("filtro");

let todosCursos = [];

fetch("cursos.json")
.then(res => res.json())
.then(cursos => {
    todosCursos = cursos;
    renderizarCursos(cursos);
});

function renderizarCursos(cursos){

    container.innerHTML = "";

    cursos.forEach(curso => {

        const modulosHTML = curso.modulos.map(modulo =>
            `<li>${modulo}</li>`
        ).join('');

        container.innerHTML += `
            <div class="card ${curso.vagasEsgotadas ? 'esgotado' : ''}">
                <h2>${curso.titulo}</h2>
                <p><strong>Categoria:</strong> ${curso.categoria}</p>
                <p><strong>Instrutor:</strong> ${curso.instrutor.nome}</p>
                <p><strong>Experiência:</strong> ${curso.instrutor.experiencia}</p>

                ${curso.vagasEsgotadas ? '<span class="tag">Inscrições Encerradas</span>' : ''}

                <h3>Módulos:</h3>

                <ul>
                    ${modulosHTML}
                </ul>
            </div>
        `;
    });
}

filtro.addEventListener("change", () => {

    const categoria = filtro.value;

    if(categoria === "Todos"){
        renderizarCursos(todosCursos);
    }else{

        const cursosFiltrados = todosCursos.filter(curso =>
            curso.categoria === categoria
        );

        renderizarCursos(cursosFiltrados);
    }
});
