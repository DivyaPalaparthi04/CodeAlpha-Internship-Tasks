const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculateResult() {
  try {
    if (display.value.trim() === "") return;
    const result = Function(`"use strict"; return (${display.value})`)();
    display.value = Number.isFinite(result) ? result : "Error";
  } catch (error) {
    display.value = "Error";
  }
}
