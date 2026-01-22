const display = document.getElementById("display");
    const subDisplay = document.getElementById("subDisplay");
    const buttons = document.querySelectorAll("button");

    let currentInput = "";
    let resultDisplayed = false;

    function updateDisplay() {
      display.textContent = currentInput || "0";
      try {
        if (currentInput && /[0-9)]$/.test(currentInput)) {
          subDisplay.textContent = "= " + eval(currentInput);
        } else {
          subDisplay.textContent = "";
        }
      } catch {
        subDisplay.textContent = "";
      }
    }

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "AC") {
          currentInput = "";
          subDisplay.textContent = "";
          updateDisplay();
        } 
        else if (value === "=") {
          try {
            currentInput = eval(currentInput).toString();
            resultDisplayed = true;
            updateDisplay();
          } catch {
            display.textContent = "Error";
            currentInput = "";
            subDisplay.textContent = "";
          }
        } 
        else {
          if (resultDisplayed && !isNaN(value)) {
            currentInput = value; 
            resultDisplayed = false;
          } else {
            currentInput += value;
            resultDisplayed = false;
          }
          updateDisplay();
        }
      });
    });

    updateDisplay();