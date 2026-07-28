var titulo2 = document.querySelector("h2");
titulo2.textContent = "Clientes";

/*Acessando a tag td e buscando o valor do campo peso*/
let paciente = document.querySelector("#primeiro-paciente");
let tdPeso = paciente.querySelector(".info-peso");
let valorPeso = tdPeso.textContent;

/*Acessando a tag td da altura e buscando a altura*/ 
let tdAltura = paciente.querySelector(".info-altura");
let valorAltura = tdAltura.textContent;

/*Equação para cálculo do IMC*/ 
let imc = valorPeso / (valorAltura * valorAltura);
let pesoValido = true
let alturaValida = true

/*Adição do valor do IMC na tabela*/
let tdImc = paciente.querySelector('.info-imc');
tdImc.textContent = imc

/*Estrutra de verificação de peso e altura*/
if(valorPeso < 0 || valorPeso > 350){
    alert("Peso Inválido!");
}
if(valorAltura < 0 || valorAltura > 3.00){
    alert("Altura Inválida!");
    let alturaValida = false;
}

if(pesoValido && alturaValida){
    let tdImc = paciente.querySelector(".info-imc");
    tdImc.textContent = imc;
}


