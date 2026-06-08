let equal_pressed = 0;
let button_input = document.querySelectorAll(".input-button");
let input = document.getElementById("input");
let equal = document.getElementById("equal");
let clear = document.getElementById("clear");
let erase = document.getElementById("erase");
let percent = document.getElementById("percent");
let scientificFunctionClicked = false;

window.onload = () => {
    input.value = "";
};

// number and operator buttons
button_input.forEach((button_class) => {
    button_class.addEventListener("click", () => {
        if (equal_pressed == 1) {
            input.value = "";
            equal_pressed = 0;
        }
        input.value += button_class.value;
    });
});

// percentage
percent.addEventListener("click", () => {
    input.value = input.value.substr(0, input.value.length - 1);
    let val = input.value;
    let num = [];
    for (let i = val.length - 1; i >= 0; i--) {
        if (/[0-9]/.test(val[i])) {
            input.value = input.value.substr(0, i);
            num.unshift(val[i]);
        } else break;
    }
    input.value += parseInt(num.join("")) / 100;
});

// equal (=)
equal.addEventListener("click", () => {
    if (!scientificFunctionClicked) {
        equal_pressed = 1;
        let inp_val = input.value;

        // Replace π with PI for evaluation
        inp_val = inp_val.replace(/π/g, Math.PI);

        try {
            let solution = eval(inp_val);
            if (Number.isInteger(solution)) input.value = solution;
            else input.value = solution.toFixed(6);  // More precise result
        } catch (err) {
            alert("Error");
        }
    } else {
        let resultArray = input.value.match(/^([a-z]+)\((.+)\)$/)?.slice(1);
        const [method, value] = resultArray;
        calculateSciFunction(method, value);
    }
    scientificFunctionClicked = false;
});

// clear & erase
clear.addEventListener("click", () => (input.value = ""));
erase.addEventListener("click", () => {
    input.value = input.value.substr(0, input.value.length - 1);
});

// scientific function evaluation
function calculateSciFunction(func, value) {
    let result;
    let expressionArray = value.replace(/π/g, Math.PI).split("+").map(parseFloat);
    const inputValue = expressionArray.reduce((acc, curr) => acc + curr, 0);

    switch (func) {
        case "sin": result = Math.sin(inputValue); break;
        case "cos": result = Math.cos(inputValue); break;
        case "tan": result = Math.tan(inputValue); break;
        case "e":   result = Math.exp(inputValue); break;
        case "log": result = Math.log(inputValue); break;
        default: break;
    }

    if (result !== undefined) input.value = result.toFixed(6);
    else alert("Invalid Input");
}

// function buttons
document.getElementById("sin").addEventListener("click", () => {
    scientificFunctionClicked = true;
    input.value = "sin(" + input.value + ")";
});

document.getElementById("cos").addEventListener("click", () => {
    scientificFunctionClicked = true;
    input.value = "cos(" + input.value + ")";
});

document.getElementById("tan").addEventListener("click", () => {
    scientificFunctionClicked = true;
    input.value = "tan(" + input.value + ")";
});

document.getElementById("e").addEventListener("click", () => {
    scientificFunctionClicked = true;
    input.value = "e(" + input.value + ")";
});

document.getElementById("log").addEventListener("click", () => {
    scientificFunctionClicked = true;
    input.value = "log(" + input.value + ")";
});

// ✔ FIXED PI BUTTON — correct usage in expressions
document.getElementById("pi").addEventListener("click", () => {
    if (equal_pressed == 1) {
        input.value = "";
        equal_pressed = 0;
    }
    input.value += "π";  // symbol is added
});

// power (x²)
document.getElementById("pow").addEventListener("click", () => {
    if (input.value) input.value = Math.pow(eval(input.value.replace(/π/g, Math.PI)), 2);
    else input.value = 0;
});
