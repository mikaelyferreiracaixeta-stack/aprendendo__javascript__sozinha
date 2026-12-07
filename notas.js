function verificarNota(nota) {
  if (nota >= 7) {
    return "Aprovado!";
  } else if (nota >= 5) {
    return "Recuperação.";
  } else {
    return "Reprovado.";
  }
}

// Essas 3 linhas precisam estar FORA das chaves da função:
let notaDigitada = prompt("Digite a nota do aluno:");
let resultado = verificarNota(notaDigitada);
alert(resultado);
