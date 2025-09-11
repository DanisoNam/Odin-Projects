function getComputerChoice(){
    let choice = Math.floor(Math.random() * (3) + 1);

    switch(choice){
        case 1:
            return "Rock";
        case 2:
            return "Paper";
        case 3:
            return "Scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Choose \"Rock,\" \"Paper,\" \"or Scissors.\"");
    choice = choice.charAt(0).toUpperCase() + choice.substring(1).toLowerCase();
    return choice;
}

function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice){
        return `You both chose ${computerChoice}. It's a tie!`
    }
    else if(humanChoice === "Rock"){
        if(computerChoice === "Paper"){
            computerScore+=1;
            return `You lose! ${computerChoice} beats ${humanChoice}`;
        }
        else{
            humanScore+=1;
            return `You win! ${humanChoice} beats ${computerChoice}.`;
        }
    }
    else if(humanChoice === "Paper"){
        if(computerChoice === "Rock"){
            humanScore += 1;
            return `You win! ${humanChoice} beats ${computerChoice}.`;
        }
        else{
            computerScore += 1;
            return `You lose! ${computerChoice} beats ${humanChoice}.`;
        }
    }
    else{
        if(computerChoice === "Rock"){
            computerScore += 1;
            return `You lose! ${computerChoice} beats ${humanChoice}.`;
        }
        else{
            humanScore += 1;
            return `You win! ${humanChoice} beats ${computerChoice}.`;
        }
    }
}

let humanScore = 0;
let computerScore = 0;
function playGame(){
    for(let i =  0; i < 5; i++){
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();
        console.log(playRound(humanChoice, computerChoice));
    }
    if(humanScore > computerScore){
        return `You won! You won ${humanScore} times out of the 5 rounds.`;
    }
    else{
        return `You lost! The computer won ${computerScore} out of the 5 times.`;
    }
}

console.log(playGame());