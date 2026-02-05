"use strict"

const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const millisecondsEl = document.querySelector("#milliseconds");
const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const resumeBtn = document.querySelector("#resumeBtn");
const resetBtn = document.querySelector("#resetBtn");

let interval;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let isPaused = false;

//Eventos  para rodar, pausar e continuar  temporizador
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resumeBtn.addEventListener("click", resumeTimer);
resetBtn.addEventListener("click", resetTimer)

function startTimer() {
    interval = setInterval(() => {
        if (!isPaused) {
            milliseconds += 10;

            //Se milssegundo for igual a 1000 então acrescenta-se 1 secundo 
            if (milliseconds === 1000) {
                seconds++;
                milliseconds = 0;
            }

            if (seconds === 60) {
                minutes++;
                seconds = 0;
            }

            //Visulizar os dados na tela:
            minutesEl.textContent = formatTime(minutes);
            secondsEl.textContent = formatTime(seconds);
            millisecondsEl.textContent = formatMillseconds(milliseconds);

        }

    }, 10)

    //Ocultar o button de iniciar e mostrar o button de pausar o cronômetro
    startBtn.style.display = "none";
    pauseBtn.style.display = "block";
}

//function para pausar o cronômetro
function pauseTimer() {
    isPaused = true;
    pauseBtn.style.display = "none";
    resumeBtn.style.display = "block"
}

//function de continuar 
function resumeTimer() {
    isPaused = false
    pauseBtn.style.display = "block";
    resumeBtn.style.display = "none"
}

//function de resetar 
function resetTimer() {
    clearInterval(interval);
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    isPaused = false;
// zerar a parte visual
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    millisecondsEl.textContent = "000";

    startBtn.style.display = "block";
    pauseBtn.style.display = "none";
    resumeBtn.style.display = "none"
}

//function para formatar o tempo de formas que apareçam duas casas decimais
function formatTime(time) {
    return time < 10 ? `0${time}` : time
}

//function auxiliar para formatar o mil segundo
function formatMillseconds(time) {
    return time < 100 ? `${time}`.padStart(3, "0") : time;
}