
const result = document.getElementById("result");
const previous = document.getElementById("previous");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            result.value = "0";
            previous.textContent = "";
        }

        else if (action === "delete") {
            expression = expression.slice(0, -1);
            result.value = expression || "0";
        }

        else if (action === "calculate") {
            calculate();
        }

        else if (value !== undefined) {
            if (value === ".") {
                const currentNumber = expression.split(/[+\-*/%]/).pop();
                if (currentNumber.includes(".")) return;
            }

            expression += value;
            result.value = expression;
        }
    });
});

function calculate() {
    if (!expression) return;

    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        previous.textContent = expression + " =";

        // Evaluate the mathematical expression
        const answer = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        result.value = Number(answer.toPrecision(12));
        expression = String(result.value);

    } catch (error) {
        result.value = "Error";
        expression = "";
    }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^[0-9+\-*/%.]$/.test(key)) {
        expression += key;
        result.value = expression;
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        result.value = expression || "0";
    }

    else if (key === "Escape") {
        expression = "";
        result.value = "0";
        previous.textContent = "";
    }
});
