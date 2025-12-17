var display = document.getElementById('display');

function appendToDisplay(value) {
    display.value = display.value + value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        var expression = display.value.replace(/×/g, '*').replace(/−/g, '-');
        var result = eval(expression);

        if (isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (e) {
        display.value = 'Error';
    }
}


// Keyboard support
document.addEventListener('keydown', function (event) {
    var key = event.key;

    if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Backspace' || key === 'Delete') {
        deleteLast();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if ('0123456789'.includes(key)) {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+') {
        appendToDisplay('+');
    } else if (key === '-') {
        appendToDisplay('−');
    } else if (key === '*') {
        appendToDisplay('×');
    } else if (key === '/') {
        appendToDisplay('/');
    } else if (key === '%') {
        appendToDisplay('%');
    }
});