
// lights
// stores light coordinates & their light interval
let lights = [] // [x, y, interval, activeTime, active] [0,1,2,3,4]
let lightInterval = [250, 2000] // [min, max]

// size
let x = 25
let y = 25
let lightSize = 20

let avrgTimeVal = 0
let avrgTime = 0

// init
function setup() {
    createCanvas(y * lightSize, x * lightSize)
    background(0)
}

// loop
async function draw() {
    noStroke()
    let time = millis()

    for (let e of lights) {
        if (e[4] == null) e[4] = true // makes it active, if null
        if (!e[3]) e[3] = time // gives it the current start time

        if (time - e[3] >= e[2]) {
            e[4] = !e[4]
            e[3] = time
        }

        if (e[4]) {
            fill(255, 255, 255)
            ellipse(e[0] * lightSize, e[1] * lightSize, lightSize, lightSize)

        } else {
            fill(0, 0, 0)
            ellipse(e[0] * lightSize, e[1] * lightSize, lightSize + 0.5, lightSize + 0.5) 
        }

        if (e[2] > avrgTime) {
            e[2] -= (e[2] - avrgTime)
        } else if (e[2] < avrgTime) {
            e[2] += (avrgTime - e[2])
        }
    }
}

// click
function mouseClicked() {
    let mx = Math.floor(mouseX / lightSize)
    let my = Math.floor(mouseY / lightSize)

    if (mx >= 0 && mx < y && my >= 0 && my < x) {
        if (lights.find(e => e[0] == mx && e[1] == my)) return

        let random = Math.floor(Math.random() * (lightInterval[1] - lightInterval[0] + 1)) + lightInterval[0]
        lights.push([mx, my, random, false])

        avrgTimeVal += random
        avrgTime = avrgTimeVal / lights.length
    }
}

// keyboard
function keyPressed() {
    if (key == 's') {
        for (let e of lights) {
            e[4] = false
            e[3] = millis()
            e[2] = 1000
        }
    }
}

// HELPER FUNCTIONS
function higherOrLower(val1, val2) {
    if (val1 >= val2) {
        return true
    } else {
        return false
    }
}