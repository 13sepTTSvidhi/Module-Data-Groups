let interval;

function setAlarm() {
  const input = document.getElementById("alarmSet");
  const title = document.getElementById("timeRemaining");

  let time = Number(input.value);

  clearInterval(interval);

  title.textContent = `Time Remaining: 00:${String(time).padStart(2, "0")}`;

  interval = setInterval(() => {
    if (time <= 0) {
      clearInterval(interval);
      playAlarm();
      document.body.style.background = "pink"; //direct css implementation in JS
      return;
    }
    time--;

    title.textContent = `Time Remaining: 00:${String(time).padStart(2, "0")}`;
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
