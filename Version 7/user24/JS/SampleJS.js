var x = document.getElementById("foo");
if (x) {
    x.textContent = "bar";
}

// https://www.w3schools.com/js/js_htmldom.asp

function changeText() {
    document.getElementById("textChange").innerHTML = "Thanks for liking my Webpage";
    document.getElementById("textChange").classList.add("likedText");
}

function changeColor() {
    document.getElementById("colorText").style.color = "red";
}

function showDate() {
    document.getElementById("dateText").innerHTML = new Date().toLocaleDateString();
}

function hideShow() {
    document.getElementById("hideText").style.display = "none";
}

function changeSize() {
    document.getElementById("sizeText").style.fontSize = "30px";
}

// https://www.w3schools.com/js/js_random.asp

function randomNumber() {
    document.getElementById("randomText").innerHTML = Math.floor(Math.random() * 100) + 1;
}

var count = 0;

function countClicks() {
    count++;
    document.getElementById("counter").innerHTML = count;
}

function changeBackground() {
    document.body.style.backgroundColor = "lightblue";
}

var space = " ";
var pos = 0;
var msg = "Zuhaib Abdi";

function Scroll() {
    document.title = msg.substring(pos, msg.length) + space + msg.substring(0,pos);

    pos++;
    if (pos > msg.length) pos = 0;
    window.setTimeout("Scroll()", 0);
}

Scroll();