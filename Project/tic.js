let allCells = document.querySelectorAll(".child");

// console.log(allCells);
for (let cell of allCells) {
  // console.log(cell,"cell");

  cell.addEventListener(
    "click",
    (e) => {
      handleClick(e);
    },
    { once: true },
  );
}

let circleTurn = true;

function handleClick(e) {
  // console.log(e.target);

  let turn = circleTurn ? "O" : "X";
  e.target.innerHTML = turn;

  if (checkWinner(turn)) {
    document.querySelector(".winner").classList.add("show");
    document.querySelector(".winner-message").innerHTML =
      `${turn} won the game`;
  } else if (checkDraw()) {
    document.querySelector(".winner").classList.add("show");
    document.querySelector(".winner-message").innerHTML = `Game-Draw`;
  } else {
    circleTurn = !circleTurn;
  }
}

let winCondition = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(turn) {
  return winCondition.some((innerArray) => {
    return innerArray.every((cellIndex) => {
      console.log(cellIndex);

      return allCells[cellIndex].innerHTML == turn;
    });
  });
}

let cells = [];

for (let cell of allCells) {
  cells.push(cell);
}

function checkDraw() {
  return cells.every((el) => {
    return el.innerHTML == "X" || el.innerHTML == "O";
  });
}

document.querySelector("#restart").addEventListener("click", () => {
  window.location.reload();
});
