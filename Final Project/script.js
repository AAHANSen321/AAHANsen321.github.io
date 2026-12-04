const phoneNumber = document.querySelector('#phone-display');
const undoNumber = document.querySelector('#undo-btn');
const note = document.querySelector('#status');
const board = document.querySelectorAll('#game-board .hole');
const buttons = [];
const phoneNumberLength = 10;
const cooldown = 2000;
const roundTime = 1000;
const clickTime = 180;

let number = '';
let newRoundTimer;
let hideTimer;

const clickTimer = [];

for (let i = 0; i < board.length; i++) {
    buttons[i] = board[i].querySelector('.digit');
    buttons[i].addEventListener('click',function () {
            hitNumbers[i];
    });
}

function numberLayout() {
    let text = number;
    while(text.length <phoneNumberLength) {
        text = text + '_';
    }

phoneNumber.value = '(' + text.slice(0, 3) + ')' +
text.slice(3,6) + '-' + text.slice(6);

if (number.length === 0) {
    undoNumber.disabled = true;
} else {
    undoNumber.disabled = false;
}
if (number.length === phoneNumberLength){
phoneNumber.classicList.remove('is-complete');
note.textContent = 'Number added! please use Undo if you want to remove the last digit.';
} else{
    phoneNumber.classList.remove('is-complete');
    note.textContent = 'Whack a digit!' + number.length +
    ' of ' + phoneNumberLength + 'digits entered.';

 }
}

function numberHole(i) {
    clearTimeout(clickTimer[i]);
    board[i].classList.remove('is-up', 'is-whacked');
    buttons[i].disabled = true;
}


function hideNumbers(){
    clearTimeout(hideTimer);

    for (let i = 0; i < board.length; i++){

    }
}

function beginRound() {
    clearTimeout(newRoundTimer);
    hideNumbers();
    if (number.length === phoneNumberLength){
       return;
    }

    const freeSpot = [];
    const freeNumbers = [0,1,2,3,4,5,6,7,8,9]

    for (let i = 0; i < board,length; i++){
        
    }
}