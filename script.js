const screenBox = document.getElementById("screen");
const logPanel = document.getElementById("calc-history");
const modeSwitch = document.getElementById("mode-switch");

let inputValue = "";
let logs = [];

function refreshScreen() {
  screenBox.textContent = inputValue || "0";
}

function addLog(entry) {
  logs.push(entry);
  logPanel.innerHTML = logs.map(item => `<p>${item}</p>`).join("");
}

function processKey(key) {
  switch (key) {
    case "C":
      inputValue = "";
      break;
    case "Backspace":
      inputValue = inputValue.slice(0, -1);
      break;
    case "=":
      try {
        const output = eval(inputValue);
        addLog(`${inputValue} = ${output}`);
        inputValue = output.toString();
      } catch {
        inputValue = "Error";
      }
      break;
    default:
      inputValue += key;
      break;
  }
  refreshScreen();
}

document.querySelectorAll(".key").forEach(button => {
  button.addEventListener("click", () => {
    processKey(button.dataset.key);
  });
});

document.addEventListener("keydown", event => {
  const keysAllowed = "0123456789+-*/.=BackspaceEnter";
  if (keysAllowed.includes(event.key)) {
    processKey(event.key === "Enter" ? "=" : event.key);
  }
});

modeSwitch.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
