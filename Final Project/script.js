const phoneNumber = document.querySelector('#phone-display');
const undoNumber = document.querySelector('undo-btn');
const note = document.querySelector('#undo-btn');
const board = document.querySelectorAll('#game-board.hole');
const buttons = [];
const phoneNumberLength = 10;
const cooldown = 2000;
const roundTime = 1000;
const clickTime = 180;

let number = '';
let newRoundTimer;
let hideTimer;

const clickTimer = [];

