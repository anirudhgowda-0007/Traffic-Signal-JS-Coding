let breakElement = document.getElementById("stopButton")
let breakSignal = document.getElementById("stopLight")

let alertElement = document.getElementById("readyButton")
let alertSignal = document.getElementById("readyLight")

let moveElement = document.getElementById("goButton")
let moveSignal = document.getElementById("goLight")

function breakButton() {
    breakElement.style.backgroundColor = "#cf1124";
    breakSignal.style.backgroundColor = "#cf1124";
    alertElement.style.backgroundColor = "#1f1d41"
    alertSignal.style.backgroundColor = "#4b5069"
    moveElement.style.backgroundColor = "#1f1d41"
    moveSignal.style.backgroundColor = "#4b5069"
}