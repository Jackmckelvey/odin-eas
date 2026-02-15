const button = document.querySelector(".gridB");
const nodeP = document.querySelector(".gridScreen");

let oldSize = 16;

nodeP.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("gridS")) {
        e.target.classList.add("black");
    }
});

function buttonAlert(){
    newSize = prompt("Pick a grid size: # x #");
    console.log(newSize);
    gridCreation(newSize);
}

button.onclick = () => buttonAlert();

function gridCreation(size){

    let dimensions = 500/size;
    
    nodeP.replaceChildren();
    for (let i = 0; i < size * size; i++){
        const nodeC = document.createElement("div");
        nodeC.style.height = dimensions + "px";
        nodeC.style.width = dimensions + "px";
        nodeC.setAttribute("class", "gridS");
        nodeP.appendChild(nodeC);
        console.log("box added");
    }
    oldSize = size;
}

gridCreation(oldSize);

