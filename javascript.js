const container = document.querySelector('.container');
const button = document.querySelector('.button');

function generateRandomRGB () {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let rgb = `${r}, ${g}, ${b}`
    return rgb;
}
generateRandomRGB()

// Create 16 x 16 Box
function createCanvas(size) {
    for (i=0; i<size*size; i++) {
        // Build Brick
        let box = document.createElement('div');
        box.setAttribute("class", "gridBox")
        
        // Hover Effect
        box.addEventListener("mouseover", () => box.style.backgroundColor = `rgb(${generateRandomRGB()})`);
        // Put it in the container
        container.appendChild(box);
        container.style.width =`${16 * size}px`
    }
}

function resizeCanvas() {
    // Prompt pop up
    let userNumber = prompt("Enter Number")
    // Clean the canvas
    while(container.firstChild) {
        container.removeChild(container.lastChild)
    }
    
    createCanvas(userNumber)
}
// When button is clicked, Prompt appears
button.addEventListener("click", resizeCanvas)
createCanvas(16);