/* ======================== COMENTÁRIOS DO POST ======================== */

// carregar comentários ao abrir
window.addEventListener("load", function () {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.forEach(c => adicionarComentario(c.nome, c.texto));
});

// envio do comentário do post
document.getElementById("form-comments").addEventListener("submit", function (event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let texto = document.getElementById("commentText").value.trim();

    if (texto.length < 2) {
        alert("O comentário precisa ter pelo menos 2 caracteres.");
        return;
    }

    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.push({ nome, texto });
    localStorage.setItem("comments", JSON.stringify(comments));

    adicionarComentario(nome, texto);

    document.getElementById("form-comments").reset();
    mostrarPopupComentario();
});

// exibir comentário no post
function adicionarComentario(nome, texto) {
    let div = document.createElement("div");
    div.classList.add("comments");
    div.innerHTML = `<strong>${nome}</strong><br>${texto}`;
    document.getElementById("commentsList").appendChild(div);
}

// popup do comentário
function mostrarPopupComentario() {
    let popup = document.getElementById("popupcomments");
    popup.style.display = "block";
    setTimeout(() => popup.style.display = "none", 3000);
}

// overlays do post
document.getElementById("openComments").addEventListener("click", () => {
    document.getElementById("commentsOverlay").style.display = "flex";
});
document.getElementById("closeComments").addEventListener("click", () => {
    document.getElementById("commentsOverlay").style.display = "none";
});






    