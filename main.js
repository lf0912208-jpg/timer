let timer = document.querySelector(".timer");
let playBtn = document.querySelector(".timer-play");
let stopBtn = document.querySelector(".timer-stop");
let hours = 0;
let minutes = 0;
let seconds = 0;
let interval = null;
function playFunc() {
  if (interval) return;
  interval = setInterval(() => {
    seconds++;
    if (hours === 24) {
      hours = 0;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    timer.textContent = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }, 1);
}
playBtn.addEventListener("click", () => {
  if (interval) {
    clearInterval(interval);
    interval = null;
    playBtn.innerHTML = `<i class="fa-solid fa-pause" style="color: rgb(0, 128, 128)"></i>`;
  } else {
    playFunc();
    playBtn.innerHTML = `<i class="fa-solid fa-play" style="color: rgb(0, 128, 128)"></i>`;
  }
});
stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  hours = 0;
  minutes = 0;
  seconds = 0;
  timer.textContent = `00:00:00`;
});