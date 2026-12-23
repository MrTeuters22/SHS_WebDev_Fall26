function changeText() {
 document.getElementById("textChange").innerHTML="Thanks for liking my Webpage";
}
var space = " ";
var pos = 0;
var msg = "User 39";

function Scroll(){
document.title = msg.substring(pos, msg.length) + space +msg.substring(0,pos);

pos++;
if (pos > msg.length) pos = 0;
window.setTimeout("Scroll()", 0);
}
Scroll();
var space = " ";
var pos = 0;
var msg = "User 39 - WebDev";

function Scroll() {
  document.title = msg.substring(pos, msg.length) + space + msg.substring(0, pos);
  pos++;
  if (pos > msg.length) pos = 0;
  window.setTimeout(Scroll, 200);
}
Scroll();

function showDate() {
  document.getElementById("dateDisplay").innerHTML = new Date().toLocaleTimeString();
}


function hoverIn() {
  var box = document.getElementById("hoverBox");
  box.style.backgroundColor = "#ffc107";
  box.innerHTML = "Mouse is over!";
}
function hoverOut() {
  var box = document.getElementById("hoverBox");
  box.style.backgroundColor = "#f8f9fa";
  box.innerHTML = "Hover over me!";
}


var count = 0;
function addCount() {
  count++;
  document.getElementById("countDisplay").innerHTML = count;
}


function liveGreet() {
  var name = document.getElementById("nameInput").value;
  document.getElementById("greetOutput").innerHTML = name ? "Hello, " + name + "!" : "";
}


var isLight = false;
function toggleDarkMode() {
  isLight = !isLight;
  document.body.style.backgroundColor = isLight ? "#f8f9fa" : "#212529";
  document.body.style.color = isLight ? "#212529" : "#ffffff";
}



function toggleSecret() {
  var msg = document.getElementById("secretMsg");
  msg.style.display = (msg.style.display === "none") ? "block" : "none";
}

var currentSize = 16;
function growText() {
  currentSize += 4;
  document.getElementById("resizeTarget").style.fontSize = currentSize + "px";
}


function randomQuote() {
  var quotes = [
    "Keep coding!",
    "JavaScript makes pages alive!",
    "You're doing great!",
    "Debug one line at a time."
  ];
  var index = Math.floor(Math.random() * quotes.length);
  document.getElementById("quoteDisplay").innerHTML = quotes[index];
}
