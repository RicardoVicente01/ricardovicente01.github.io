//Variáveis
const passar = document.querySelector("#passar")
const pintar = document.querySelector("#pintar")
const botoesCor = document.querySelectorAll("button.color")
const escrever = document.querySelector("#escrever")
const selecionarCor = document.querySelector("#selecionarCor")
const direcaoFlex = document.querySelector("#direcaoFlex")
const contentorFlex = document.querySelector("#contentorFlex")
const botaoConta = document.querySelector("#conta")
const contadorTexto = document.querySelector("span")
const formularioDados = document.querySelector("#formularioDados")
const inputNome = document.querySelector("#nome")
const inputIdade = document.querySelector("#idade")
const resultadoDados = document.querySelector("#resultadoDados")
const contadorAutomatico = document.querySelector("#contadorAutomatico")
const fundoPagina = document.body
const textoInicialPassar = passar.textContent
const coresEscrita = ["red", "yellow", "pink", "blue", "gray"]

let posicaoCor = 0
let contador = 0
let segundos = 0

//Event handler
function aoPassar() {
  passar.textContent = passar.dataset.textoHover
}

function aoSair() {
  passar.textContent = textoInicialPassar
}

function pintarTexto(botao) {
  pintar.style.color = botao.dataset.color
}

function mudarCorEscrita() {
  escrever.style.backgroundColor = coresEscrita[posicaoCor]
  posicaoCor = posicaoCor + 1
  if (posicaoCor === 5) {
    posicaoCor = 0
  }
}

function mudarFundoSelecao() {
  fundoPagina.style.backgroundColor = this.value
}

function alterarDirecaoFlex() {
  contentorFlex.style.flexDirection = this.value
}

function contar() {
  contador++
  contadorTexto.textContent = contador
}

function submeterDados(e) {
  e.preventDefault()
  resultadoDados.textContent = `Olá, ${inputNome.value} tem ${inputIdade.value}!`
}

function atualizarContadorAutomatico() {
  segundos++
  contadorAutomatico.textContent = segundos
}

//Event listener
passar.onmouseover = aoPassar
passar.onmouseout = aoSair
escrever.onkeyup = mudarCorEscrita
selecionarCor.onchange = mudarFundoSelecao
direcaoFlex.onchange = alterarDirecaoFlex
botaoConta.onclick = contar
formularioDados.onsubmit = submeterDados

botoesCor.forEach(botao => {
  botao.onclick = () => {
    pintarTexto(botao)
  }
})

setInterval(atualizarContadorAutomatico, 1000)
