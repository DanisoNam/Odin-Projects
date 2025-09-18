let humanScore = 0;
let computerScore = 0;
let clickCount = 0;




function playGame(){
    let buttons = document.querySelector("#playerSelection");
    choice = "";
    const round = document.querySelector("#round");
    const roundResult = document.createElement("p");
    round.innerHTML = "";

    buttons.addEventListener('click', (event) => {
        let target = event.target;
        clickCount++;
        switch(target.id){
            case 'rock':
                choice = "Rock";
                break;
            case 'paper':
                choice = "Paper";
                break;
            case 'scissors':
                choice = "Scissors";
                break;
        }
        roundResult.textContent = playRound(choice, getComputerChoice());
        round.appendChild(roundResult);

        console.log(clickCount + " " + humanScore + " " + computerScore);

        if(clickCount == 1){
            results.innerHTML = "";
        }
        if(clickCount >= 5){
            const results = document.querySelector("#results");
            const playerWin = document.createElement("p");
            const computerWin = document.createElement("p");
            playerWin.textContent = `You won ${humanScore} times out of the 5 rounds.`;
            computerWin.textContent = `You lost! The computer won ${computerScore} out of the 5 times.`


            if(humanScore > computerScore){
                results.appendChild(playerWin);
            }
            else {
                results.appendChild(computerWin);
            }

            clickCount = 0;
            humanScore = 0;
            computerScore = 0;
        }
    });
}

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

playGame();

