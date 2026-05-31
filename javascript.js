const container = document.querySelector('.container');
const button = document.querySelector('.button');


// Create 16 x 16 Box
for (i=0; i<256; i++) {
    // Build Brick
    let box = document.createElement('div');
    box.setAttribute("class", "gridBox")
    
    // Hover Effect
    box.addEventListener("mouseover", () => box.style.backgroundColor = 'black');
    // Put it in the container
    container.appendChild(box);
}

function resizeCanvas() {
    // Prompt pop up
    let userNumber = prompt("Enter Number")
    // Clean the canvas
    while(container.firstChild) {
        container.removeChild(container.lastChild)
    }
}
// When button is clicked, Prompt appears
button.addEventListener("click", resizeCanvas)