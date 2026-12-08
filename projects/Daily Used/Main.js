let taskInput = document.querySelector("#task");
let startButton = document.querySelector("#start");
let doneButton = document.querySelector("#done");
let clock = document.querySelector("#clock");
let historyList = document.querySelector("#history");

let taskName = "";
let startTime = 0;
let duration = "00:00:00";
let isTiming = false;

function startTimer() {
  if (isTiming === false && taskInput.value !== "") {
    taskName = taskInput.value;
    startTime = Date.now();
    isTiming = true;
    updateClock();
  }
}

function updateClock() {
  if (isTiming === true) {
    let now = Date.now();
    let totalSeconds = Math.floor((now - startTime) / 1000);

    let totalMinutes = Math.floor(totalSeconds / 60);
    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes - hours * 60;
    let seconds = totalSeconds - totalMinutes * 60;

    let hoursText = hours;
    let minutesText = minutes;
    let secondsText = seconds;

    if (hours < 10) {
      hoursText = "0" + hours;
    }

    if (minutes < 10) {
      minutesText = "0" + minutes;
    }

    if (seconds < 10) {
      secondsText = "0" + seconds;
    }

    duration = hoursText + ":" + minutesText + ":" + secondsText;
    clock.textContent = duration;
  }
}

function finishTimer() {
  if (isTiming === true) {
    updateClock();
    isTiming = false;

    let card = document.createElement("li");
    card.classList.add("record");

    let cardTime = document.createElement("strong");
    cardTime.textContent = duration;

    let cardName = document.createElement("p");
    cardName.textContent = taskName;

    card.appendChild(cardTime);
    card.appendChild(cardName);
    historyList.appendChild(card);

    taskInput.value = "";
  }
}

startButton.addEventListener("click", startTimer);
doneButton.addEventListener("click", finishTimer);
setInterval(updateClock, 1000);