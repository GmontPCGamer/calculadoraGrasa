// Variables globales para la calculadora
let displayValue = '0';
let previousValue = null;
let operator = null;
let waitingForSecondOperand = false;

// Elementos del DOM
const display = document.querySelector('.resultado');
const operationDisplay = document.querySelector('.operacion');

// Audio para diferentes tipos de sonidos
let audioNumeros;      // oj_my_gawd.mp3 para números
let audioOperadores;   // goofy_ahh_trumpet.mp3 para operadores y resultados
let audioImagen;       // get_out_meme.mp3 para la imagen de cojone

// Inicializar la calculadora
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar los audios
    audioNumeros = new Audio('assets/oj_my_gawd.mp3');
    audioNumeros.volume = 0.5; // Volumen para números
    
    audioOperadores = new Audio('assets/goofy_ahh_trumpet.mp3');
    audioOperadores.volume = 0.6; // Volumen para operadores
    
    audioImagen = new Audio('assets/get_out_meme.mp3');
    audioImagen.volume = 0.7; // Volumen para la imagen
    
    // Agregar event listeners a todos los botones
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', handleButtonClick);
    });
    
    // Agregar event listener a la imagen de cojone
    const imagenCojone = document.querySelector('img[src*="cojone"]');
    if (imagenCojone) {
        imagenCojone.addEventListener('click', handleImagenClick);
        imagenCojone.style.cursor = 'pointer'; // Hacer que parezca clickeable
    }
    
    updateDisplay();
    
    // Agregar estilos CSS para efectos de saturación
    agregarEstilosSaturados();
});

// Función para agregar estilos saturados
function agregarEstilosSaturados() {
    if (!document.getElementById('estilosSaturados')) {
        const estilos = document.createElement('style');
        estilos.id = 'estilosSaturados';
        estilos.textContent = `
            .calculadora {
                filter: saturate(200%) hue-rotate(10deg) brightness(110%);
                animation: brillarCalculadora 2s infinite alternate;
            }
            
            .btn-numero {
                filter: saturate(300%) hue-rotate(180deg) brightness(120%);
                animation: vibrarNumeros 0.1s infinite;
            }
            
            .btn-operador, .btn-funcion, .btn-igual {
                filter: saturate(400%) hue-rotate(90deg) brightness(130%);
                animation: rotarOperadores 3s infinite linear;
            }
            
            .display {
                filter: saturate(500%) hue-rotate(270deg) brightness(150%);
                animation: parpadearDisplay 0.5s infinite alternate;
            }
            
            img[src*="cojone"] {
                filter: saturate(600%) hue-rotate(0deg) brightness(200%) contrast(300%);
                animation: cojoneSaturado 0.5s infinite alternate;
                transition: all 0.3s ease;
            }
            
            img[src*="cojone"]:hover {
                filter: saturate(800%) hue-rotate(180deg) brightness(300%) contrast(500%);
                transform: scale(1.1) rotate(5deg);
                animation: cojoneExtremo 0.2s infinite alternate;
            }
            
            img[src*="cojone"]:active {
                filter: saturate(1000%) hue-rotate(360deg) brightness(400%) contrast(700%);
                transform: scale(1.2) rotate(-5deg);
                animation: cojoneLoco 0.1s infinite;
            }
            
            @keyframes brillarCalculadora {
                from { filter: saturate(200%) hue-rotate(10deg) brightness(110%); }
                to { filter: saturate(300%) hue-rotate(20deg) brightness(130%); }
            }
            
            @keyframes vibrarNumeros {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(1px); }
                75% { transform: translateX(-1px); }
            }
            
            @keyframes rotarOperadores {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            
            @keyframes parpadearDisplay {
                from { filter: saturate(500%) hue-rotate(270deg) brightness(150%); }
                to { filter: saturate(600%) hue-rotate(360deg) brightness(200%); }
            }
            
            @keyframes cojoneSaturado {
                from { filter: saturate(600%) hue-rotate(0deg) brightness(200%) contrast(300%); }
                to { filter: saturate(700%) hue-rotate(90deg) brightness(250%) contrast(400%); }
            }
            
            @keyframes cojoneExtremo {
                from { filter: saturate(800%) hue-rotate(180deg) brightness(300%) contrast(500%); }
                to { filter: saturate(900%) hue-rotate(270deg) brightness(350%) contrast(600%); }
            }
            
            @keyframes cojoneLoco {
                0% { filter: saturate(1000%) hue-rotate(0deg) brightness(400%) contrast(700%); }
                25% { filter: saturate(1000%) hue-rotate(90deg) brightness(450%) contrast(800%); }
                50% { filter: saturate(1000%) hue-rotate(180deg) brightness(500%) contrast(900%); }
                75% { filter: saturate(1000%) hue-rotate(270deg) brightness(550%) contrast(1000%); }
                100% { filter: saturate(1000%) hue-rotate(360deg) brightness(600%) contrast(1100%); }
            }
        `;
        document.head.appendChild(estilos);
    }
}

