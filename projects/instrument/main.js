let hint = document.querySelector("#hint");
let keyDisplay = document.querySelector("#key-display");

let synth;
let fadeTimer;
let notes = ["C4", "D4", "E4", "G4", "A4", "C5", "D5", "E5"];

async function playKey(event) {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
    return;
  }

  let key = event.key;

  if (key === " " || key === "Backspace" || key.slice(0, 5) === "Arrow") {
    event.preventDefault();
  }

  let label = key.toUpperCase();

  if (key === " ") {
    label = "SPACE";
  }

  hint.style.display = "none";
  keyDisplay.textContent = label;
  keyDisplay.classList.remove("fade");
  keyDisplay.classList.remove("key-name");

  if (label.length > 1) {
    keyDisplay.classList.add("key-name");
  }

  clearTimeout(fadeTimer);

  fadeTimer = setTimeout(function () {
    keyDisplay.classList.add("fade");
  }, 100);

  if (!synth) {
    try {
      await Tone.start();

      if (!synth) {
        synth = new Tone.PolySynth(Tone.Synth).toDestination();
        synth.volume.value = -12;
      }
    } catch (error) {
      console.log(error);
      return;
    }
  }

  let noteIndex = 0;
  let lowerKey = key.toLowerCase();

  for (let i = 0; i < lowerKey.length; i++) {
    noteIndex = noteIndex + lowerKey.charCodeAt(i);
  }

  noteIndex = noteIndex % notes.length;
  synth.triggerAttackRelease(notes[noteIndex], "16n");
}

document.addEventListener("keydown", playKey);