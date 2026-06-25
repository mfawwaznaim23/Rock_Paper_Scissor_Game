



function getComputerChoice()
{
    let rand = Math.random();

    if (rand == 0) {
        return "Rock";
    }
    else if (rand > 0 && rand <= 0.5) {
        return "Paper";
    }
    else if (rand > 0.5) {
        return "Scissor";
    }
}

function getHumanChoice()
{
    let input = prompt("Enter your choice");
    let updinput="";
    if(input.at(0)==input.at(0).toUpperCase())
    {
        updinput+=input.at(0);
    }
    else
    {
        updinput+= input.at(0).toUpperCase();
    }
    for(let i = 1; i<input.length; i++)
    {
        updinput+= input.at(i).toLowerCase();
    }

    return updinput;
}


let humanScore = 0;
let computerScore = 0;

function playRound(humanscore, computerscore)
{
    let compchoice = getComputerChoice();
    let humanchoice = getHumanChoice();
    if (compchoice == humanchoice) {
        computerscore++;
        console.log(`It's a tie you both chose ${compchoice}, ${humanchoice}`);
    }
    else if (compchoice == "Rock" && humanchoice == "Scissor") {
        computerscore++;
        console.log(`You lose! ${compchoice} beats ${humanchoice}`);
    }
    else if (compchoice == "Scissor" && humanchoice == "Rock") {
        humanscore++;
        console.log(`You win! ${humanchoice} beats ${compchoice}`);
    }
    else if (compchoice == "Rock" && humanchoice == "Paper") {
        humanscore++;
        console.log(`You win! ${humanchoice} beats ${compchoice}`);
    }
    else if (compchoice == "Paper" && humanchoice == "Rock") {
        computerscore++;
        console.log(`You lose! ${compchoice} beats ${humanchoice}`);
    }
    else if (compchoice == "Scissor" && humanchoice == "Paper") {
        computerscore++;
        console.log(`You lose! ${compchoice} beats ${humanchoice}`);
    }
    else if (compchoice == "Paper" && humanchoice == "Scissor") {
        humanscore++;
        console.log(`You win! ${humanchoice} beats ${compchoice}`);
    }
}


    function playGame()
    {
        for(let i=0; i<5; i++)
        {   
            console.log(`Round ${i+1}`)
            playRound(humanScore,computerScore);
        }

        if(humanScore>computerScore)
        {
            console.log("You win!")
        }
        else{
            console.log("Computer wins!")
        }
    }

    playGame();
    
