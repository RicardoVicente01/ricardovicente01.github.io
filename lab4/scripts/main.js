//Variáveis
const passar = document.querySelector("#passar")
const pintar = document.querySelector("#pintar")
const botoes = document.querySelectorAll("button[data-cor]")
const escrever = document.querySelector("#escrever")
const inputCor = document.querySelector("#cor")
const botaoSubmeter = document.querySelector("#submeter")
const botaoConta = document.querySelector("#conta")
const contadorTexto = document.querySelector("span")
const fundoPagina = document.body
const textoInicialPassar = passar.textContent
const coresEscrita = ["red", "yellow", "pink", "blue", "gray"]
let posicaoCor = 0
let contador = 0

//Event handler
function aoPassar() {
  passar.textContent = passar.dataset.textoHover
}

function aoSair() {
  passar.textContent = textoInicialPassar
}

function pintarTexto(botao) {
  pintar.style.color = botao.dataset.cor
}

function mudarCorEscrita() {
escrever.style.backgroundColor = coresEscrita[posicaoCor]
  posicaoCor = posicaoCor + 1
  if (posicaoCor === 5) {
    posicaoCor = 0
  }
}

function mudarFundo() {
  fundoPagina.style.backgroundColor = inputCor.value
}

function contar() {
  contador++
  contadorTexto.textContent = contador
}

//Event listener
passar.onmouseover = aoPassar
passar.onmouseout = aoSair
escrever.onkeyup = mudarCorEscrita
botaoSubmeter.onclick = mudarFundo
botaoConta.onclick = contar

botoes.forEach(botao => {
  botao.onclick = () => {
    pintarTexto(botao)
  }
})
