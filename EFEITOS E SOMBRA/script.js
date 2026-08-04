let curtidas = 0;

const botaoCurtir = document.getElementById("curtir");
const textoCurtidas = document.getElementById("likes");

botaoCurtir.addEventListener("click", () => {

    curtidas++;

    textoCurtidas.textContent =
        curtidas + " curtidas";

});

const enviar = document.getElementById("enviar");

enviar.addEventListener("click", () => {

    const campo = document.getElementById("comentario");

    const texto = campo.value.trim();

    if(texto === "") return;

    const comentario = document.createElement("div");

    comentario.className = "comentario";

    comentario.textContent = texto;

    document
        .getElementById("listaComentarios")
        .appendChild(comentario);

    campo.value = "";

});

const tema = document.getElementById("tema");

tema.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        tema.textContent = "☀️ Tema Claro";

    }else{

        tema.textContent = "🌙 Tema Escuro";

    }

});