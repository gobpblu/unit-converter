/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const lengthResultEl = document.getElementById("length-result");
const volumeResultEl = document.getElementById("volume-result");
const massResultEl = document.getElementById("mass-result");
const convertBtn = document.getElementById("convert-btn");
const unitInput = document.getElementById("unit-input");

convertBtn.addEventListener("click", calculateAndRender);

function calculateAndRender() {
    console.log("PRINT")
    const inputValue = Number(unitInput.value);
    const feet = formatNumber(inputValue * 3.281);
    const meters = formatNumber(inputValue / 3.281);
    const gallons = formatNumber(inputValue * 0.264);
    const liters = formatNumber(inputValue / 0.264);
    const pounds = formatNumber(inputValue * 2.204);
    const kilos = formatNumber(inputValue / 2.204);

    lengthResultEl.textContent = `${inputValue} meters = ${feet} feet | ${inputValue} feet = ${meters} meters`;
    volumeResultEl.textContent = `${inputValue} liters = ${gallons} gallons | ${inputValue} gallons = ${liters} liters`;
    massResultEl.textContent = `${inputValue} kilos = ${pounds} pounds | ${inputValue} pounds = ${kilos} kilos`;
}

function formatNumber(number) {
    return number.toFixed(3);
}