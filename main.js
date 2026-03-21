onload = () =>{
        document.body.classList.remove("container");
};

const svg = document.getElementById("escena");


/* Luces */
for (let i = 0; i < 25; i++) {
    const luz = document.createElement("div");
    luz.classList.add("luz");

    luz.style.left = Math.random() * window.innerWidth + "px";
    luz.style.top = Math.random() * window.innerHeight + "px";

    luz.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(luz);
}

const permitido2 = localStorage.getItem("permitido");

if (permitido2 !== "true") {
    window.location.href = "index.html";
}

window.addEventListener("load", () => {

    const tipoNav = performance.getEntriesByType("navigation")[0].type;

    if (tipoNav === "reload") {
        localStorage.removeItem("permitido");
        window.location.href = "index.html";
        return;
    }

    const cancionGuardada = localStorage.getItem("cancion");

    let audio;

    if (cancionGuardada === "floricienta") {
        audio = new Audio("audio/floricienta.mp3");
    } else if (cancionGuardada === "yAhoraQuiero") {
        audio = new Audio("audio/yAhoraQuiero.mp3");
    }

    if (audio) {
        audio.loop = true;
        audio.play();
    }
});

const permitido = localStorage.getItem("permitido");

if (permitido !== "true") {
    window.location.href = "index.html";
}


window.addEventListener("load", () => {

    const tipoNav = performance.getEntriesByType("navigation")[0].type;

    if (tipoNav === "reload") {
        // limpiar permiso
        localStorage.removeItem("permitido");

        // devolver al inicio
        window.location.href = "index.html";
        return;
    }

    // 🔊 reproducir canción
    const cancionGuardada = localStorage.getItem("cancion");

    let audio;

    if (cancionGuardada === "floricienta") {
        audio = new Audio("audio/floricienta.mp3");
    } else if (cancionGuardada === "yAhoraQuiero") {
        audio = new Audio("audio/yAhoraQuiero.mp3");
    }

    if (audio) {
        audio.loop = true;
        audio.play();
    }
});
