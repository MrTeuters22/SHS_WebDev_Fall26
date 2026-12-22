function changeText() {
    document.getElementById("textChange").innerHTML = "Thanks for visiting my webpage!";
}
function showDate() {
    document.getElementById("dateResult").innerHTML = new Date().toDateString();
}
function changeBackground() {
    document.body.style.backgroundColor = "lightblue";
}
function randomNumber() {
    document.getElementById("randomResult").innerHTML =
        Math.floor(Math.random() * 100) + 1;
}
function greeting() {
    document.getElementById("greetingResult").innerHTML = "Hello! Welcome to my website!";
}
function makeTextBigger() {
    document.getElementById("textChange").style.fontSize = "30px";
}
function toggleText() {
    var text = document.getElementById("textChange");

    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
}
function randomColor() {
    var colors = ["red", "blue", "green", "purple", "orange"];
    var color = colors[Math.floor(Math.random() * colors.length)];


    document.getElementById("textChange").style.color = color;
}