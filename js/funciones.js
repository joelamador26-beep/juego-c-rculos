const circulos = document.querySelectorAll(".circulo") // Selecciona todos las clases círculo del DOM
const contenedorTimer = document.querySelector(".timer") // Selecciona el contenedor del timer visual
const modalOverlay = document.querySelector(".modal-overlay") // Selecciona la overlay modal que bloquea el juego
const startButton = document.getElementById("start-game") // Botón que inicia o reinicia el juego
const modalMessage = document.getElementById("modal-message") // Mensaje dentro de la modal para actualizar el texto
const START_TIME = 10 // Tiempo de inicio por defecto
let puntuacion = 0; // Puntuación acumulada (número de círculos eliminado)
let timer = null; // Referencia al timer para poder limpiarlo
let currentTime = START_TIME; // Tiempo que tiene la partida actual
let nextTime = START_TIME; // Tiempo que se utilizará en la siguiente partida
const DEFAULT_MESSAGE = "Haz clic en cada círculo para eliminarlo. Empieza cuando estés listo." // Texto por defecto de la modal
const DEFAULT_BUTTON = "Jugar" // Texto por defecto del botón
const hideModal = () => modalOverlay?.classList.add("hidden") // Función para ocultar la modal

// Función para mostrar la modal con mensaje personalizado
const showModal = ({ message = DEFAULT_MESSAGE, buttonText = DEFAULT_BUTTON } = {}) => {
    modalOverlay?.classList.remove("hidden")  // Quita la clase que oculta la overlay
    // Actualiza el texto del mensaje si existe el elemento
    if(modalMessage){
        modalMessage.textContent = message
    }
    // Actualiza el texto del botón si existe
    if(startButton){
        startButton.textContent = buttonText
    }
}

// Resetea y arranca el juego con x segundos
function jugar(tiempo){
    puntuacion = 0;// Reinicia la puntuación
    circulos.forEach( c => c.classList.remove("eliminado"));  // Limpia la clase eliminado en todos los círculos
    contenedorTimer.innerHTML = ""; // Limpia el contador visual de barras
    // Si hay un timer corriendo, lo limpia
    if(timer){
        clearInterval(timer);
    }
  
    currentTime = tiempo; // Actualiza el tiempo actual usado en esta partida
    // Crea los divisores del timer
    for(let i = 1; i <= tiempo; i++){
        let div = document.createElement("div");
        div.style.width = `calc(${100/tiempo}% - 10px)`;
        contenedorTimer.appendChild(div);
    }
    // Inicia el countdown cada segundo
    timer = setInterval(() => {
      contenedorTimer.children[0].remove();
      if(contenedorTimer.children.length == 0){
        console.log(":(")
        clearInterval(timer);
        timer = null;
        nextTime = currentTime;
        showModal({
            message: `Se acabó el tiempo (${currentTime}s). ¿Quieres intentarlo otra vez?`,
            buttonText: "Volver a jugar"
        })
      };
    }, 1000);
}

// Añade evento click a cada círculo para eliminarlo
circulos.forEach((circulo) => {
  circulo.addEventListener("click", () => {
    // Aplica la clase que ejecuta la animación de eliminación
    circulo.classList.add("eliminado")
    // Incrementa la puntuación
    puntuacion++;
      if(puntuacion == 12){
        console.log(":D")
        clearInterval(timer);
        timer = null;
        if(currentTime === 6){
          // Si se gana con 6s, se reinicia el reto
          nextTime = START_TIME;
          showModal({
              message: "¡Victoria perfecta con 6 segundos! Reinicia el reto desde cero.",
              buttonText: "Reiniciar"
          })
        } else {
          // Penaliza restando un segundo para la siguiente partida
          nextTime = Math.max(currentTime - 1, 1);
          showModal({
              message: `Has eliminado todos los círculos con ${currentTime}s. El siguiente será ${nextTime}s.`,
              buttonText: "Volver a jugar"
          })
        }
      }
    })
})

// Configura el botón para iniciar o reiniciar la partida
startButton?.addEventListener("click", () => {
  hideModal()
  jugar(nextTime)
})
