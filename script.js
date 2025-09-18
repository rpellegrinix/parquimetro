class Parquimetro {

  constructor() {
    this.tabelaPrecos = [
      {valor: 1.00, tempo: 30 },
      {valor: 1.75, tempo: 60 },
      {valor: 3.00, tempo: 120 }
    ];
    this.valorMaximo = 3.00;
    this.tempoMaximo = 120;
    this.tempoRestante = 0;
  }

  inserirValor(valor) {
    let precoEncontrado = null;

    for (let i = 0; i < this.tabelaPrecos.length; i++) {
      if (valor >= this.tabelaPrecos[i].valor) {
        if (!precoEncontrado || this.tabelaPrecos[i].valor > precoEncontrado.valor) {
          precoEncontrado = this.tabelaPrecos[i];
        }
      }
    }

  if (precoEncontrado) {
    let tempo = precoEncontrado.tempo;
    if (tempo > this.tempoMaximo) {
      tempo = this.tempoMaximo;
    } 
    this.tempoRestante = tempo;
    return tempo;
  }

  return 0;
}  

  calcularTroco(valorPago) {
    let precoEncontrado = null;

    for (let i =0; i < this.tabelaPrecos.length; i++) {
      if (valorPago >= this.tabelaPrecos[i].valor) {
        if (!precoEncontrado || this.tabelaPrecos[i].valor > precoEncontrado.valor) {
          precoEncontrado = this.tabelaPrecos[i];
        }
      }
    }

    if (precoEncontrado) {
      return parseFloat((valorPago - precoEncontrado.valor).toFixed(2));
    }
    return 0;

}
}

const parquimetro = new Parquimetro();


function calcular() {
  const inputValor = parseFloat(document.getElementById("valor").value);
  const resultadoTempo = document.getElementById("resultadoTempo");
  const resultadoTroco = document.getElementById("resultadoTroco");
  const mensagemErro = document.getElementById("mensagemErro");

  resultadoTempo.textContent = "";
  resultadoTroco.textContent = "";
  mensagemErro.textContent = "";

  if (isNaN(inputValor) || inputValor < 1) {
    mensagemErro.textContent = "Valor insuficiente. O mínimo é R$1,00.";
    return;
  } 

  const tempo = parquimetro.inserirValor(inputValor);

  if (tempo > 0) {
    resultadoTempo.textContent = `${tempo} minutos`;

    const troco = parquimetro.calcularTroco(inputValor);
    if (troco > 0) {
      resultadoTroco.textContent = `R$ ${troco}`;
    }
  } else {
    mensagemErro.textContent = "Valor inválido, tente novamente.";
  }
}



