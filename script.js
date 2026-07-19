
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (
            !isNaN(value) ||
            value === "." ||
            value === "+" ||
            value === "-" ||
            value === "*" ||
            value === "/" ||
            value === "%"
        ) {
            expression += value;
            display.value = expression;
        }
        else if (value === "C") {
            expression = "";
            display.value = "";
        }
        else if (value === "←") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }
    });
});

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (!isNaN(key) || "+-*/.%".includes(key)) {
        expression += key;
        display.value = expression;
    }
    else if (key === "Enter") {
        event.preventDefault();
        try {
            expression = eval(expression).toString();
            display.value = expression;
        } catch {
            display.value = "Error";
            expression = "";
        }
    }
    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression;
    }
    else if (key === "Escape") {
        expression = "";
        display.value = "";
    }
});