/* ======================== MENSAGENS GERAIS ======================== */

// carregar mensagens ao abrir
window.addEventListener("load", function () {
    let msgs = JSON.parse(localStorage.getItem("mensagens")) || [];
    msgs.forEach(m => adicionarMensagem(m.Nome, m.texto));
});

// envio de mensagens
document.getElementById("meuForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let Nome = document.getElementById("Nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("mensagem").value.trim();

    if (msg.length < 2) {
        alert("A mensagem precisa ter pelo menos 2 caracteres.");
        return;
    }

    let msgs = JSON.parse(localStorage.getItem("mensagens")) || [];
    msgs.push({ Nome: Nome, texto: msg });
    localStorage.setItem("mensagens", JSON.stringify(msgs));

    adicionarMensagem(Nome, msg);

    document.getElementById("meuForm").reset();
    mostrarPopupMensagem();
});

// exibir mensagem no overlay principal
function adicionarMensagem(Nome, texto) {
    let div = document.createElement("div");
    div.classList.add("msg");
    div.innerHTML = `<strong>${Nome}</strong><br>${texto}`;
    document.getElementById("msgList").appendChild(div);
}

// popup
function mostrarPopupMensagem() {
    let popup = document.getElementById("popup");
    popup.style.display = "block";
    setTimeout(() => popup.style.display = "none", 3000);
}

// overlays de mensagem
document.getElementById("openmsg").addEventListener("click", () => {
    document.getElementById("msgOverlay").style.display = "flex";
});
document.getElementById("closemsg").addEventListener("click", () => {
    document.getElementById("msgOverlay").style.display = "none";
});


