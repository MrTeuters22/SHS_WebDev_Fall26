// Activity 1.7b starter examples: element check, Like button and scrolling title.
var x = document.getElementById("foo");
if (x) {
    x.textContent = "bar";
}

// https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
function changeText() {
    const message = document.getElementById("textChange");
    message.innerHTML = "Thanks for liking my Webpage";
    message.classList.add("liked");
}

var space = " ";
var pos = 0;
var msg = "Apex Garage | Lucas Tippie";
function Scroll() {
    document.title = msg.substring(pos) + space + msg.substring(0, pos);
    pos++;
    if (pos > msg.length) pos = 0;
    window.setTimeout(Scroll, 350);
}
Scroll();

// Click and input events: https://www.w3schools.com/js/js_htmldom_events.asp
const paints = ["#368bff", "#ff513e", "#20cd92", "#ffbe26"];
const colors = ["Ocean blue", "Racing red", "Emerald green", "Sunset gold"];
let colorIndex = 0;
function changePaint() {
    colorIndex = (colorIndex + 1) % colors.length;
    document.getElementById("paint").setAttribute("fill", paints[colorIndex]);
    document.getElementById("color").textContent = colors[colorIndex];
}

function toggleLights() {
    const on = document.getElementById("light").classList.toggle("on");
    document.getElementById("statusLight").textContent = on ? "On" : "Off";
}

function greet(name) {
    document.getElementById("driver").textContent = "Welcome, " + (name.trim() || "guest");
}

let laps = 0;
function addLap() {
    laps++;
    document.getElementById("laps").textContent = laps + (laps === 1 ? " lap" : " laps");
}

function convertSpeed(mph) {
    const kph = Math.round(mph * 1.609344);
    document.getElementById("speed").textContent = mph + " mph = " + kph + " km/h";
}

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function pickTrack() {
    const tracks = ["Monza", "Silverstone", "Spa", "Suzuka", "Laguna Seca"];
    const track = document.getElementById("track");
    const choices = tracks.filter(name => name !== track.textContent);
    track.textContent = choices[Math.floor(Math.random() * choices.length)];
}

// https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
let interval = null;
let startTime = 0;
let elapsed = 0;
function showTime() {
    elapsed = performance.now() - startTime;
    document.getElementById("time").textContent = (elapsed / 1000).toFixed(1) + " s";
}
function toggleTimer() {
    const button = document.getElementById("timer");
    if (interval === null) {
        startTime = performance.now() - elapsed;
        interval = setInterval(showTime, 100);
        button.textContent = "Pause";
    } else {
        clearInterval(interval);
        interval = null;
        showTime();
        button.textContent = "Resume";
    }
}
function resetTimer() {
    clearInterval(interval);
    interval = null;
    elapsed = 0;
    document.getElementById("time").textContent = "0.0 s";
    document.getElementById("timer").textContent = "Start";
}

function switchMode() {
    const dark = document.body.classList.toggle("dark");
    document.getElementById("mode").textContent = dark ? "Night mode" : "Day mode";
}

function convertPressure(psi) {
    const result = document.getElementById("pressure");
    if (psi === "") result.textContent = "Awaiting input";
    else if (psi < 0) result.textContent = "Enter 0 or more";
    else result.textContent = (psi * 0.06894757).toFixed(2) + " bar";
}
