function verificarIdade(idade) {
    if(idade >= 18){
            return " Maior de idade.";
    }

    else {
        return " Menor de idade.";
    }
}
let idadeDigitada = prompt("Qual é a sua idade?");
let resultado = verificarIdade(idadeDigitada);
alert(resultado);

