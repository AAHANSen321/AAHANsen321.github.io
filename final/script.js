const phoneNumber = document.querySelector('#phone-display');
const undoNumber = document.querySelector('#undo-btn');
const note = document.querySelector('#status');
const board = document.querySelectorAll('#game-board .hole');
const submitnumber = document.querySelector('#submit-btn');
const newgame = document.querySelector('#newgame-btn');
const buttons = [];
const phoneNumberLength = 10;
const cooldown = 2500;
const roundTime = 1800;
const clickTime = 180;
let number = '';
let newRoundTimer;
let hideTimer;

const clickTimer = [];

for (let i = 0; i < board.length; i++) {
    buttons[i] = board[i].querySelector('.digit');
    buttons[i].addEventListener('click',function () {
            hitNumber(i);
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
phoneNumber.classList.add('is-complete');
note.textContent = 'Number added! please use Undo if you want to remove the last digit.';
submitnumber.disabled = false;
} else{
    phoneNumber.classList.remove('is-complete');
    note.textContent = 'Whack a digit! ' + number.length +
    ' of ' + phoneNumberLength + ' digits entered.';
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
    buttons[i].setAttribute('aria-hidden', 'true');
}

// When the timer is up all the numbers will go down

function hideNumbers(){
    clearTimeout(hideTimer);

    for (let i = 0; i < board.length; i++){
     numberHole(i);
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

    for (let i = 0; i < board.length; i++){
        freeSpot.push(i);
    }
    

    for (let count = 0; count < 3; count++) {
        let position = Math.floor(Math.random() * freeSpot.length);
        let hole = freeSpot[position];
        freeSpot.splice(position, 1);
        position = Math.floor(Math.random() * freeNumbers.length);
        let digit = freeNumbers[position];
        freeNumbers.splice(position, 1);
        buttons[hole].textContent = String(digit);
        buttons[hole].dataset.digit = String(digit);
        buttons[hole].disabled = false;
        buttons[hole].tabIndex = 0;
        buttons[hole].removeAttribute('aria-hidden');
        board[hole].removeAttribute('aria-hidden');
        board[hole].classList.add('is-up');

    }
    hideTimer = setTimeout(hideNumbers,roundTime);
    newRoundTimer = setTimeout(beginRound, cooldown);
}

    // Once the user has entered 10 digits, the numbers stop popping up from the grid. 
    // If a user clicks too late, or numbers that are not clicked will be ignored.
    // When a User hits a number on time, the number will be added in the phone number.
    function hitNumber(i) {
        if (buttons[i].disabled || number.length ===
            phoneNumberLength){
                return;
            }

            buttons[i].disabled = true;

            number = number + buttons[i].textContent;
            numberLayout();

            if (number.length === phoneNumberLength){
                clearTimeout(newRoundTimer);
                hideNumbers();    
            }else{
               board[i].classList.add('is-whacked');

               clickTimer[i] = setTimeout(function () {
                numberHole(i);

                }, clickTime);
               }
            }

// This is the undo button, this will will make sure the undo button is disabled 
// when the players phone number has less then 10 digits.

undoNumber.addEventListener('click', function() {
    if (number.length === 0){
       return;
    }
// When the user clikcs undo, the last digit will be removed from the phone number.
// First it checks to see if the number has 10 digits.
// With 10 digits, the numbers will stop popping up.
// One the user clicks udno the digits will pop back right up since it will be less then 10.


let wasFinished = number.length === phoneNumberLength
number = number.slice(0, -1);
numberLayout();

if (wasFinished){
    beginRound();
    }
});

numberLayout();
newgame.style.display = 'none';

// This is when a play clicks submit, it will give a message saying the number was sent.

submitnumber.addEventListener('click', function (){
    let submitted = phoneNumber.value;
    undoNumber.disabled = true;
    submitnumber.disabled = true;
    newgame.style.display = 'block';
    note.textContent = 'Thank you, ' + submitted + ' was submitted. '

});



newgame.addEventListener('click', function (){

number = '';
numberLayout();
beginRound();
newgame.style.display = 'none';



});

beginRound();







