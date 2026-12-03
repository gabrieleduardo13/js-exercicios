
const temperaturas = [28,31,25,33,30,27,36]


let media = 0;
let soma = 0;
let quantidadeDias = 0;
let maiorTemperatura = temperaturas[0];
let menorTemperatura = temperaturas[0];

for (let i = 0; i < temperaturas.length; i++) {
    soma = soma + temperaturas[i]; // ou soma += temperaturas[i];

    if (temperaturas[i] > 30) {
        quantidadeDias = quantidadeDias + 1
    }
    if (temperaturas[i] > maiorTemperatura) {
        maiorTemperatura = temperaturas[i];
    }
    if (temperaturas[i] < menorTemperatura) {
        menorTemperatura = temperaturas[i];
    }

}
media = soma / temperaturas.length;

// lert("Media : " + media);
// alert("Dias com temperatura acima de 30 graus: " + quantidadeDias);
// alert("Maior temperatura: " + maiorTemperatura);
// alert("Menor temperatura: " + menorTemperatura);


alert (
    `Relatorio da semana: 
      Media da semana: ${media.toFixed(2)}
      Dias com temperatura acima de 30 graus: ${quantidadeDias}
      Maior temperatura: ${maiorTemperatura}
      Menor temperatura: ${menorTemperatura}
      `);