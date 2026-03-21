// 🔊 Audio global (evita duplicados)
if (!window.miAudio) {
    window.miAudio = null;
}

window.addEventListener("load", () => {

    // 🎨 Quitar clase inicial
    document.body.classList.remove("container");

    // 🚫 Validar acceso
    const permitido = localStorage.getItem("permitido");
    if (permitido !== "true") {
        window.location.href = "index.html";
        return;
    }

    // 🔄 Detectar recarga
    const tipoNav = performance.getEntriesByType("navigation")[0]?.type;
    if (tipoNav === "reload") {
        localStorage.removeItem("permitido");
        window.location.href = "index.html";
        return;
    }

    // 💡 Crear luces (opcional en flores.html)
    for (let i = 0; i < 25; i++) {
        const luz = document.createElement("div");
        luz.classList.add("luz");

        luz.style.left = Math.random() * window.innerWidth + "px";
        luz.style.top = Math.random() * window.innerHeight + "px";

        luz.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(luz);
    }

    // 🛑 Detener audio previo
    if (window.miAudio) {
        window.miAudio.pause();
        window.miAudio.currentTime = 0;
        window.miAudio = null;
    }

    // 🎵 Elegir canción
    const cancionGuardada = localStorage.getItem("cancion");

    if (cancionGuardada === "floricienta") {
        window.miAudio = new Audio("audio/floricienta.mp3");
    } else if (cancionGuardada === "yAhoraQuiero") {
        window.miAudio = new Audio("audio/yAhoraQuiero.mp3");
    }

    // ▶️ Reproducir
    if (window.miAudio) {
        window.miAudio.loop = true;
        window.miAudio.play().catch(() => {
            console.log("Autoplay bloqueado");
        });
    }
});