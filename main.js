
let gameboard = ["X", "X",  "X", "", "", "", "", "", ""];

let playerOne = {
    name: "Steve",
    marker: "X"
};
let playerTwo = {
    name: "Stephanie",
    marker: "O"
};
function Player(name, marker) {
    this.name = name;
    this.marker = marker;
}
console.log(gameboard)

function gameLogic(gameboard, playerOne, playerTwo) {
    let winningNumberCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7], 
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    function checkWin(player) {
        return winningNumberCombos.some(combo => 
            combo.every(index => gameboard[index] === player.marker) 
        );
    }
    if (checkWin(playerOne)) {
        console.log(`${playerOne.name} wins the game!`);
    } else if (checkWin(playerTwo)) {
        console.log(`${playerTwo.name} wins the game!`)
    } else {
        console.log("No winner")
    }
}
gameLogic(gameboard, playerOne, playerTwo);

const bodyDiv = document.querySelector(".bodyDiv");
let displayContainer = document.createElement("div");

displayContainer.style.width = "100px"
displayContainer.style.height = "200px"
displayContainer.style.backgroundColor = "red"

document.body.appendChild(displayContainer);

console.log(gameboard)

function creatingGrid(gameboard) {
    const gridContainer = document.getElementById("grid");

    let rowDiv;


    for (let i = 0; i < gameboard.length; i++) {
        if (i % 3 === 0 ) {
            rowDiv = document.createElement("div")
            rowDiv.classList.add("row");
            gridContainer.appendChild(rowDiv);
        }
        const cell = document.createElement("span");
        cell.textContent = gameboard[i];
        cell.classList.add("cell");

        rowDiv.appendChild(cell)
    }
}
creatingGrid(gameboard);