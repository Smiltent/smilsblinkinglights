
// lights
// stores light coordinates & their light interval
let lights = [] // [x, y, time, phase, active] [0,1,2,3,4]
let delay = 700 // the delay for each light

// size
let x = 25
let y = 25
let lightSize = 20

let influence = 0.02 // how quickly trhe lights try and sync (anything above 0.1 is instant)

// init
function setup() {
    createCanvas(y * lightSize, x * lightSize)
    background(0)
}

// loop
async function draw() {
    noStroke()
    var time = millis()

    for (let e of lights) {
        let phase = ((time - e[2]) % delay) / delay

        // activation
        if (phase < 0.5) {
            e[4] = true
        } else {
            e[4] = false
        }

        if (e[4]) {
            // on
            fill(255, 255, 255)
            ellipse(e[0] * lightSize, e[1] * lightSize, lightSize, lightSize)
        } else {
            // off
            fill(0, 0, 0)
            ellipse(e[0] * lightSize, e[1] * lightSize, lightSize + 0.5, lightSize + 0.5) 
        }
    }

    if (lights.length > 1) {
        let phases = lights.map(e => ((time - e[2]) % delay) / delay)
        let avrgPhase = phases.reduce((a, b) => a + b, 0) / phases.length

        for (let i = 0; i < lights.length; i++) {
            let e = lights[i]
            let phase = phases[i]
            let diff = avrgPhase - phase // difference between average and current

            // handle wrap-arroundd
            if (diff > 0.5) diff -= 1
            if (diff < -0.5) diff += 1

            // adjust
            e[2] -= diff * influence * delay
        }
    }
}

// click
function mouseClicked() {
    let mx = Math.floor(mouseX / lightSize)
    let my = Math.floor(mouseY / lightSize)

    // makes sure that there arent 2 lights in the same area
    if (mx >= 0 && mx < y && my >= 0 && my < x) {
        if (lights.find(e => e[0] == mx && e[1] == my)) return

        lights.push([mx, my, millis() - random(delay), 0, true, ])
    }
}