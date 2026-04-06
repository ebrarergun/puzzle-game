let tiles = [];
let size = 3;
let first = null;
let finished = false;

function createPuzzle() {
    const puzzle = document.getElementById("puzzle");
    puzzle.innerHTML = "";
    tiles = [];
    first = null;
    finished = false;

    for (let i = 0; i < size * size; i++) {
        let tile = document.createElement("div");
        tile.className = "tile";

        let x = i % size;
        let y = Math.floor(i / size);

        tile.style.backgroundImage = "url('mcqueen.jpg')";
        tile.style.backgroundPosition = `-${x * 100}px -${y * 100}px`;
        tile.style.backgroundSize = "300px 300px";

        tile.dataset.correctIndex = i;
        tile.dataset.currentIndex = i;

        tile.addEventListener("click", () => handleClick(tile));

        tiles.push(tile);
        puzzle.appendChild(tile);
    }

    shuffle();
}

function handleClick(tile) {
    if (finished) return;

    if (!first) {
        first = tile;
        tile.style.border = "3px solid red";
    } else {
        let tempBg = first.style.backgroundPosition;
        let tempIndex = first.dataset.currentIndex;

        first.style.backgroundPosition = tile.style.backgroundPosition;
        first.dataset.currentIndex = tile.dataset.currentIndex;

        tile.style.backgroundPosition = tempBg;
        tile.dataset.currentIndex = tempIndex;

        first.style.border = "1px solid black";
        first = null;

        checkWin();
    }
}

function shuffle() {
    let pieceIndexes = [];
    for (let i = 0; i < size * size; i++) {
        pieceIndexes.push(i);
    }

    pieceIndexes.sort(() => Math.random() - 0.5);

    for (let i = 0; i < tiles.length; i++) {
        let piece = pieceIndexes[i];
        let x = piece % size;
        let y = Math.floor(piece / size);

        tiles[i].style.backgroundPosition = `-${x * 100}px -${y * 100}px`;
        tiles[i].dataset.currentIndex = piece;
    }

    if (isSolved()) {
        shuffle();
    }
}

function isSolved() {
    for (let i = 0; i < tiles.length; i++) {
        if (Number(tiles[i].dataset.currentIndex) !== i) {
            return false;
        }
    }
    return true;
}

function checkWin() {
    if (isSolved()) {
        finished = true;
        setTimeout(() => {
            alert("Aferin Ahmet Çınar, bombasın!");
        }, 150);
    }
}

window.onload = createPuzzle;