// Manejar clics en botones
function handleButtonClick(event) {
    const button = event.target;
    const buttonText = button.textContent;
    
    // Reproducir sonido según el tipo de botón
    if (button.classList.contains('btn-numero')) {
        playSonidoNumeros();
        inputNumber(buttonText);
    } else if (button.classList.contains('btn-operador')) {
        playSonidoOperadores();
        inputOperator(buttonText);
    } else if (button.classList.contains('btn-funcion')) {
        playSonidoOperadores();
        inputFunction(buttonText);
    } else if (button.classList.contains('btn-igual')) {
        playSonidoOperadores();
        calculate();
    }
}

// Manejar clic en la imagen de cojone
function handleImagenClick() {
    playSonidoImagen();
    // Aplicar saturación extrema temporalmente
    const imagen = event.target;
    imagen.style.filter = 'saturate(1500%) hue-rotate(720deg) brightness(800%) contrast(1500%)';
    imagen.style.transform = 'scale(1.5) rotate(360deg)';
    
    // Restaurar después de 2 segundos
    setTimeout(() => {
        imagen.style.filter = '';
        imagen.style.transform = '';
    }, 2000);
}

// Función para reproducir sonido de números
function playSonidoNumeros() {
    audioNumeros.currentTime = 0;
    audioNumeros.play().catch(e => console.log('Error reproduciendo audio de números:', e));
}

// Función para reproducir sonido de operadores
function playSonidoOperadores() {
    audioOperadores.currentTime = 0;
    audioOperadores.play().catch(e => console.log('Error reproduciendo audio de operadores:', e));
}

// Función para reproducir sonido de la imagen
function playSonidoImagen() {
    audioImagen.currentTime = 0;
    audioImagen.play().catch(e => console.log('Error reproduciendo audio de la imagen:', e));
}

// Función para ingresar números
function inputNumber(num) {
    if (waitingForSecondOperand) {
        displayValue = num;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? num : displayValue + num;
    }
    updateDisplay();
}

// Función para ingresar operadores
function inputOperator(op) {
    const inputValue = parseFloat(displayValue);
    
    if (previousValue === null && !isNaN(inputValue)) {
        previousValue = inputValue;
    } else if (operator) {
        const result = calculate(false); // No reproducir sonido en operaciones intermedias
        displayValue = String(result);
        previousValue = result;
    }
    
    waitingForSecondOperand = true;
    operator = op;
    updateDisplay();
}

// Función para botones de función (DEL, C, %)
function inputFunction(func) {
    switch(func) {
        case 'C':
            clear();
            break;
        case 'DEL':
            deleteLastDigit();
            break;
        case '%':
            percentage();
            break;
    }
}

// Función para limpiar la calculadora
function clear() {
    displayValue = '0';
    previousValue = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

// Función para borrar el último dígito
function deleteLastDigit() {
    if (displayValue.length === 1) {
        displayValue = '0';
    } else {
        displayValue = displayValue.slice(0, -1);
    }
    updateDisplay();
}

// Función para calcular porcentaje
function percentage() {
    const currentValue = parseFloat(displayValue);
    if (!isNaN(currentValue)) {
        displayValue = String(currentValue / 100);
        updateDisplay();
    }
}

// Función principal de cálculo
function calculate(playSound = true) {
    const inputValue = parseFloat(displayValue);
    
    if (previousValue === null || operator === null) {
        return inputValue;
    }
    
    let result;
    
    switch(operator) {
        case '+':
            result = previousValue + inputValue;
            break;
        case '-':
            result = previousValue - inputValue;
            break;
        case '×':
            result = previousValue * inputValue;
            break;
        case '÷':
            if (inputValue === 0) {
                alert('No se puede dividir por cero');
                return previousValue;
            }
            result = previousValue / inputValue;
            break;
        default:
            return inputValue;
    }
    
    // Limpiar para la siguiente operación
    previousValue = null;
    operator = null;
    waitingForSecondOperand = false;
    
    // Mostrar resultado
    displayValue = String(result);
    updateDisplay();
    
    // Reproducir sonido de trompeta solo cuando se solicite
    if (playSound) {
        playSonidoOperadores();
    }
    
    return result;
}

// Función para actualizar la pantalla
function updateDisplay() {
    display.textContent = displayValue;
    
    // Mostrar la operación en curso
    if (operator && previousValue !== null) {
        operationDisplay.textContent = `${previousValue} ${operator}`;
    } else {
        operationDisplay.textContent = '';
    }
}

// Función para formatear números grandes
function formatNumber(num) {
    const stringNumber = num.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    
    let integerDisplay;
    if (isNaN(integerDigits)) {
        integerDisplay = '';
    } else {
        integerDisplay = integerDigits.toLocaleString('es-ES', {
            maximumFractionDigits: 0
        });
    }
    
    if (decimalDigits != null) {
        return `${integerDisplay}.${decimalDigits}`;
    } else {
        return integerDisplay;
    }
}
