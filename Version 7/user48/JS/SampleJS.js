function changeText() {
 document.getElementById("textChange").innerHTML="Thanks for liking my Webpage";
 document.getElementById("textChange").classList.add("text-white", "bg-success");}

var x = document.getElementById("foo");
if (x) {
    x.textContent = "bar"
}

var space = " ";
var pos = 0;
var msg = "User 48";

function Scroll(){
document.title = msg.substring(pos, msg.length) + space +msg.substring(0,pos);

pos++;
if (pos > msg.length) pos = 0;
window.setTimeout("Scroll()", 0);
}
Scroll();

function isKeyPressed(event) {
  var text = "The shift key was NOT pressed!";
  if (event.shiftKey == 1) {
    text = "The shift key was pressed!";
  }
  document.getElementById("demo").innerHTML = text;
}

function Color(elmnt, clr) {
  elmnt.style.color = clr;
}

function Suprise() {
  document.getElementById("double").innerHTML = "BOO!";
}

function Warning() {
  document.getElementById("select").innerHTML = "I told you not to...";
}

function Time() {
  document.getElementById("time").innerHTML = Date();
}

function Mouse(event) {
  document.getElementById("mouse").innerHTML = "X = " + event.screenX + "<br>Y = " + event.screenY;
}

function Shift(event) {
  var text = "You didnt click shift...";
  if (event.shiftKey == 1) {
    text = "Good Job!";
  }
  document.getElementById("shift").innerHTML = text;
}

function Alert() {
  alert('You got alerted!')
  document.getElementById("alert").innerHTML = text;
}

function Hover(e) {
  x = e.clientX;
  y = e.clientY;
  coor = "Coordinates: (" + x + "," + y + ")";
  document.getElementById("hover").innerHTML = coor
}

function clearCoor() {
  document.getElementById("hover").innerHTML = "";
}

let myWindow;

function openWin() {
  myWindow = window.open("", "", "width=200,height=100");
}

function closeWin() {
  myWindow.close();
}