/* --- INICIALIZACIÓN --- */
// 🚀 OPTIMIZACIÓN: Variables ancladas a 'window' para evitar errores asíncronos
window.misSusurros = JSON.parse(localStorage.getItem('misSusurros')) || [];
window.solEl = document.getElementById('corazon-central');
const universeContainer = document.getElementById('universo');

window.planetRefs = [];
const yearsList = [2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026];



/* --- GENERACIÓN DE PLANETAS --- */
yearsList.forEach((year, index) => {
    const radiusX = 150 + (index * 38);
    const radiusY = 75 + (index * 18);

    const orbit = document.createElement("div");
    orbit.className = "orbita-elipse";
    orbit.style.width = `${radiusX * 2}px`;
    orbit.style.height = `${radiusY * 2}px`;
    orbit.style.left = "50%";
    orbit.style.top = "50%";
    orbit.style.transform = "translate(-50%,-50%)";
    universeContainer.appendChild(orbit);

    const planetEl = document.createElement("div");
    planetEl.className = "planeta";
    planetEl.style.setProperty("--p-color", `hsl(${index * 32}, 90%, 60%)`);
    planetEl.innerHTML = `<span>${year}</span>`;
    planetEl.style.position = "absolute";
    planetEl.style.left = "50%";
    planetEl.style.top = "50%";
    planetEl.style.marginLeft = "-11px";
    planetEl.style.marginTop = "-11px";
    universeContainer.appendChild(planetEl);

    const ref = {
        el: planetEl,
        year: year,
        index: index,
        rx: radiusX,
        ry: radiusY,
        angle: Math.random() * 6,
        velocity: 0.003 - (index * 0.00008),
        isActive: true,
        isCompleted: false,
        isLocked: index !== 0,
        posX: 0,
        posY: 0
    };

    window.planetRefs.push(ref);
    if (ref.isLocked) { planetEl.style.filter = "grayscale(100%) opacity(0.4)"; }

    planetEl.onclick = () => {
        if (ref.isLocked) {
            Swal.fire({
                title: 'Planeta Bloqueado 🔒',
                text: 'Debes completar las trivias de los años anteriores para viajar a este recuerdo.',
                icon: 'warning',
                background: 'rgba(10, 10, 20, 0.95)',
                color: '',
                confirmButtonColor: 'cadetblue',
                customClass: { popup: 'modal-espacial-borde' }
            });
            return; 
        }

        if (!ref.isCompleted) {
            travelToPlanet(ref);
        } else {
            showLockedMessage(ref.year);
        }
    };
}); 

function animationLoop(){
    planetRefs.forEach(p=>{
        if(!p.isActive) return;
        p.angle += p.velocity;
        p.posX = Math.cos(p.angle)*p.rx;
        p.posY = Math.sin(p.angle)*p.ry;
        p.el.style.transform= `translate3d(${p.posX}px,${p.posY}px,0)`;
    });
    requestAnimationFrame(animationLoop);
}

animationLoop();

function travelToPlanet(ref) {
    ref.isActive = false;
    const cometaVisual = document.getElementById('cometa');
    
    // 🚀 SOLUCIÓN: Usamos JS nativo para desvanecerlo y así 
    // le ganamos a la animación de vuelo que lo está bloqueando.
    if (cometaVisual && cometaVisual.style.display !== "none") {
        cometaVisual.style.pointerEvents = "none";
        
        // Obtenemos su opacidad exacta en este instante y la bajamos a 0
        const opacidadActual = window.getComputedStyle(cometaVisual).opacity;
        const animacionFade = cometaVisual.animate(
            [
                { opacity: opacidadActual }, 
                { opacity: 0 }
            ], 
            { duration: 800, fill: "forwards" }
        );

        animacionFade.onfinish = () => {
            cometaVisual.style.display = "none";
            animacionFade.cancel(); // Limpiamos el efecto para que el próximo cometa nazca bien
        };
    }

    universeContainer.style.transformOrigin = `calc(50% + ${ref.posX}px) calc(50% + ${ref.posY}px)`;
    universeContainer.style.transform = "scale(6)";
    universeContainer.style.opacity = "0.4";
    
    setTimeout(() => { 
        if (ref.year === 2016) {
            if (typeof showTrivia === "function") {
                showTrivia(ref);
            } else {
                console.error("No se encontró la función showTrivia");
                resetUniverse();
                ref.isActive = true; 
            }
        } else {
            cargarMinijuego(ref);
        }
    }, 1000);
}

function cargarMinijuego(ref) {
    const rutaScript = `juegos/${ref.year}.js`; 

    // Si la etiqueta ya existe en el HTML
    if (document.querySelector(`script[src="${rutaScript}"]`)) {
        if (typeof window[`iniciarJuego${ref.year}`] === "function") {
            window[`iniciarJuego${ref.year}`](ref);
        } else {
            // Si la etiqueta existe pero la función falló o se borró, mostramos la alerta
            mostrarAlertaConstruccion(ref);
        }
        return;
    }

    const script = document.createElement("script");
    script.src = rutaScript;
    
    script.onload = () => {
        if (typeof window[`iniciarJuego${ref.year}`] === "function") {
            window[`iniciarJuego${ref.year}`](ref);
        } else {
            console.error(`La función iniciarJuego${ref.year} no existe en el archivo.`);
            mostrarAlertaConstruccion(ref);
            script.remove(); // 🚀 Limpiamos la etiqueta si el archivo no tenía la función correcta
        }
    };
    
    script.onerror = () => {
        mostrarAlertaConstruccion(ref);
        script.remove(); // 🚀 CLAVE: Borramos la etiqueta fallida para que el 2do clic no se trabe
    };
    
    document.body.appendChild(script);
}

