const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");
const showTime = document.getElementById("showtime");
const startButton = document.getElementById("start");
const reset = document.getElementById("reset");
const lapButton = document.getElementById("lap");
const lapList = document.getElementById("lapList");
const zones = document.getElementsByClassName("zones");

let alarmTime = null;
let timerTimeout = null;
let timerStarted = false;
let timer = 0;
let lapTime = [];
let stopTime = 0;
let endTime = 0;
let timeZone = "local";
let timeZones = [
  "local",
  "Asia/kolkata",
  "America/New_York",
  "Europe/London",
  "Asia/Tokyo",
];

for (let i = 0; i < 5; i++) {
  const ele = zones[i];
  ele.addEventListener("click", () => {
    timeZone = timeZones[i];
  });
}

function updateClock() {
  const now = new Date();

  const timezone = timeZone;
  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: timezone === "local" ? undefined : timezone,
  };
  const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: timezone === "local" ? undefined : timezone,
  };

  const time = new Intl.DateTimeFormat("en-US", timeOptions).format(now);

  const date = new Intl.DateTimeFormat("en-US", dateOptions).format(now);

  timeElement.textContent = time;
  dateElement.textContent = date;
}

startButton.addEventListener("click", () => {
  if (timerStarted) {
    stopTime = Date.now();
    startButton.innerText = "Start";
    clearInterval(timerTimeout);
  } else {
    timer = Date.now() + timer - stopTime;
    function updateTimer() {
      const presentTime = Date.now();
      const milliSeconds = Math.floor((presentTime - timer) / 10) % 100;
      const seconds = Math.floor((presentTime - timer) / 1000) % 60;
      const minutes = Math.floor((presentTime - timer) / 60000) % 60;
      const hours = Math.floor((presentTime - timer) / 3600000);
      showTime.innerText = `${hours < 10 ? "0" + hours : hours}:${
        minutes < 10 ? "0" + minutes : minutes
      }:${seconds < 10 ? "0" + seconds : seconds}:${
        milliSeconds < 10 ? "0" + milliSeconds : milliSeconds
      }`;
      startButton.innerText = "Stop";
    }
    timerTimeout = setInterval(updateTimer, 1);
  }
  timerStarted = !timerStarted;
});

reset.addEventListener("click", () => {
  clearInterval(timerTimeout);
  showTime.innerText = "00:00:00:00";
  lapList.innerHTML = "";
  timer = 0;
  stopTime = 0;
  timerStarted = false;
});

lapButton.addEventListener("click", () => {
  if (timerStarted) {
    const ele = document.createElement("div");
    ele.innerText = showTime.innerText;
    lapList.appendChild(ele);
  }
});

setInterval(() => {
  updateClock(), 1000;
});
