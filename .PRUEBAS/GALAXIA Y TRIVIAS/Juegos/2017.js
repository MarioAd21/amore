<<<<<<< HEAD
const palabrasData = [
    { palabra: "TEAMO", letraClaveIndex: 0, pista: "Lo que te digo cada vez que te veo." },
    { palabra: "DIEZ", letraClaveIndex: 2, pista: "La cantidad de años de luz y amor que llevamos orbitando juntos." },
    { palabra: "BARBARA", letraClaveIndex: 1, pista: "El nombre de la mujer más hermosa de toda esta galaxia." },
    { palabra: "MAXIMILIANO", letraClaveIndex: 0, pista: "Un nombre que llena nuestra vida de alegría inmensa." },
    { palabra: "CORAZON", letraClaveIndex: 1, pista: "El motor que impulsa este viaje de 10 años." },
    { palabra: "MAGIA", letraClaveIndex: 0, pista: "Lo que siento cada vez que te veo." },
    { palabra: "HIJO", letraClaveIndex: 1, pista: "Nuestro pedacito de cielo y el mayor tesoro que tenemos." },
    { palabra: "CASA", letraClaveIndex: 0, pista: "Nuestro gran sueño y refugio que algún día tendremos para vivir juntos." },
    { palabra: "INFINITO", letraClaveIndex: 0, pista: "El tamaño exacto y la medida de lo que siento por ti." },
    { palabra: "RECUERDOS", letraClaveIndex: 1, pista: "Lo que estamos coleccionando año tras año en estos planetas." },
    { palabra: "PLAYA", letraClaveIndex: 1, pista: "El destino que tenemos cada vez que vamos a caburgua." },
    { palabra: "NOVIEMBRE", letraClaveIndex: 1, pista: "El mes exacto en el que todo nuestro universo comenzó a brillar." },
    { palabra: "BELLA", letraClaveIndex: 1, pista: "Siempre te encuentro .... cada vez que te veo." },
    { palabra: "MICRO", letraClaveIndex: 3, pista: "El lugar exacto donde los nervios se transformaron en nuestro primer 'sí'." },
    { palabra: "AMORE", letraClaveIndex: 4, pista: "El título de esta página y la palabra que define nuestra historia." },
    { palabra: "BESOS", letraClaveIndex: 2, pista: "La mejor manera de decirte todo lo que siento sin usar palabras." },
    { palabra: "FUTURO", letraClaveIndex: 2, pista: "Todo lo que me emociona vivir, siempre y cuando sea a tu lado." },
    { palabra: "UNIVERSO", letraClaveIndex: 0, pista: "Lo que estoy dispuesto a recorrer solo para verte sonreír." }
];

let filaActual = 0;
let filasResueltas = new Set();
let planetaActualRef = null;

