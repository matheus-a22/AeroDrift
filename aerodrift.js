const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")
const width = 515; const height = 485;

const carro = new Image()
carro.src = "./imgs/carro.webp"

carro.onload = () => {
    ctx.drawImage(carro, 200, 200, 100, 100)
}