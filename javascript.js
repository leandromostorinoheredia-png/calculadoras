// ============================================
// ARCHIVO: index.html
// ============================================
/*
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora JavaScript</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="calculadora">
        <div class="display">
            <div class="operacion-anterior" id="operacionAnterior"></div>
            <div class="operacion-actual" id="operacionActual">0</div>
        </div>
        
        <div class="botones">
            <button class="clear" data-accion="clear">C</button>
            <button class="funcion" data-accion="borrar">⌫</button>
            <button class="funcion" data-accion="signo">±</button>
            <button class="operador" data-operador="dividir">÷</button>
            
            <button class="numero" data-numero="7">7</button>
            <button class="numero" data-numero="8">8</button>
            <button class="numero" data-numero="9">9</button>
            <button class="operador" data-operador="multiplicar">×</button>
            
            <button class="numero" data-numero="4">4</button>
            <button class="numero" data-numero="5">5</button>
            <button class="numero" data-numero="6">6</button>
            <button class="operador" data-operador="restar">-</button>
            
            <button class="numero" data-numero="1">1</button>
            <button class="numero" data-numero="2">2</button>
            <button class="numero" data-numero="3">3</button>
            <button class="operador" data-operador="sumar">+</button>
            
            <button class="numero cero" data-numero="0">0</button>
            <button class="numero" data-numero=".">.</button>
            <button class="igual" data-accion="igual">=</button>
        </div>
    </div>

    <script src="calculadora.js"></script>
</body>
</html>
*/

// ============================================
// ARCHIVO: style.css
// ============================================
/*
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
}

.calculadora {
    background: rgba(20, 20, 20, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 25px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    width: 100%;
    max-width: 360px;
    animation: aparecer 0.5s ease;
}

@keyframes aparecer {
    from {
        opacity: 0;
        transform: scale(0.9);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.display {
    background: rgba(35, 35, 35, 0.9);
    border-radius: 15px;
    padding: 25px 20px;
    margin-bottom: 20px;
    text-align: right;
    box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.3);
    min-height: 120px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

.operacion-anterior {
    color: rgba(255, 255, 255, 0.5);
    font-size: 18px;
    min-height: 25px;
    margin-bottom: 5px;
    word-wrap: break-word;
}

.operacion-actual {
    color: #fff;
    font-size: 42px;
    font-weight: 700;
    word-wrap: break-word;
    word-break: break-all;
    min-height: 50px;
}

.botones {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

button {
    padding: 22px;
    font-size: 22px;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-weight: 600;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
}

button:active {
    transform: translateY(0);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.numero {
    background: linear-gradient(135deg, #4a4a4a 0%, #3a3a3a 100%);
    color: #fff;
}

.numero:hover {
    background: linear-gradient(135deg, #5a5a5a 0%, #4a4a4a 100%);
}

.operador {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
    color: #fff;
}

.operador:hover {
    background: linear-gradient(135deg, #ff7b7b 0%, #fe6a7f 100%);
}

.igual {
    background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
    color: #fff;
    grid-column: span 2;
}

.igual:hover {
    background: linear-gradient(135deg, #5eddd4 0%, #54b09d 100%);
}

.funcion {
    background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
    color: #fff;
}

.funcion:hover {
    background: linear-gradient(135deg, #b2abfe 0%, #7c6cf7 100%);
}

.clear {
    background: linear-gradient(135deg, #fdcb6e 0%, #e17055 100%);
    color: #fff;
}

.clear:hover {
    background: linear-gradient(135deg, #ffdb7e 0%, #f18065 100%);
}

.cero {
    grid-column: span 2;
}

@media (max-width: 400px) {
    .calculadora {
        padding: 20px;
    }
    button {
        padding: 18px;
        font-size: 20px;
    }
    .operacion-actual {
        font-size: 36px;
    }
}
*/

// ============================================
// ARCHIVO: calculadora.js
// ============================================

class Calculadora {
    constructor() {
        this.operacionActual = '0';
        this.operacionAnterior = '';
        this.operador = null;
        this.debeResetear = false;
        
        this.displayActual = document.getElementById('operacionActual');
        this.displayAnterior = document.getElementById('operacionAnterior');
        
        this.inicializarEventos();
        this.actualizarDisplay();
    }

    inicializarEventos() {
        // Eventos para números
        document.querySelectorAll('[data-numero]').forEach(boton => {
            boton.addEventListener('click', () => {
                this.agregarNumero(boton.dataset.numero);
            });
        });

        // Eventos para operadores
        document.querySelectorAll('[data-operador]').forEach(boton => {
            boton.addEventListener('click', () => {
                this.seleccionarOperador(boton.dataset.operador);
            });
        });

        // Eventos para acciones
        document.querySelectorAll('[data-accion]').forEach(boton => {
            boton.addEventListener('click', () => {
                this.ejecutarAccion(boton.dataset.accion);
            });
        });

        // Soporte de teclado
        document.addEventListener('keydown', (e) => this.manejarTeclado(e));
    }