// Esta es la función que galaxia.js va a llamar
window.iniciarJuego2017 = function(ref) {
    planetaActualRef = ref;
    
    // Inyectar el contenedor si no existe
    let contenedor = document.getElementById("contenedor-2017");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "contenedor-2017";
        document.body.appendChild(contenedor);
=======
// --- Juegos/2017.js ---

window.iniciarJuego2017 = function(refPlaneta) {
    const palabrasData = [
        { palabra: "TEAMO", letraClaveIndex: 0, pista: "Lo que te digo cada día (y a veces te lo envío en un cometa)." },
        { palabra: "DIEZ", letraClaveIndex: 2, pista: "La cantidad de años de luz y amor que llevamos orbitando juntos." },
        { palabra: "BARBARA", letraClaveIndex: 1, pista: "El nombre de la mujer más hermosa de toda esta galaxia." },
        { palabra: "MAXIMILIANO", letraClaveIndex: 0, pista: "Un nombre que llena nuestra vida de alegría inmensa." },
        { palabra: "CORAZON", letraClaveIndex: 1, pista: "El motor que impulsa este viaje estelar." },
        { palabra: "MAGIA", letraClaveIndex: 0, pista: "Lo que sentí aquella primera vez al conocerte." },
        { palabra: "HIJO", letraClaveIndex: 1, pista: "Nuestro pedacito de cielo y el mayor tesoro que tenemos." },
        { palabra: "CASA", letraClaveIndex: 0, pista: "Nuestro gran sueño, el refugio que algún día construiremos." },
        { palabra: "INFINITO", letraClaveIndex: 0, pista: "El tamaño exacto y la medida de lo que siento por ti." },
        { palabra: "RECUERDOS", letraClaveIndex: 1, pista: "Lo que estamos coleccionando año tras año en estos planetas." },
        { palabra: "PLAYA", letraClaveIndex: 1, pista: "El destino inolvidable de nuestro primer viaje." },
        { palabra: "NOVIEMBRE", letraClaveIndex: 1, pista: "El mes exacto en el que todo nuestro universo comenzó a brillar." },
        { palabra: "BELLA", letraClaveIndex: 1, pista: "La forma en la que te veo cada vez que me pierdo en tus ojos." },
        { palabra: "MICRO", letraClaveIndex: 3, pista: "El lugar exacto donde los nervios se transformaron en nuestro primer 'sí'." },
        { palabra: "AMORE", letraClaveIndex: 4, pista: "El título de esta historia." },
        { palabra: "BESOS", letraClaveIndex: 2, pista: "La mejor manera de decirte todo lo que siento sin usar palabras." },
        { palabra: "FUTURO", letraClaveIndex: 2, pista: "Todo lo que me emociona vivir, siempre y cuando sea a tu lado." },
        { palabra: "UNIVERSO", letraClaveIndex: 0, pista: "Lo que estoy dispuesto a recorrer solo para verte sonreír." }
    ];

    let filaActual = 0;
    let filasResueltas = new Set(); 

    // Construir la estructura flotante si no existe
    let capaJuego = document.getElementById("capa-juego-2017");
    if (!capaJuego) {
        capaJuego = document.createElement("div");
        capaJuego.id = "capa-juego-2017";
        document.body.appendChild(capaJuego);
>>>>>>> 0c761a1a6b62d764cf3837fb123c7c5e046914ec
    }

    let htmlTablero = "";
    filasResueltas.clear();

    palabrasData.forEach((item, index) => {
<<<<<<< HEAD
        htmlTablero += `<div class="fila-palabra" id="fila-${index}" onclick="seleccionarFila(${index})">`;
=======
        htmlTablero += `<div class="fila-palabra" id="fila-2017-${index}" onclick="seleccionarFila2017(${index})">`;
>>>>>>> 0c761a1a6b62d764cf3837fb123c7c5e046914ec
        for(let i = 0; i < item.palabra.length; i++){
            const esClave = (i === item.letraClaveIndex) ? 'es-clave' : '';
            let offset = i - item.letraClaveIndex;
            htmlTablero += `<input style="--offset: ${offset};" type="text" maxlength="1" class="casilla-input ${esClave}" value="" data-letra="${item.palabra[i]}" data-fila="${index}" data-col="${i}">`;
        }
        htmlTablero += `</div>`;
<<<<<<< HEAD
    });

    contenedor.innerHTML = `
        <div class="caja-pista-activa">
            <div class="numero-pista" id="ui-numero">Memoria 1</div>
            <div class="texto-pista" id="ui-pista">Selecciona una fila para ver la pista</div>
        </div>
        <div class="zona-tablero">${htmlTablero}</div>
        <div class="pie-juego">
            <button onclick="cerrarJuego2017(false)" class="boton-cerrar">Salir</button>
        </div>
    `;

    contenedor.style.display = "flex";
    configurarInputs();
    seleccionarFila(0); 
}

function seleccionarFila(index) {
    filaActual = index;
    document.getElementById("ui-numero").innerText = `Memoria ${index + 1} de ${palabrasData.length}`;
    document.getElementById("ui-pista").innerText = palabrasData[index].pista;

    document.querySelectorAll('.fila-palabra').forEach(f => f.classList.remove('fila-activa'));
    document.querySelectorAll('.casilla-input').forEach(i => i.classList.remove('casilla-activa'));

    const fila = document.getElementById(`fila-${index}`);
    if(!fila) return;
    fila.classList.add('fila-activa');
    
    const inputs = fila.querySelectorAll('.casilla-input');
    inputs.forEach(input => {
        if (!input.classList.contains('casilla-correcta')) {
            input.classList.add('casilla-activa');
        }
    });

    let inputParaEnfocar = null;
    for (let i = 0; i < inputs.length; i++) {
        if (!inputs[i].classList.contains('casilla-correcta') && inputs[i].value === "") {
            inputParaEnfocar = inputs[i];
            break;
        }
    }

    if (!inputParaEnfocar) {
        for (let i = inputs.length - 1; i >= 0; i--) {
            if (!inputs[i].classList.contains('casilla-correcta')) {
                inputParaEnfocar = inputs[i];
                break;
            }
        }
    }

    if (inputParaEnfocar) {
        inputParaEnfocar.focus();
        const val = inputParaEnfocar.value;
        inputParaEnfocar.value = '';
        inputParaEnfocar.value = val;
    }
}

function validarFilaActiva(filaIndexStr) {
    let filaIndex = parseInt(filaIndexStr); 
    let filaContenedor = document.getElementById(`fila-${filaIndex}`);
    let inputs = filaContenedor.querySelectorAll('.casilla-input');
    let todasLlenas = true;
    let todasCorrectas = true;
    
    inputs.forEach(input => {
        if(input.value === "") todasLlenas = false;
    });
    if(!todasLlenas) return; 

    inputs.forEach(input => {
        let valorIngresado = input.value.toUpperCase();
        let valorCorrecto = input.dataset.letra;
        if (valorIngresado === valorCorrecto) {
            input.classList.remove('casilla-error', 'casilla-activa');
            input.classList.add('casilla-correcta');
        } else {
            input.classList.add('casilla-error');
            todasCorrectas = false;
        }
    });
    
    if (todasCorrectas) {
        inputs.forEach(input => {
            input.classList.remove('casilla-activa', 'casilla-pista-cruzada');
            input.blur(); 
        });
        
        if (!filasResueltas.has(filaIndex)) {
            filasResueltas.add(filaIndex);
            if (filasResueltas.size > 0 && filasResueltas.size % 3 === 0) {
                lanzarAyudaVoladora(filaIndex);
            }
        }

        if (filasResueltas.size < palabrasData.length) {
            let siguienteFila = -1;
            for (let i = filaIndex + 1; i < palabrasData.length; i++) {
                if (!filasResueltas.has(i)) { siguienteFila = i; break; }
            }
            if (siguienteFila === -1) {
                for (let i = 0; i < filaIndex; i++) {
                    if (!filasResueltas.has(i)) { siguienteFila = i; break; }
                }
            }
            if (siguienteFila !== -1) {
                setTimeout(() => { seleccionarFila(siguienteFila); }, 350); 
            }
        }
        verificarVictoria(); 
    } else {
        for(let i = inputs.length - 1; i >= 0; i--) {
            if(!inputs[i].classList.contains('casilla-correcta')) {
                inputs[i].focus();
                break;
            }
        }
    }
}

function lanzarAyudaVoladora(filaOrigenIndex) {
    filaOrigenIndex = parseInt(filaOrigenIndex);
    const filaContenedor = document.getElementById(`fila-${filaOrigenIndex}`);
    const inputsOrigen = Array.from(filaContenedor.querySelectorAll('.casilla-input'));
    let inputsPendientes = Array.from(document.querySelectorAll('.casilla-input:not(.casilla-correcta)'));
    if (inputsPendientes.length === 0) return;

    inputsPendientes.sort(() => 0.5 - Math.random());
    let envios = []; 
    let origenesUsados = new Set();

    for (let target of inputsPendientes) {
        if (envios.length >= 2) break;
        let letraNecesitada = target.dataset.letra;
        let inputOrigenMatch = inputsOrigen.find((inp, idx) => inp.dataset.letra === letraNecesitada && !origenesUsados.has(idx));

        if (inputOrigenMatch) {
            envios.push({ origen: inputOrigenMatch, destino: target, letra: letraNecesitada });
            origenesUsados.add(inputsOrigen.indexOf(inputOrigenMatch));
        }
    }

    if (envios.length < 2) {
        for (let target of inputsPendientes) {
            if (envios.length >= 2) break;
            if (!envios.find(e => e.destino === target)) {
                let randomOrigin = inputsOrigen.find((inp, idx) => !origenesUsados.has(idx)) || inputsOrigen[0];
                envios.push({ origen: randomOrigin, destino: target, letra: target.dataset.letra });
                origenesUsados.add(inputsOrigen.indexOf(randomOrigin));
            }
        }
    }

    const zonaTablero = document.querySelector('.zona-tablero');
    const tableroRect = zonaTablero.getBoundingClientRect();

    envios.forEach((envio, index) => {
        setTimeout(() => {
            const origenRect = envio.origen.getBoundingClientRect();
            const targetRect = envio.destino.getBoundingClientRect();
            const origenX = origenRect.left - tableroRect.left + zonaTablero.scrollLeft;
            const origenY = origenRect.top - tableroRect.top + zonaTablero.scrollTop;
            const targetX = targetRect.left - tableroRect.left + zonaTablero.scrollLeft;
            const targetY = targetRect.top - tableroRect.top + zonaTablero.scrollTop;

            const flyer = document.createElement('div');
            flyer.className = 'letra-voladora';
            flyer.innerText = envio.letra; 
            flyer.style.width = `${targetRect.width}px`;
            flyer.style.height = `${targetRect.height}px`;
            flyer.style.left = `${origenX}px`;
            flyer.style.top = `${origenY}px`;
            
            zonaTablero.appendChild(flyer); 
            flyer.offsetHeight; 

            flyer.style.left = `${targetX}px`;
            flyer.style.top = `${targetY}px`;

            setTimeout(() => {
                envio.destino.value = envio.letra;
                envio.destino.classList.remove('casilla-error', 'casilla-activa');
                envio.destino.classList.add('casilla-pista-cruzada', 'casilla-correcta');
                flyer.remove();
                const targetFilaIdx = parseInt(envio.destino.dataset.fila);
                chequearFilaCompletadaSilenciosa(targetFilaIdx);
            }, 2000); 
        }, index * 500); 
    });
}

function chequearFilaCompletadaSilenciosa(filaIndexStr) {
    let filaIndex = parseInt(filaIndexStr); 
    let filaContenedor = document.getElementById(`fila-${filaIndex}`);
    let inputs = filaContenedor.querySelectorAll('.casilla-input');
    let todasCorrectas = true;
    
    inputs.forEach(input => {
        let valorIngresado = input.value.toUpperCase();
        let valorCorrecto = input.dataset.letra;
        if (valorIngresado !== valorCorrecto) { todasCorrectas = false; }
    });
    
    if (todasCorrectas) {
        inputs.forEach(input => {
            input.classList.remove('casilla-error', 'casilla-activa', 'casilla-pista-cruzada');
            input.classList.add('casilla-correcta');
            input.blur();
        });
        if (!filasResueltas.has(filaIndex)) { filasResueltas.add(filaIndex); }
        verificarVictoria();
    }
}

function configurarInputs() {
    const inputs = document.querySelectorAll('.casilla-input');
    inputs.forEach((input) => {
        input.addEventListener('input', function() {
            let valorIngresado = this.value.toUpperCase();
            this.classList.remove('casilla-error');

            if (valorIngresado !== "") {
                this.value = valorIngresado; 
                let hermanos = document.getElementById(`fila-${this.dataset.fila}`).querySelectorAll('.casilla-input');
                let currentIndex = Array.from(hermanos).indexOf(this);
                let nextInput = null;
                for(let i = currentIndex + 1; i < hermanos.length; i++) {
                    if(!hermanos[i].classList.contains('casilla-correcta')) {
                        nextInput = hermanos[i];
                        break;
                    }
                }
                if (nextInput) { nextInput.focus(); } 
                else { validarFilaActiva(this.dataset.fila); }
            }
        });

        input.addEventListener('keydown', function(e) {
            if (e.key === "Enter") {
                validarFilaActiva(this.dataset.fila);
            } else if (e.key === "Backspace") {
                this.classList.remove('casilla-error');
                if (this.value === "") {
                    let hermanos = document.getElementById(`fila-${this.dataset.fila}`).querySelectorAll('.casilla-input');
                    let indexLocal = Array.from(hermanos).indexOf(this);
                    if (indexLocal > 0) {
                        for(let j = indexLocal - 1; j >= 0; j--){
                            if(!hermanos[j].classList.contains('casilla-correcta')){
                                hermanos[j].focus();
                                break;
                            }
                        }
                    }
                }
            }
        });
=======
>>>>>>> 0c761a1a6b62d764cf3837fb123c7c5e046914ec
    });
}

<<<<<<< HEAD
function verificarVictoria() {
    if (filasResueltas.size === palabrasData.length) {
        const letrasClave = document.querySelectorAll('.es-clave');
        letrasClave.forEach((casilla, index) => {
            setTimeout(() => { casilla.classList.add('casilla-revelada'); }, index * 120); 
        });

        setTimeout(() => { confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } }); }, letrasClave.length * 120);

        setTimeout(() => {
            Swal.fire({
                title: '¡Mensaje Revelado! ✨',
                text: 'TE AMO MI CIELO ERES TU',
                icon: 'success',
                background: 'rgba(10, 10, 20, 0.95)',
                color: '#ffffff',
                confirmButtonColor: 'cadetblue'
            }).then(() => {
                cerrarJuego2017(true); // Cierra y marca como completado
            });
        }, (letrasClave.length * 120) + 800);
    }
}

