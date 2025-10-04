function updateCurrentTime(){
    const today = new Date();
    const hr = today.getHours() < 10 ? "0" + today.getHours() : today.getHours();
    const min = today.getMinutes() < 10 ? "0" + today.getMinutes() : today.getMinutes();
    const sec = today.getSeconds() < 10 ? "0" + today.getSeconds() : today.getSeconds();

    document.querySelector(".current-hr").textContent = hr;
    document.querySelector(".current-min").textContent  = min;
    document.querySelector(".current-sec").textContent = sec ;
}

updateCurrentTime();

setInterval(updateCurrentTime, 1000);

function date(){
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    function updateDaily(){
        const now = new Date();
        document.querySelector(".week-day").textContent = days[now.getDay()];
        document.querySelector(".date-of-month").textContent = now.getDate();
        document.querySelector(".month").textContent = months[now.getMonth()];
        document.querySelector(".year").textContent = now.getFullYear();
    }
    updateDaily();

    const now = new Date();
    const tomorrow = new Date();
    tomorrow.setHours(24,0,0,0);

    const msUntilMidnight  = tomorrow - now
    setTimeout(() => {
        updateDaily();
        setInterval(updateDaily, 86400000);
    }, msUntilMidnight);
}
date();


let watchStarted = null;
let totalElapsed = 0;
let lastStartTime = null;

function startingStopWatch() {
    if (watchStarted) return;
    lastStartTime = new Date();

    watchStarted = setInterval(() => {
        const now = new Date();
        const diff = now - lastStartTime + totalElapsed;

        const elapsedSec = Math.floor((diff / 1000) % 60);
        const elapsedMin = Math.floor((diff / 60000) % 60);
        const elapsedHr = Math.floor(diff / 3600000);

        document.querySelector(".count-sec").textContent = String(elapsedSec).padStart(2, "0");
        document.querySelector(".count-min").textContent = String(elapsedMin).padStart(2, "0");
        document.querySelector(".count-hr").textContent = String(elapsedHr).padStart(2, "0");
    }, 1000);
}

function pauseWatch() {
    if (!watchStarted) return;
    clearInterval(watchStarted);
    watchStarted = null;
    const now = new Date();
    totalElapsed += now - lastStartTime;
}

function resumeWatch() {
    if (watchStarted) return;
    lastStartTime = new Date();
    watchStarted = setInterval(() => {
        const now = new Date();
        const diff = now - lastStartTime + totalElapsed;

        const elapsedSec = Math.floor((diff / 1000) % 60);
        const elapsedMin = Math.floor((diff / 60000) % 60);
        const elapsedHr = Math.floor(diff / 3600000);

        document.querySelector(".count-sec").textContent = String(elapsedSec).padStart(2, "0");
        document.querySelector(".count-min").textContent = String(elapsedMin).padStart(2, "0");
        document.querySelector(".count-hr").textContent = String(elapsedHr).padStart(2, "0");
    }, 1000);
}

function resetWatch() {
    clearInterval(watchStarted);
    watchStarted = null;
    totalElapsed = 0;
    lastStartTime = null;

    document.querySelector(".count-sec").textContent = "00";
    document.querySelector(".count-min").textContent = "00";
    document.querySelector(".count-hr").textContent = "00";
}

document.querySelector(".starting-btn").addEventListener("click", startingStopWatch);
document.querySelector(".pause-btn").addEventListener("click", pauseWatch);
document.querySelector(".resume-btn").addEventListener("click", resumeWatch);
document.querySelector(".reset-btn").addEventListener("click", resetWatch);

