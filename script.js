const keysEl = document.querySelector('#keys'); //find my the element with id="keys"
const displayEl = document.querySelector('#display');
let tokens = [];
let errorState = false;

// add event listener
keysEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    // clear
     if (btn.dataset.action === "clear") {
        tokens = [];
        displayEl.textContent = "0";
        errorState = false;
        return;
    }

    //check for equals
    if (btn.dataset.action === "equals") {
        const result = calculateExpression();
        if (result === "Error") {
            tokens = [];
            errorState = true;
        } else {
            tokens = [result];
            errorSate = false;
        }
        displayEl.textContent = result;
        return;
    }

    // if error is showing, start fresh on next input
    if (errorState) {
        tokens = [];
        displayEl.textContent = "";
        errorState = false;
    }

    tokens.push(btn.textContent);
    displayEl.textContent = tokens.join("");
    console.log(tokens);
})

function calculateExpression() {
    const expression = tokens.join("");
    try {
        const result = eval(expression.replace("×","*").replace("÷","/"));
        return result;
    } catch {
        return "Error";
    }
}

// deal with overflow...

