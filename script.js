let x1 = document.querySelector('#x1');
let z1 = document.querySelector('#z1');
let boxes = document.querySelectorAll('.boxs');
let dispaly = document.querySelector('.dispaly');
let reset = document.querySelector('#reset');

let currentPlayer;
let winnerFound = false;

x1.addEventListener('click', () => {
 currentPlayer = 'X';
 dispaly.innerText = "Player X Turn";
});

z1.addEventListener('click', () => {
 currentPlayer = '0';
 dispaly.innerText = "Player 0 Turn";
});

for (let i = 0; i < boxes.length; i++) {
 boxes[i].addEventListener('click', () => {
  if (boxes[i].innerText == '' && !winnerFound) {
   if (currentPlayer == undefined) {
    alert("You must click X or 0 Button first!");
    currentPlayer = ' ';
   }

   boxes[i].innerText = currentPlayer;


   if (win()) {
    dispaly.innerText = `${currentPlayer} Player WINS!!`;
    winnerFound = true;
    return;
   }


   if (draw()) {
    dispaly.innerText = "DRAW GAME!";
    alert("DRAW GAME!");
    return;
   }


   if (currentPlayer === 'X') {
    currentPlayer = '0';
    dispaly.innerText = "Player 0 Turn";
   } else {
    currentPlayer = 'X';
    dispaly.innerText = "Player X Turn";
   }
  }
 });
}

function win() {
 let winCondition = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
 ];

 for (let i = 0; i < winCondition.length; i++) {
  let [a, b, c] = winCondition[i];
  let c1 = boxes[a].innerText;
  let c2 = boxes[b].innerText;
  let c3 = boxes[c].innerText;

  if (c1 !== '' && c1 === c2 && c1 === c3) {

   boxes[a].style.background = '#4CAF50';
   boxes[b].style.background = '#4CAF50';
   boxes[c].style.background = '#4CAF50';
   return true;
  }
 }
 return false;
}

function draw() {
 for (let i = 0; i < boxes.length; i++) {
  if (boxes[i].innerText === '') {
   return false;
  }
 }
 return true;
}

reset.addEventListener('click', () => {
 for (let i = 0; i < boxes.length; i++) {
  boxes[i].innerText = '';
  boxes[i].style.background = '';
 }
 currentPlayer = undefined;
 winnerFound = false;
 dispaly.innerText = "Click X or 0 to Start!";
});

