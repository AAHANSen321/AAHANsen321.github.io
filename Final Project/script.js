const phoneNumber = document.querySelector('#phone-display');
const undoNumber = document.querySelector('#undo-btn');
const note = document.querySelector('#status');
const board = document.querySelectorAll('#game-board .hole');
const submitnumber = document.querySelector('#submit-btn')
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


// The phone number starts as _________. When the user clicks a number,
// it is added to the phone number. So it shows 4_______ when the user clicks 4,
// then 49_______ when the user clicks 9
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
    submitnumber.disabled = true;

 }
}

// If the player can't click the number within 1 second, the number goes back into its hole.
// If the player clicks it, it is added to the phone number.
// If the player clicks a number by mistake, the undo button deletes the last number.

function numberHole(i) {
    clearTimeout(clickTimer[i]);
    board[i].classList.remove('is-up', 'is-whacked');
    buttons[i].disabled = true;
    buttons[i].tabIndex = -1;
    buttons[1].setAttribute('aria-hidden', 'true');
}

// When the timer is up all the numbers will go down

function hideNumbers(){
    clearTimeout(hideTimer);

    for (let i = 0; i < board.length; i++){

    }
}

// Clears the last round when it ends, then starts a new round.
function beginRound() {
    clearTimeout(newRoundTimer);
    hideNumbers();
    if (number.length === phoneNumberLength){
       return;
    }

    const freeSpot = [];
    const freeNumbers = [0,1,2,3,4,5,6,7,8,9];

    for (let i = 0; i < board,length; i++){
        freeSpot.push(i);
    }
    rounded = performance.now() + roundTime;

    for (let count = 0; count < 3; count++) {
        let position = Math.floor(Math.random() * freeNumbers.length);
        let hole = freespot[position];
        freespot.splice(position, 1);
        position = Math.floor(Math.random() * freenumbers.length);
        let digit = freenumbers[position];
        freenumbers.splice[position, 1];
        buttons[hole].textContent = String(digit);
        buttons[hole].dataset.digit = String(digit);
        buttons[hole].disabled = false;
        buttons[hole].tabIndex = 0;
        buttons[hole].removeAttribute('aria-hidden');
        board[hole].removeAttribute('aria-hidden');
        board[hole].classList.add('is-up');

    }
    hideTimer = setTimeout(hideNumbers,roundtime);
    newroundtimer = setTimeout(beginround, cooldown);
}