const display = document.getElementById("display");
const pads = document.querySelectorAll(".drum-pad");

const clipNames = {
    Q: "Heater 1",
    W: "Heater 2",
    E: "Heater 3",
    A: "Heater 4",
    S: "Clap",
    D: "Open Hi-Hat",
    Z: "Kick and Hat",
    X: "Kick",
    C: "Closed Hi-Hat",
};

const playPad = (key) => {
    const audio = document.getElementById(key);
    if (!audio) return;

    audio.currentTime = 0;
    audio.play();
    display.innerText = clipNames[key];

    const pad = audio.parentElement;
    pad.classList.add("active");
    setTimeout(() => pad.classList.remove("active"), 120);
};

pads.forEach((pad) => {
    pad.addEventListener("click", () => {
        playPad(pad.innerText.trim());
    });
});

document.addEventListener("keydown", (event) => {
    const key = event.key.toUpperCase();
    if (clipNames[key]) {
        playPad(key);
    }
});
