function changeText() {
    document.getElementById("textChange").innerHTML="Thanks for liking my Webpage";
}

var space = " ";
var pos = 0;
var msg = "User 22 website of javascript code in";

function Scroll(){
document.title = msg.substring(pos, msg.length) + space +msg.substring(0,pos);

pos++;
if (pos > msg.length) pos = 0;
window.setTimeout("Scroll()", 0);
}
Scroll();

function toUpperCase() {
    const x = document.getElementById("up");
    x.value = x.value.toUpperCase();
}

function keypress() {
    alert("You pressed a key inside the input field");
}

function confirmInput() {
    fname = document.forms[0].fname.value;
    alert("Hello " + fname + "this is a test");
}

function buttonclicked(event) {
    alert("You click the text")
}

function selction(x) {
    x.style.background = "brown";
}

function option() {
    const select = document.getElementById("chooser").value;
    alert("You selcted option " + select);
}