// Conexión con galaxia.js
function cerrarJuego2017(esVictoria) {
    const contenedor = document.getElementById("contenedor-2017");
    if (contenedor) contenedor.style.display = "none";
    
    if (planetaActualRef) {
        if (esVictoria) {
            planetaActualRef.isCompleted = true;
            planetaActualRef.el.classList.add('completado');
        }
        planetaActualRef.isActive = true; // El planeta vuelve a orbitar
    }

    if (typeof resetUniverse === "function") {
        resetUniverse();
    }
}
=======
    capaJuego.innerHTML = `
        <div class="caja-memoria-2017">
            <button class="btn-cerrar-arriba" id="btn-cerrar-2017">×</button>
            <div class="caja-pista-activa">
                <div class="numero-pista" id="ui-numero-2017">Constelación 1</div>
                <div class="texto-pista" id="ui-pista-2017">Selecciona una estrella para ver la pista</div>
            </div>
            <div class="zona-tablero" id="zona-tablero-2017">${htmlTablero}</div>
        </div>
    `;

    capaJuego.style.display = "flex";

    // Manejar el botón de cerrar
    document.getElementById("btn-cerrar-2017").onclick = function() {
        capaJuego.style.display = "none";
        resetUniverse();
        refPlaneta.isActive = true;
    };

    function seleccionarFila2017(index) {
        filaActual = index;
        document.getElementById("ui-numero-2017").innerText = `Constelación ${index + 1} de ${palabrasData.length}`;
        document.getElementById("ui-pista-2017").innerText = palabrasData[index].pista;

        capaJuego.querySelectorAll('.fila-palabra').forEach(f => f.classList.remove('fila-activa'));
        capaJuego.querySelectorAll('.casilla-input').forEach(i => i.classList.remove('casilla-activa'));

        const fila = document.getElementById(`fila-2017-${index}`);
        if(!fila) return;
        fila.classList.add('fila-activa');
        
        const inputs = fila.querySelectorAll('.casilla-input');
        inputs.forEach(input => {
            if (!input.classList.contains('casilla-correcta')) {
                input.classList.add('casilla-activa');
            }
        });

        let inputParaEnfocar = Array.from(inputs).find(i => !i.classList.contains('casilla-correcta') && i.value === "");
        if (!inputParaEnfocar) {
            inputParaEnfocar = Array.from(inputs).reverse().find(i => !i.classList.contains('casilla-correcta'));
        }

        if (inputParaEnfocar) {
            inputParaEnfocar.focus();
            const val = inputParaEnfocar.value;
            inputParaEnfocar.value = '';
            inputParaEnfocar.value = val;
        }
    }
    
    // Asignar función global para el onclick del HTML generado
    window.seleccionarFila2017 = seleccionarFila2017;

    function configurarInputs2017() {
        const inputs = capaJuego.querySelectorAll('.casilla-input');
        inputs.forEach((input) => {
            input.addEventListener('input', function() {
                let valorIngresado = this.value.toUpperCase();
                this.classList.remove('casilla-error');

                if (valorIngresado !== "") {
                    this.value = valorIngresado; 
                    let hermanos = document.getElementById(`fila-2017-${this.dataset.fila}`).querySelectorAll('.casilla-input');
                    let currentIndex = Array.from(hermanos).indexOf(this);
                    let nextInput = Array.from(hermanos).slice(currentIndex + 1).find(h => !h.classList.contains('casilla-correcta'));
                    
                    if (nextInput) nextInput.focus();
                    else validarFilaActiva2017(this.dataset.fila);
                }
            });

            input.addEventListener('keydown', function(e) {
                if (e.key === "Enter") {
                    validarFilaActiva2017(this.dataset.fila);
                } else if (e.key === "Backspace") {
                    this.classList.remove('casilla-error');
                    if (this.value === "") {
                        let hermanos = document.getElementById(`fila-2017-${this.dataset.fila}`).querySelectorAll('.casilla-input');
                        let indexLocal = Array.from(hermanos).indexOf(this);
                        if (indexLocal > 0) {
                            let prevInput = Array.from(hermanos).slice(0, indexLocal).reverse().find(h => !h.classList.contains('casilla-correcta'));
                            if (prevInput) prevInput.focus();
                        }
                    }
                }
            });
        });
    }

    function validarFilaActiva2017(filaIndexStr) {
        let filaIndex = parseInt(filaIndexStr); 
        let filaContenedor = document.getElementById(`fila-2017-${filaIndex}`);
        let inputs = filaContenedor.querySelectorAll('.casilla-input');
        let todasLlenas = Array.from(inputs).every(i => i.value !== "");
        if(!todasLlenas) return; 

        let todasCorrectas = true;
        inputs.forEach(input => {
            if (input.value.toUpperCase() === input.dataset.letra) {
                input.classList.remove('casilla-error', 'casilla-activa');
                input.classList.add('casilla-correcta');
            } else {
                input.classList.add('casilla-error');
                todasCorrectas = false;
            }
        });
        
        if (todasCorrectas) {
            inputs.forEach(input => {
                input.classList.remove('casilla-activa', 'casilla-pista-cruzada');
                input.blur(); 
            });
            
            if (!filasResueltas.has(filaIndex)) {
                filasResueltas.add(filaIndex);
                if (filasResueltas.size > 0 && filasResueltas.size % 3 === 0) lanzarAyudaVoladora2017(filaIndex);
            }

            if (filasResueltas.size < palabrasData.length) {
                let siguienteFila = -1;
                for (let i = filaIndex + 1; i < palabrasData.length; i++) {
                    if (!filasResueltas.has(i)) { siguienteFila = i; break; }
                }
                if (siguienteFila === -1) {
                    for (let i = 0; i < filaIndex; i++) {
                        if (!filasResueltas.has(i)) { siguienteFila = i; break; }
                    }
                }
                if (siguienteFila !== -1) setTimeout(() => { seleccionarFila2017(siguienteFila); }, 350); 
            }
            verificarVictoria2017(); 
        } else {
            Array.from(inputs).reverse().find(i => !i.classList.contains('casilla-correcta'))?.focus();
        }
    }

    function lanzarAyudaVoladora2017(filaOrigenIndex) {
        const filaContenedor = document.getElementById(`fila-2017-${filaOrigenIndex}`);
        const inputsOrigen = Array.from(filaContenedor.querySelectorAll('.casilla-input'));
        let inputsPendientes = Array.from(capaJuego.querySelectorAll('.casilla-input:not(.casilla-correcta)'));
        if (inputsPendientes.length === 0) return;

        inputsPendientes.sort(() => 0.5 - Math.random());
        let envios = []; 
        let origenesUsados = new Set();

        for (let target of inputsPendientes) {
            if (envios.length >= 2) break;
            let letra = target.dataset.letra;
            let inputOrigen = inputsOrigen.find((inp, idx) => inp.dataset.letra === letra && !origenesUsados.has(idx));
            if (inputOrigen) {
                envios.push({ origen: inputOrigen, destino: target, letra: letra });
                origenesUsados.add(inputsOrigen.indexOf(inputOrigen));
            }
        }

        if (envios.length < 2) {
            for (let target of inputsPendientes) {
                if (envios.length >= 2) break;
                if (!envios.find(e => e.destino === target)) {
                    let randomOrigin = inputsOrigen.find((inp, idx) => !origenesUsados.has(idx)) || inputsOrigen[0];
                    envios.push({ origen: randomOrigin, destino: target, letra: target.dataset.letra });
                    origenesUsados.add(inputsOrigen.indexOf(randomOrigin));
                }
            }
        }

        const zonaTablero = document.getElementById('zona-tablero-2017');
        const tableroRect = zonaTablero.getBoundingClientRect();

        envios.forEach((envio, index) => {
            setTimeout(() => {
                const origenRect = envio.origen.getBoundingClientRect();
                const targetRect = envio.destino.getBoundingClientRect();
                
                const origenX = origenRect.left - tableroRect.left + zonaTablero.scrollLeft;
                const origenY = origenRect.top - tableroRect.top + zonaTablero.scrollTop;
                const targetX = targetRect.left - tableroRect.left + zonaTablero.scrollLeft;
                const targetY = targetRect.top - tableroRect.top + zonaTablero.scrollTop;

                const flyer = document.createElement('div');
                flyer.className = 'letra-voladora';
                flyer.innerText = envio.letra; 
                flyer.style.width = `${targetRect.width}px`;
                flyer.style.height = `${targetRect.height}px`;
                flyer.style.left = `${origenX}px`;
                flyer.style.top = `${origenY}px`;
                
                zonaTablero.appendChild(flyer); 
                flyer.offsetHeight; 

                flyer.style.left = `${targetX}px`;
                flyer.style.top = `${targetY}px`;

                setTimeout(() => {
                    envio.destino.value = envio.letra;
                    envio.destino.classList.remove('casilla-error', 'casilla-activa');
                    envio.destino.classList.add('casilla-pista-cruzada', 'casilla-correcta');
                    flyer.remove();
                    chequearFilaSilenciosa(parseInt(envio.destino.dataset.fila));
                }, 1800); 

            }, index * 400); 
        });
    }

    function chequearFilaSilenciosa(filaIndex) {
        let filaContenedor = document.getElementById(`fila-2017-${filaIndex}`);
        let inputs = filaContenedor.querySelectorAll('.casilla-input');
        let todasCorrectas = Array.from(inputs).every(i => i.value.toUpperCase() === i.dataset.letra);
        
        if (todasCorrectas) {
            inputs.forEach(input => {
                input.classList.remove('casilla-error', 'casilla-activa', 'casilla-pista-cruzada');
                input.classList.add('casilla-correcta');
                input.blur();
            });
            if (!filasResueltas.has(filaIndex)) filasResueltas.add(filaIndex);
            verificarVictoria2017();
        }
    }

    function verificarVictoria2017() {
        if (filasResueltas.size === palabrasData.length) {
            const letrasClave = capaJuego.querySelectorAll('.es-clave');
            
            letrasClave.forEach((casilla, index) => {
                setTimeout(() => { casilla.classList.add('casilla-revelada'); }, index * 120); 
            });

            setTimeout(() => {
                confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 }, colors: ['#ffffff', '#00f3ff', '#9d4edd', '#ffd700'], zIndex: 100000 });
            }, letrasClave.length * 120);

            setTimeout(() => {
                // Alertas SweetAlert están por encima gracias al z-index de tu CSS original
                Swal.fire({
                    title: '¡Mensaje Revelado! ✨',
                    text: 'TE AMO MI CIELO ERES TU',
                    background: 'rgba(11, 12, 16, 0.95)',
                    color: '#00f3ff',
                    confirmButtonColor: '#9d4edd',
                    backdrop: `rgba(0,0,10,0.8)`
                }).then(() => {
                    // CERRAR EL JUEGO Y ACTUALIZAR LA GALAXIA
                    capaJuego.style.display = "none";
                    resetUniverse(); // Aleja el zoom del universo
                    
                    // Marcar planeta 2017 como completado
                    refPlaneta.isCompleted = true;
                    refPlaneta.el.classList.add('completado'); 

                    // Desbloquear planeta 2018 (índice 2)
                    let nextPlanet = window.planetRefs.find(p => p.year === 2018);
                    if (nextPlanet) {
                        nextPlanet.isLocked = false;
                        nextPlanet.el.style.filter = "none";
                    }

                    refPlaneta.isActive = true; // Reactiva el movimiento
                });
            }, (letrasClave.length * 120) + 800);
        }
    }

    // Iniciar configuración inicial
    configurarInputs2017();
    seleccionarFila2017(0); 
};
>>>>>>> 0c761a1a6b62d764cf3837fb123c7c5e046914ec
