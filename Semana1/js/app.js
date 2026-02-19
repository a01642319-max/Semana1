
// Puse mis variables con imagenes y ids para si en un futuro 
// quiero usarlas de nuevo
// Cada objeto representa un tipo de carta
const imagenes = [
    { id: "carta1", img: "../js/img/Carta1.jpeg" },
    { id: "carta2", img: "../js/img/Carta2.jpeg" },
    { id: "carta3", img: "../js/img/Carta3.jpeg" },
    { id: "carta4", img: "../js/img/Carta4.jpeg" },
    { id: "carta5", img: "../js/img/Carta5.jpeg" },
    { id: "carta6", img: "../js/img/Carta6.jpeg" },
    { id: "carta7", img: "../js/img/Carta7.jpeg" },
    { id: "carta8", img: "../js/img/Carta8.png" },
];

// Funcion shuffle tipo Fisher-Yates
// Mezcla el array de manera correcta
const shufflearray = (array)=> {
    for(let i = array.length -1; i > 0; i--){
        let j = Math.floor(Math.random()*(i+1));

        // intercambiamos posiciones
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// uso la funcion de ... para clonar mis imagenes facilmente 
// ademas de que agrego la funcion de shuffle para que haga el math
// Aqui duplicamos las cartas y las mezclamos
const cards = shufflearray([...imagenes, ...imagenes]);

// Referencias a elementos del HTML
const gameBoard = document.getElementById("game-board");
const movesElement = document.getElementById("moves");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const Startstopbtn = document.getElementById("start-stop-btn");
const gameInfo = document.getElementById("game-info");

// Estado general del juego
let gameState = {
    flippedCards: [],
    moves: 0,
    score: 0,
    timer: 0,
    intervalid: null,
    isGameRunning: false,
};

// Funcion para crear cada carta en el tablero
const createCard = (cardData) => {
    const card = document.createElement("div");
    card.classList.add("card");

    // Guardamos informacion en el dataset para comparar despues
    card.dataset.id = cardData.id;
    card.dataset.img = cardData.img;

    // Poner imagen dentro dde la carta oculta
    const img = document.createElement("img");
    img.src = cardData.img;
    img.alt = cardData.id;
    img.style.visibility = "hidden";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";

    card.appendChild(img);


    card.addEventListener("click", () => flipCard(card));
    return card;
};

// Funcion que se ejecuta cuando se voltea una carta
const flipCard = (card) => {

    // Evita que se volteen mas de 2 cartas o si el juego no esta activo
    if(!gameState.isGameRunning || 
       gameState.flippedCards.length >= 2 || 
       card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    // Mostramos temporalmente el id (luego puedes cambiarlo por imagen real)
    card.querySelector("img").style.visibility = "visible";

    // Guardamos la carta real, no el string
    gameState.flippedCards.push(card);

    // Si ya hay 2 cartas volteadas, revisamos si son pareja
    if(gameState.flippedCards.length === 2){
        gameState.moves++;
        updateMovesdisplay();
        setTimeout(checkMatch, 500);
    }
};

// Funcion que compara las dos cartas volteadas
const checkMatch = () => {
    const [card1, card2] = gameState.flippedCards;

    // Comparamos usando el id
    if(card1.dataset.id === card2.dataset.id){
        gameState.score += 10;
        updateScoredisplay();

        // Si todas las cartas estan volteadas termina el juego
        if(document.querySelectorAll(".flipped").length === cards.length) {
            endGame();
        }
    } else {
        // Si no son iguales las volvemos a ocultar
        [card1, card2].forEach((card) => {
            card.classList.remove("flipped");
            card.querySelector("img").style.visibility = "hidden";
        });
    }

    gameState.flippedCards = [];
};

// Funciones que actualizan la informacion en pantalla
const updateMovesdisplay = () => 
    movesElement.textContent = `Movimientos: ${gameState.moves}`;

const updateScoredisplay = () => 
    scoreElement.textContent = `Puntuacion: ${gameState.score}`;

const updateTimerdisplay = () => 
    timerElement.textContent = `Tiempo: ${gameState.timer}`;

// Inicia el contador de tiempo
const startTimer = () => {
    clearInterval(gameState.intervalid);

    gameState.intervalid = setInterval(() => {
        gameState.timer++;
        updateTimerdisplay();
    }, 1000);
};

// Inicia el juego
const startGame = () => {
    gameState = {...gameState, flippedCards: [], moves: 0, score: 0, timer: 0, isGameRunning: true};

    shufflearray(cards);

    gameBoard.innerHTML = "";

    // Creamos cada carta en el tablero
    cards.forEach((cardData) => 
        gameBoard.appendChild(createCard(cardData))
    );

    updateMovesdisplay();
    updateScoredisplay();
    updateTimerdisplay();
    startTimer();

    Startstopbtn.textContent = "Detener Juego";
    gameInfo.classList.remove("hidden");
    gameBoard.classList.remove("hidden", "fade-out");
};

// Detiene el juego
const stopgame = () => {
    gameState.isGameRunning = false;
    clearInterval(gameState.intervalid);

    Startstopbtn.textContent = "Iniciar Juego";

    gameInfo.classList.add("hidden");
    gameBoard.classList.add("fade-out");

    setTimeout(() => gameBoard.classList.add("hidden"), 500);
};

// Termina el juego
const endGame = () => {
    clearInterval(gameState.intervalid);

    const finalscore = gameState.score + 
        Math.max(0, 100 - gameState.timer * 10 - gameState.moves * 5);

    alert(`Juego terminado gg, puntuacion final: ${finalscore}`);

    stopgame();
};

// Alterna entre iniciar y detener
const startStopGame = () => {
    gameState.isGameRunning ? stopgame() : startGame();
};

Startstopbtn.addEventListener("click", startStopGame);





