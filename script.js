function adicionar(valor) {
    document.getElementById("display").value += valor;
}

function limpar() {
    document.getElementById("display").value = "";
}

function calcular() {
    let expressao = document.getElementById("display").value;

    try {
        let resultado = eval(expressao);
        document.getElementById("display").value = resultado;
    } catch {
        document.getElementById("display").value = "Erro";
    }
}