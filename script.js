const form = document.querySelector("#formLivro");
const listaLivros = document.querySelector("#listaLivros");
const total = document.querySelector("#total");
const favoritos = document.querySelector("#favoritos");
const pesquisa = document.querySelector("#pesquisa");
const botaoModo = document.querySelector("#modoEscuro");

let livros = JSON.parse(localStorage.getItem("livros")) || [];

function salvarLocalStorage() {
    localStorage.setItem("livros", JSON.stringify(livros));
}

function atualizarContadores() {
    total.textContent = livros.length;

    let qtdFavoritos = livros.filter(livro => livro.favorito).length;

    favoritos.textContent = qtdFavoritos;
}

function mostrarLivros(lista) {

    listaLivros.innerHTML = "";

    for(let i = 0; i < lista.length; i++) {

        const livro = lista[i];

        listaLivros.innerHTML += `
            <article>

                ${livro.favorito ? '<span class="favorito">⭐</span>' : ""}

                <h3>${livro.titulo}</h3>

                <p><strong>Autor:</strong> ${livro.autor}</p>

                <span class="tag">${livro.categoria}</span>

                <button class="remover" onclick="removerLivro(${i})">
                    Remover
                </button>

            </article>
        `;
    }

    atualizarContadores();
}

form.addEventListener("submit", function(event){

    event.preventDefault();

    const titulo = document.querySelector("#titulo").value;
    const autor = document.querySelector("#autor").value;
    const categoria = document.querySelector("#categoria").value;
    const favorito = document.querySelector("#favorito").checked;

    const livro = {
        titulo,
        autor,
        categoria,
        favorito
    };

    livros.push(livro);

    salvarLocalStorage();

    mostrarLivros(livros);

    form.reset();
});

function removerLivro(indice) {

    livros.splice(indice, 1);

    salvarLocalStorage();

    mostrarLivros(livros);
}

pesquisa.addEventListener("input", function(){

    const texto = pesquisa.value.toLowerCase();

    const filtrados = livros.filter(livro =>
        livro.titulo.toLowerCase().includes(texto)
    );

    mostrarLivros(filtrados);
});

botaoModo.addEventListener("click", function(){

    document.body.classList.toggle("dark");
});

mostrarLivros(livros);