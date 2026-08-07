function getComputerChoice() {
    let num = Math.random();
    let choice;
    if (num >= 0 && num <= 0.3) {
        choice = "rock";
    }else if(num >= 0.3 && num <= 0.6) {
        choice = "paper";
    }else if(num >= 0.6 && num <= 1) {
        choice = "scissors";
    }

    return choice;
}

function getHumanChoice(move) {
    let choice;
    if (move.toLowerCase() === "rock") {
        choice = "rock";
    }else if(move.toLowerCase() === "paper")  {
        choice = "paper";
    }else if(move.toLowerCase() === "scissors") {
        choice = "scissors";
    }
    return choice;
}

function playRound(humanChoice,computerChoice) {
    let message;
    if (humanChoice === "rock" && computerChoice === "paper") { 
        message = "You lose! Paper beats Rock."
    } else if (humanChoice === "paper" && computerChoice === "rock") { 
        message = "You win! Paper beats Rock."
    } else if (humanChoice === "scissors" && computerChoice === "paper") { 
        message = "You win! Scissors beats paper."
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        message = "You lose! Scissors beats paper."
    } else if (humanChoice === "rock" && computerChoice === "scissors") { 
        message = "You win! rock beats scissors."
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        message = "You lose! rock beats scissors."
    }else if(humanChoice === computerChoice) {
        message = "It's a tie. Both did " + humanChoice;
        
    }
    return message;
}

let h_count= 0;
let c_count = 0;

function game(message) {
    const parts = message.split(" ");
        if (parts[1][0] === "w") {
                h_count +=1;
            }else {
                c_count +=1;
        }
    return `human WINS are ${h_count} and computer WINS are ${c_count}`
    }

const rock = document.createElement("button");
rock.textContent = "rock";
const paper = document.createElement("button");
paper.textContent = "paper";
const scissors = document.createElement("button");
scissors.textContent = "scissors";


const body = document.querySelector("body");

body.appendChild(rock);
body.appendChild(paper);
body.appendChild(scissors);


let cChoice = getComputerChoice();
let message;
let score;
let winner;
const result = document.createElement("div");
body.appendChild(result);

function checkLessThanFive() {
    let displayResult;
    if (h_count === 5 && c_count < 5) {
        displayResult = "Result: YOU WIN!!"
        h_count = 0;
        c_count = 0;
    }else if(h_count < 5 && c_count === 5) {
        displayResult = "Result: YOU LOSE!!"
        h_count = 0;
        c_count = 0;
    }
    return displayResult;
}
result.style.whiteSpace = "pre-line";

rock.addEventListener('click',function() {
    message = playRound("rock",cChoice);
    score = game(message);
    winner = checkLessThanFive();
    if (winner !== undefined) {
            result.textContent = message + " " + score + "\n" + winner;
    }else {
            result.textContent = message + " " + score;
    }
});

paper.addEventListener('click',function() {
    message = playRound("paper",cChoice);
    score = game(message);
    winner = checkLessThanFive();
    if (winner !== undefined) {
            result.textContent = message + " " + score + "\n" + winner;
    }else {
            result.textContent = message + " " + score;
    }
});
scissors.addEventListener('click',function() {
    message = playRound("scissors",cChoice);
    score = game(message);
    winner = checkLessThanFive();
    if (winner !== undefined) {
            result.textContent = message + " " + score + "\n" + winner;
    }else {
            result.textContent = message + " " + score;
    }
});