// Extraemos la alerta para que tu código quede más limpio y profesional
function mostrarAlertaConstruccion(ref) {
    Swal.fire({
        title: 'Recuerdo en construcción 🛠️',
        text: `Aún estoy programando el recuerdo del año ${ref.year}.`,
        icon: 'info',
        background: 'rgba(10, 10, 20, 0.95)',
        color: '#ffffff',
        confirmButtonColor: 'cadetblue',
        customClass: { popup: 'modal-espacial-borde' }
    });
    resetUniverse();
    ref.isActive = true; // Le devolvemos el movimiento al planeta
}

function resetUniverse() {
    universeContainer.style.transform = "scale(1)";
    universeContainer.style.opacity = "1";
}

function showLockedMessage(year){
    const yearMessages = {
        "2016": "Donde todo comenzó... nuestra primera micro. 🚌",
        "2017": "El año de nuestro primer viaje inolvidable. 🌊",
        "2018": "Cuando aprendimos que juntos todo es mejor. ✨",
        "2019": "El año que cambió nuestras vidas para siempre con la llegada de nuestro hijo. 👶❤️",
        "2020": "Un año de pruebas y distancia, pero el amor nos volvió a encontrar al final. 🌪️💞",
        "2021": "El mundo se detuvo por la pandemia, pero nosotros fuimos nuestro mejor refugio. 😷🏡",
        "2022": "Pasamos por momentos muy difíciles, pero demostramos que seguimos firmes y de la mano. ⛈️🤝",
        "2023": "Más juntos que nunca, Amor, eligiéndonos cada día con más fuerza. ✨💑",
        "2024": "Soportando nuestras locuras por otro año más (y las que nos faltan). 🤪❤️",
        "2025": "Un año pesado y cuesta arriba, pero nuestra constancia nos mantuvo a flote. 💪❤️‍🩹",
        "2026": "¡Una década! 10 hermosos años juntos desde aquella primera vez en la me flechaste. 🥂🔟✨"
    };

    const yearGifs = {
        "2016": "imagenes/2016.gif",
        "2017": "imagenes/2017.gif",
        "2018": "imagenes/2018.gif",
        "2019": "imagenes/2019.gif",
        "2020": "imagenes/2020.gif",
        "2021": "imagenes/2021.gif",
        "2022": "imagenes/2022.gif",
        "2023": "imagenes/2023.gif",
        "2024": "imagenes/2024.gif",
        "2025": "imagenes/2025.gif",
        "2026": "imagenes/2026.gif"
    };

    const mensaje = yearMessages[year] || "Este recuerdo ya vive en nuestro corazón. ❤️";
    const gifElegido = yearGifs[year] || "https://media.giphy.com/media/l0EwZ92cG9x9JKPLu/giphy.gif"; 

    Swal.fire({
        title: `Año ${year}`,
        text: mensaje,
        imageUrl: gifElegido,
        imageWidth: 200, 
        imageHeight: 200, 
        imageAlt: `Recuerdo del año ${year}`,
        iconColor: '#5f9ea0',
        background: 'rgba(10, 10, 20, 0.95)',
        color: '#ffffff',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: 'cadetblue',
        backdrop: 'rgba(0, 0, 0, 0.4)',
        customClass: { popup: 'modal-espacial-borde' }
    });
}

function generarCieloEstrellado() {
    const galaxia = document.querySelector('.galaxybody');
    if (!galaxia) return;
    
    const esMovil = window.innerWidth <= 768;
    // Redujimos un poco la cantidad. Con la aceleración, brillan mejor y no necesitas tantas.
    const numeroEstrellas = esMovil ? 40 : 100; 
    
    // El DocumentFragment es como una caja invisible. Metemos todo aquí primero.
    const fragmento = document.createDocumentFragment(); 

    for (let i = 0; i < numeroEstrellas; i++) {
        const estrella = document.createElement('div');
        estrella.style.position = 'absolute';
        
        const tamano = Math.random() * 1.5 + 0.5;
        estrella.style.width = `${tamano}px`;
        estrella.style.height = `${tamano}px`;
        estrella.style.background = '#ffffff';
        estrella.style.borderRadius = '50%';
        estrella.style.left = `${Math.random() * 100}%`;
        estrella.style.top = `${Math.random() * 100}%`;
        estrella.style.opacity = Math.random() * 0.7 + 0.3;
        estrella.style.pointerEvents = 'none';
        estrella.style.zIndex = '0';
        
        // 🚀 OPTIMIZACIÓN CLAVE: Aceleración por GPU
        estrella.style.willChange = 'opacity, transform'; 
        estrella.style.animation = `parpadeo-estelar ${Math.random() * 3 + 2}s infinite alternate ease-in-out`;
        
        fragmento.appendChild(estrella);
    }
    
    // Inyectamos todas las estrellas juntas de un solo golpe. ¡Cero lag!
    galaxia.appendChild(fragmento);
}
generarCieloEstrellado();

