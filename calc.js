const display = document.querySelector(".display");
const numbers = document.querySelectorAll("[data-number]");
const operators = document.querySelectorAll("[data-operator]");
const equals = document.querySelector(".equals");
const clear = document.querySelector(".clear");
const backspace = document.getElementById("clearonce");

const SYMBOLS = { "*": "×", "/": "÷", "-": "−" };

function updateDisplay() {
  display.textContent =
    previousInput +
    (operator ? (SYMBOLS[operator] || operator) : "") +
    currentInput;
}

let currentInput = "";
let previousInput = "";
let operator = null;

// ===== HELPERS =====
function updateDisplay() {
  display.textContent =
    previousInput +
    (operator ? operator : "") +
    currentInput;
}

function calculate() {
  if (previousInput === "" || currentInput === "" || !operator) return null;
  const prev = Number(previousInput);
  const curr = Number(currentInput);
  let result;
  if (operator === "+") result = prev + curr;
  else if (operator === "-") result = prev - curr;
  else if (operator === "*") result = prev * curr;
  else if (operator === "/") {
    if (curr === 0) return "Error";
    result = prev / curr;
  }
  return +result.toFixed(10);
}


numbers.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.number;

    if (value === "." && currentInput.includes(".")) return;

    currentInput += value;
    updateDisplay();
  });
});

// ===== OPERATOR INPUT =====
operators.forEach(btn => {
  btn.addEventListener("click", () => {
    const newOperator = btn.dataset.operator;

    if (currentInput === "" && operator) {
      operator = newOperator;
      updateDisplay();
      return;
    }


    if (previousInput !== "" && currentInput !== "") {
      const result = calculate();
      if (result === "Error") {
        display.textContent = "Error";
        resetState();
        return;
      }
      previousInput = String(result);
      currentInput = "";
      operator = newOperator;
      updateDisplay();
      return;
    }

    if (currentInput !== "") {
      previousInput = currentInput;
      currentInput = "";
      operator = newOperator;
      updateDisplay();
    }
  });
});

// ===== EQUALS =====
equals.addEventListener("click", () => {
  const result = calculate();
  if (result === null) return;
  if (result === "Error") {
    display.textContent = "Error";
    resetState();
    return;
  }
  display.textContent = result;
  currentInput = String(result);
  previousInput = "";
  operator = null;
});

// ===== CLEAR =====
clear.addEventListener("click", () => {
  resetState();
  updateDisplay();
});

function resetState() {
  currentInput = "";
  previousInput = "";
  operator = null;
}

// ===== BACKSPACE =====
backspace.addEventListener("click", () => {
  if (currentInput !== "") {
    currentInput = currentInput.slice(0, -1);
  } else if (operator) {
    operator = null;
  } else if (previousInput !== "") {
    previousInput = previousInput.slice(0, -1);
  }
  updateDisplay();
});


// ===== MODE TOGGLE =====
const tabs = document.querySelectorAll(".tab");
const calcView = document.getElementById("calc-view");
const convertView = document.getElementById("convert-view");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const isCalc = tab.dataset.mode === "calc";
    calcView.hidden = !isCalc;
    convertView.hidden = isCalc;
    tabs.forEach(t => t.classList.toggle("active", t === tab));
  });
});

// ===== CURRENCY CONVERTER =====
const API_URL = "https://open.er-api.com/v6/latest/USD";
const CACHE_KEY = "calc-rates";

const amountEl = document.getElementById("amount");
const fromEl = document.getElementById("from");
const toEl = document.getElementById("to");
const resultEl = document.getElementById("result");
const statusEl = document.getElementById("status");

let rates = null;

async function loadRates() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    if (data.result !== "success") throw new Error("Bad response");
    rates = data.rates;
    localStorage.setItem(CACHE_KEY, JSON.stringify({ rates, savedAt: Date.now() }));
    statusEl.textContent = "Live rates";
  } catch (err) {
    const saved = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (saved) {
      rates = saved.rates;
      statusEl.textContent = "Offline: rates saved " + new Date(saved.savedAt).toLocaleString();
    } else {
      statusEl.textContent = "No connection and no saved rates yet.";
      return;
    }
  }
  fillDropdowns();
  convert();
}

function fillDropdowns() {
  const options = Object.keys(rates).sort()
    .map(code => `<option value="${code}">${code}</option>`).join("");
  fromEl.innerHTML = options;
  toEl.innerHTML = options;
  fromEl.value = "USD";
  toEl.value = "NGN";
}

function convert() {
  if (!rates) return;
  const amount = parseFloat(amountEl.value);
  if (isNaN(amount)) { resultEl.textContent = "—"; return; }
  const inUSD = amount / rates[fromEl.value];   

  const result = inUSD * rates[toEl.value];
  resultEl.textContent =
    result.toLocaleString(undefined, { maximumFractionDigits: 2 }) + " " + toEl.value;
}

[amountEl, fromEl, toEl].forEach(el => el.addEventListener("input", convert));

document.getElementById("swap").addEventListener("click", () => {
  [fromEl.value, toEl.value] = [toEl.value, fromEl.value];
  convert();
});

loadRates();

// ===== THEME TOGGLE =====
const root = document.documentElement;
const savedTheme = localStorage.getItem("calc-theme");
if (savedTheme) root.dataset.theme = savedTheme;

document.getElementById("theme-toggle").addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("calc-theme", root.dataset.theme);
});

// ===== KEYBOARD SUPPORT =====
document.addEventListener("keydown", e => {
  if (e.target.closest("input, select") || e.ctrlKey || e.metaKey || calcView.hidden) return;

  let btn = null;
  if (/^[0-9.]$/.test(e.key)) btn = document.querySelector(`[data-number="${e.key}"]`);
  else if ("+-*/".includes(e.key)) btn = document.querySelector(`[data-operator="${e.key}"]`);
  else if (e.key === "Enter" || e.key === "=") btn = equals;
  else if (e.key === "Backspace") btn = backspace;
  else if (e.key === "Escape") btn = clear;

  if (btn) {
    e.preventDefault();
    btn.click();
    btn.classList.add("pressed");
    setTimeout(() => btn.classList.remove("pressed"), 100);
  }
});