const tela = document.getElementById('tela');
const botaoAumentar = document.getElementById('aumentar');
const botaoDiminuir = document.getElementById('diminuir');
const tamanhoEl = document.getElementById('tamanho');
const corEl = document.getElementById('cor');
const botaoLimpar = document.getElementById('limpar');

const ctx = tela.getContext('2d');

let tamanho = 10
let pressionado = false
corEl.value = 'black'
let cor = corEl.value
let x
let y

tela.addEventListener('mousedown', (e) => {
  pressionado = true
  x = e.offsetX
  y = e.offsetY
})

document.addEventListener('mouseup', () => {
  pressionado = false
  x = undefined
  y = undefined
})

tela.addEventListener('mousemove', (e) => {
  if (pressionado) {
    const x2 = e.offsetX
    const y2 = e.offsetY

    desenharCirculo(x2, y2)
    desenharLinha(x, y, x2, y2)

    x = x2
    y = y2
  }
})

function desenharCirculo(x, y) {
  ctx.beginPath()
  ctx.arc(x, y, tamanho, 0, Math.PI * 2)
  ctx.fillStyle = cor
  ctx.fill()
}

function desenharLinha(x1, y1, x2, y2) {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.strokeStyle = cor
  ctx.lineWidth = tamanho * 2
  ctx.stroke()
}

function atualizarTamanhoNaTela() {
  tamanhoEl.innerText = tamanho
}

botaoAumentar.addEventListener('click', () => {
  tamanho += 5
  if (tamanho > 50) tamanho = 50
  atualizarTamanhoNaTela()
})

botaoDiminuir.addEventListener('click', () => {
  tamanho -= 5
  if (tamanho < 5) tamanho = 5
  atualizarTamanhoNaTela()
})

corEl.addEventListener('change', (e) => cor = e.target.value)

botaoLimpar.addEventListener('click', () => {
  ctx.clearRect(0, 0, tela.width, tela.height)
})
