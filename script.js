let numeroAtual = "";
let numeroAnterior = "";
let operador = "";

function adicionarNumero(num) {
    numeroAtual += num;
    atualizarVisor();
}

function definirOperador(op) {
    if (numeroAtual === "") return;
    numeroAnterior = numeroAtual;
    numeroAtual = "";
    operador = op;
}

function calcular() {
    if (numeroAnterior === "" || numeroAtual === "") return;

    let n1 = parseFloat(numeroAnterior);
    let n2 = parseFloat(numeroAtual);
    let resultado;

    switch(operador) {
        case "+": resultado = n1 + n2; break;
        case "-": resultado = n1 - n2; break;
        case "*": resultado = n1 * n2; break;
        case "/":
            if (n2 === 0) {
                numeroAtual = "Erro";
                atualizarVisor();
                return;
            }
            resultado = n1 / n2;
            break;
        case "%": resultado = n1 % n2; break;
        case "**": resultado = n1 ** n2; break;
        default: return;
    }

    numeroAtual = resultado.toString();
    numeroAnterior = "";
    operador = "";
    atualizarVisor();
}

function limpar() {
    numeroAtual = "";
    numeroAnterior = "";
    operador = "";
    atualizarVisor();
}

function atualizarVisor() {
    document.getElementById("visor").value = numeroAtual;
}