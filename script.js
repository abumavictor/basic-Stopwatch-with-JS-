// script.js

// Variables
let startTime = 0;
let elapsedTime = 0;
let timerId = null;
let isRunning = false;
let lapCount = 1;

// DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');
const themeToggle = document.getElementById('theme-toggle');

// Function to update the display
function updateDisplay() {
    const hours = Math.floor(elapsedTime / 3600000);
    const minutes = Math.floor((elapsedTime % 3600000) / 60000);
    const seconds = Math.floor((elapsedTime % 60000) / 1000);
    const milliseconds = elapsedTime % 1000;

    display.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${padMs(milliseconds)}`;
}

// Helper function to pad numbers with zeros
function pad(number) {
    return number < 10 ? '0' + number : number;
}

function padMs(number) {
    if (number < 10) return '00' + number;
    if (number < 100) return '0' + number;
    return number;
}

// Function to update time
function updateTime() {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
}

// Start button event
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;
        timerId = setInterval(updateTime, 10);
    }
});

// Stop button event
stopBtn.addEventListener('click', () => {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerId);
    }
});

// Reset button event
resetBtn.addEventListener('click', () => {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerId);
    }
    elapsedTime = 0;
    updateDisplay();
    lapsList.innerHTML = ''; // Clear laps
    lapCount = 1;
});

// Lap button event
lapBtn.addEventListener('click', () => {
    if (isRunning) {
        const lapTime = display.textContent;
        const li = document.createElement('li');
        li.textContent = `Lap ${lapCount}: ${lapTime}`;
        lapsList.appendChild(li);
        lapCount++;
    }
});

// Theme toggle event
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});