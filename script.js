// Buscar usuários
async function buscarUsuariosConsole() {
    try {
        const resposta = await fetch("https://jsonplaceholder.typicode.com/users");
        const usuarios = await resposta.json();
        console.log("--- Lista de Usuários ---");
        usuarios.forEach(user => {
            console.log(`Nome: ${user.name} | Email: ${user.email}`);
        });
    } catch (erro) {
        console.error("Erro ao buscar usuários:", erro);
    }
}
buscarUsuariosConsole();


//----------------------------------------------------------------------------------------


// Renderizar usuários
async function renderizarUsuarios() {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await resposta.json();
    const container = document.getElementById("usuarios-container");

    usuarios.forEach(user => {
        container.innerHTML += `<p><strong>${user.name}</strong> - ${user.email}</p>`;
    });
}
renderizarUsuarios();


//----------------------------------------------------------------------------------------


// Buscar Post
async function buscarTresPosts() {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await resposta.json();
    const container = document.getElementById("posts-lado-a-lado");

    // Pega os 3 primeiros
    posts.slice(0, 3).forEach(post => {
        container.innerHTML += `
            <div class="post-item">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `;
    });
}
buscarTresPosts();


//----------------------------------------------------------------------------------------


// Criar card de posts
function criarNovoCard() {
    const titulo = document.getElementById("input-titulo").value;
    const texto = document.getElementById("input-texto").value;
    const container = document.getElementById("container-cards-novos");

    if (titulo && texto) {
        const cardHtml = `
            <div class="card-manual">
                <h4>${titulo}</h4>
                <p>${texto}</p>
            </div>
        `;
        container.innerHTML += cardHtml;

        // Limpa os campos
        document.getElementById("input-titulo").value = "";
        document.getElementById("input-texto").value = "";
    } else {
        alert("Por favor, preencha o título e o texto.");
    }
}


//----------------------------------------------------------------------------------------


// Botão carregar
document.getElementById("btn-carregar").addEventListener("click", async () => {
    const container = document.getElementById("conteudo-extra");
    container.innerHTML = "Carregando...";

    try {
        const resposta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const dado = await resposta.json();

        container.innerHTML = `
            <div style="margin-top:20px; padding:10px; border:1px solid #000;">
                <p><strong>Post carregado:</strong> ${dado.title}</p>
            </div>
        `;
    } catch (erro) {
        container.innerHTML = "Erro ao buscar dados da API.";
    }
});