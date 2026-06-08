// ============================================================
//  CALCULADORA - LÓGICA DE PROGRAMAÇÃO
// ============================================================
//  Este arquivo é o "cérebro" da calculadora.
//  Ele guarda o que foi digitado e faz as contas.
//
//  PROFESSOR: este é o arquivo que você pode remover para
//  que os alunos criem a lógica por conta própria.
// ============================================================


// "Variável" é uma caixinha onde guardamos uma informação.
// Aqui guardamos tudo o que aparece no visor da calculadora.
// Começa com "0" porque é o que mostramos no início.
let textoDoVisor = "0";


// Pegamos o elemento HTML do visor para conseguir mudar o que ele mostra.
let visor = document.getElementById("visor");


// ------------------------------------------------------------
//  FUNÇÃO: digitar
//  É chamada toda vez que clicamos em um número ou operador.
//  Recebe o "valor" do botão (ex: "7", "+", "9").
// ------------------------------------------------------------
function digitar(valor) {
    // Se o visor está mostrando só "0", substituímos pelo número clicado.
    // Assim não fica "07", e sim "7".
    if (textoDoVisor === "0") {
        textoDoVisor = valor;
    } else {
        // Caso contrário, juntamos (concatenamos) o novo valor ao que já existe.
        textoDoVisor = textoDoVisor + valor;
    }

    // Atualizamos o visor para mostrar o texto novo.
    atualizarVisor();
}


// ------------------------------------------------------------
//  FUNÇÃO: limpar
//  Apaga tudo e volta para o "0". (Botão C)
// ------------------------------------------------------------
function limpar() {
    textoDoVisor = "0";
    atualizarVisor();
}


// ------------------------------------------------------------
//  FUNÇÃO: apagar
//  Apaga apenas o último caractere digitado. (Botão ←)
// ------------------------------------------------------------
function apagar() {
    // Se sobrou só 1 caractere, voltamos para "0".
    if (textoDoVisor.length === 1) {
        textoDoVisor = "0";
    } else {
        // slice(0, -1) significa "pegue tudo, menos o último caractere".
        textoDoVisor = textoDoVisor.slice(0, -1);
    }

    atualizarVisor();
}


// ------------------------------------------------------------
//  FUNÇÃO: calcular
//  Faz a conta que está no visor. (Botão =)
// ------------------------------------------------------------
function calcular() {
    // Usamos "try" e "catch" para tratar erros.
    // Se a conta estiver errada (ex: "5++2"), mostramos "Erro".
    try {
        // eval() lê o texto e calcula a conta matemática.
        let resultado = eval(textoDoVisor);

        // Guardamos o resultado (transformado em texto) no visor.
        textoDoVisor = String(resultado);
    } catch (erro) {
        textoDoVisor = "Erro";
    }

    atualizarVisor();
}


// ------------------------------------------------------------
//  FUNÇÃO: atualizarVisor
//  Mostra na tela o que está guardado na variável.
// ------------------------------------------------------------
function atualizarVisor() {
    visor.textContent = textoDoVisor;
}
