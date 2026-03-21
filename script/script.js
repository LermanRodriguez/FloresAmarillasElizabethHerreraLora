const btnFlor = document.getElementById("btnFlor");
const btnAhora = document.getElementById("btnAhora");

// Añadir animación de luces en index (opcional)
for (let i = 0; i < 25; i++) {
    const luz = document.createElement("div");
    luz.classList.add("luz");

    luz.style.left = Math.random() * window.innerWidth + "px";
    luz.style.top = Math.random() * window.innerHeight + "px";

    luz.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(luz);
}

// Botones para elegir canción
btnFlor.addEventListener("click", () => {
    localStorage.setItem("permitido", "true");
    localStorage.setItem("cancion", "floricienta");
    window.location.href = "flores.html";
});

btnAhora.addEventListener("click", () => {
    localStorage.setItem("permitido", "true");
    localStorage.setItem("cancion", "yAhoraQuiero");
    window.location.href = "flores.html";
});