let synth;

let notes = {
  m: "C4",
  y: "E4",
  n: "G4",
  a: "A4",
  e: "D4",
  i: "C5",
  s: "D5",
  j: "E5",
  o: "G5",
  h: "A5",
  u: "C6",
  ' ':"F4"
};

async function playSound(event) {
  let key = event.key.toLowerCase();
  let note = notes[key];

  if (!note || event.repeat) return;

  await Tone.start();

  if (!synth) {
    synth = new Tone.MonoSynth().toDestination();
  }

  synth.triggerAttackRelease(note, "16n");
}

document.addEventListener("keydown", playSound);