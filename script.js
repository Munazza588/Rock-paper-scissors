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

function playGame(hChoice,cChoice) {
    let i =1
    let humanScore = 0;
    let computerScore = 0;
    while(i <=5) {
        let result = playRound(hChoice,cChoice);
        console.log(result);
        if(result[4] === "w") {
            humanScore +=1;
        }else {
            computerScore +=1
        }
        i+=1;
    }
    if (humanScore > computerScore) {
        return "human WON the game!!"
    }else {
        return "human LOST the game!!!"
    }
}



let cChoice = getComputerChoice();
let hChoice = getHumanChoice("paper");
console.log(playGame(hChoice,cChoice));

