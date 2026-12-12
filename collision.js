
let canvas = document.getElementById("mycanvas")
canvas.height = innerHeight
canvas.width = innerWidth
const ctx = canvas.getContext("2d")
let posX = 100
let posY = 100
let velX = 23
let velY = -10
let radius = 50
let dampening = 1.3
let friction = 1.1
ctx.strokeStyle = "red"
ctx.fillStyle = "red"

function drawcircle(x, y, radius) {
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, 2 * Math.PI)
    ctx.fill()
}

function gravity() {
    velY += ((9.81 * 2) / 60)
}

function move() {
    posX += velX
    posY += velY
}

function collision() {
    console.log(innerWidth, innerHeight, posX, posY)
    if ((posX <= 0 + radius && velX < 0) || (posX >= innerWidth - radius && velX > 0)) {
        velX = (velX * -1) / dampening
        velY = velY / friction
        console.log("correct")
    }
    if ((posY <= 0 + radius && velY < 0) || (posY >= innerHeight - radius && velY > 0)) {
        velY = (velY * -1) / dampening
        velX = velX / friction
        console.log("correct")
    }

}

function rollingStabillity() {
    if (posY < 0 + radius) {
        posY = 0 + radius
    }
    else if (posY > innerHeight - radius) {
        posY = innerHeight - radius
    }

    if (posX < 0 + radius) {
        posX = 0 + radius
    }
    else if (posX > innerWidth - radius) {
        posX = innerWidth - radius
    }
}

function run() {
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    gravity()
    move()
    rollingStabillity()
    collision()
    drawcircle(posX, posY, radius)
    requestAnimationFrame(run)
}

requestAnimationFrame(run)