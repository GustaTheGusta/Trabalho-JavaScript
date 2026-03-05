
function calcularIMC() {

    let valorPeso = document.getElementById("Peso").value;
    let valorAltura = document.getElementById("Altura").value;

    let resultadoIMC = valorPeso / (valorAltura * valorAltura);
    
    // Fiz uma leve pesquisa para entender como limitar a 2 casas decimais (máximo 4 caracteres: ex: "23.45")
    resultadoIMC = parseFloat(resultadoIMC.toFixed(2));

    document.getElementById("imcvalor").textContent = "IMC: " + resultadoIMC;

    // Classificação do IMC (Utilizei codigos de If Else, codigos que eu ja tinha visto antes na linguagem de C#. Espero não descumprir nenhuma regra)
    let classificacao = "";
    if (resultadoIMC < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (resultadoIMC > 25) {
        classificacao = "Acima do peso";
    } else {
        classificacao = "Peso normal";
    }

    document.getElementById("classificacao").textContent = "Classificação: " + classificacao;

}