    agregarNumero(numero) {
        if (this.debeResetear) {
            this.operacionActual = '0';
            this.debeResetear = false;
        }

        // Validar punto decimal
        if (numero === '.' && this.operacionActual.includes('.')) return;

        // Reemplazar 0 inicial
        if (this.operacionActual === '0' && numero !== '.') {
            this.operacionActual = numero;
        } else {
            this.operacionActual += numero;
        }

        this.actualizarDisplay();
    }

    seleccionarOperador(tipo) {
        if (this.operador !== null && !this.debeResetear) {
            this.calcular();
        }

        this.operador = tipo;
        this.operacionAnterior = `${this.operacionActual} ${this.obtenerSimboloOperador(tipo)}`;
        this.debeResetear = true;
        this.actualizarDisplay();
    }

    obtenerSimboloOperador(tipo) {
        const simbolos = {
            'sumar': '+',
            'restar': '-',
            'multiplicar': '×',
            'dividir': '÷'
        };
        return simbolos[tipo] || '';
    }

    calcular() {
        if (this.operador === null || this.debeResetear) return;

        const anterior = parseFloat(this.operacionAnterior);
        const actual = parseFloat(this.operacionActual);
        
        if (isNaN(anterior) || isNaN(actual)) return;

        let resultado;

        switch (this.operador) {
            case 'sumar':
                resultado = anterior + actual;
                break;
            case 'restar':
                resultado = anterior - actual;
                break;
            case 'multiplicar':
                resultado = anterior * actual;
                break;
            case 'dividir':
                if (actual === 0) {
                    this.mostrarError('No se puede dividir por cero');
                    return;
                }
                resultado = anterior / actual;
                break;
            default:
                return;
        }

        // Redondear a 10 decimales para evitar errores de punto flotante
        resultado = Math.round(resultado * 10000000000) / 10000000000;
        
        this.operacionActual = resultado.toString();
        this.operacionAnterior = '';
        this.operador = null;
        this.debeResetear = true;
        this.actualizarDisplay();
    }

    ejecutarAccion(accion) {
        switch (accion) {
            case 'clear':
                this.limpiarTodo();
                break;
            case 'borrar':
                this.borrarUltimo();
                break;
            case 'signo':
                this.cambiarSigno();
                break;
            case 'igual':
                this.calcular();
                break;
        }
    }

    limpiarTodo() {
        this.operacionActual = '0';
        this.operacionAnterior = '';
        this.operador = null;
        this.debeResetear = false;
        this.actualizarDisplay();
    }

    borrarUltimo() {
        if (this.operacionActual.length > 1) {
            this.operacionActual = this.operacionActual.slice(0, -1);
        } else {
            this.operacionActual = '0';
        }
        this.actualizarDisplay();
    }

    cambiarSigno() {
        if (this.operacionActual === '0') return;
        
        if (this.operacionActual.startsWith('-')) {
            this.operacionActual = this.operacionActual.slice(1);
        } else {
            this.operacionActual = '-' + this.operacionActual;
        }
        
        this.actualizarDisplay();
    }

    mostrarError(mensaje) {
        this.operacionActual = 'Error';
        this.operacionAnterior = mensaje;
        this.operador = null;
        this.debeResetear = true;
        this.actualizarDisplay();
        
        setTimeout(() => {
            this.limpiarTodo();
        }, 2000);
    }

    actualizarDisplay() {
        this.displayActual.textContent = this.operacionActual;
        this.displayAnterior.textContent = this.operacionAnterior;
    }

    manejarTeclado(e) {
        // Números
        if (e.key >= '0' && e.key <= '9') {
            this.agregarNumero(e.key);
        }
        
        // Punto decimal
        if (e.key === '.' || e.key === ',') {
            this.agregarNumero('.');
        }
        
        // Operadores
        if (e.key === '+') this.seleccionarOperador('sumar');
        if (e.key === '-') this.seleccionarOperador('restar');
        if (e.key === '*') this.seleccionarOperador('multiplicar');
        if (e.key === '/') {
            e.preventDefault();
            this.seleccionarOperador('dividir');
        }
        
        // Acciones
        if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.calcular();
        }
        if (e.key === 'Escape') this.limpiarTodo();
        if (e.key === 'Backspace') this.borrarUltimo();
    }
}

// Inicializar la calculadora cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new Calculadora();
    console.log('✅ Calculadora inicializada correctamente');
});