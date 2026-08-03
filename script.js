function getComputerChoice() {
    let num = Math.random();
    let choice;
    if (num >= 0 && num <= 0.3) {
        choice = "rock";
    }else if(num >= 0.3 && num <= 0.6) {
        choice = "paper";
    }else if(num >= 0.6 && num <= 0.9) {
        choice = "scissors";
    }

    return choice;
}

console.log(getComputerChoice());