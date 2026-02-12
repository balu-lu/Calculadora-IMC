function calcularIMC() {
    // Entrada de dados
    let valorPeso = document.getElementById("peso").value;
    let valorAltura = document.getElementById("altura").value;
    
    // Processamento
    let valorIMC = valorPeso / (valorAltura * valorAltura);
    
    document.getElementById("resultado").textContent = "Valor IMC: " + valorIMC;

    if (valorIMC < 18.5) {
        document.getElementById("classificação").textContent = "Classificação IMC - Abaixo do peso";
    } else if (valorIMC > 18.5 && valorIMC <= 24.9) {
        document.getElementById("classificação").textContent = "Classificação IMC - Peso normal";
    } else if (valorIMC > 25 && valorIMC <= 29.9) {
        document.getElementById("classificação").textContent = "Classificação IMC - Sobrepeso (Pré-obesidade)";
    } else if (valorIMC > 30 && valorIMC <= 34.9) {
        document.getElementById("classificação").textContent = "Classificação IMC - Obesidade Grau I";
    } else if (valorIMC > 35 && valorIMC <= 39.9) {
        document.getElementById("classificação").textContent = "Classificação IMC - Obesidade Grau II";
    } else if (valorIMC >= 40) {
        document.getElementById("classificação").textContent = "Classificação IMC - Obesidade Grau III (Mórbida/Grave)";
    };
    
    // Saída
}