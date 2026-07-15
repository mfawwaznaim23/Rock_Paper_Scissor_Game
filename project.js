let humanScore = 0;
let computerScore = 0;
let roundnos = 0;
let roundsplayed = 0;
const but1 = document.querySelector(".button1")
const but = document.querySelectorAll(".button2");
const container = document.querySelector(".div2");
const cont = document.querySelector(".acs1");
const hum1 = document.querySelector(".hum");
const comp1 = document.querySelector(".comp");
const cont4 = document.querySelector(".div5");

console.log(document.querySelector(".div2"));



function getComputerChoice() {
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

function statement() {
    const par2 = document.createElement("div");
    const par3 = document.createElement("div");
    par2.classList.add("Score");
    par3.classList.add("Score");
    let stmt = document.createElement("div");
    let text = document.querySelector(".crv");
    stmt.classList.add("crv");



    if (roundsplayed == roundnos && roundnos != 0) {
        cont4.classList.remove("rounds", "tie", "win", "lose");
        let text = document.querySelector(".crv");
        if (computerScore > humanScore) {
            par2.textContent = `your score: ${humanScore},computer score: ${computerScore}`;
            par3.textContent = "Computer Wins";
            stmt.textContent = "Computer wins the game!";
            cont4.classList.add("lose");
            container.appendChild(par2);
            container.appendChild(par3);
        }
        else if (humanScore > computerScore) {
            par2.textContent = `your score: ${humanScore},computer score: ${computerScore}`;
            par3.textContent = "you win";
            stmt.textContent = "you win the game!";
            cont4.classList.add("win");
            container.appendChild(par2);
            container.appendChild(par3);
        }
        else {
            par2.textContent = `your score: ${humanScore},computer score: ${computerScore}`;
            par3.textContent = "Its a tie";
            stmt.textContent = "This game is a tie";
            cont4.classList.add("tie");
            container.appendChild(par2);
            container.appendChild(par3);
        }
        console.log(roundsplayed);
        computerScore = 0;
        humanScore = 0;
        roundnos = 0;
        roundsplayed = 0;
        cont4.appendChild(stmt);

    }
    else if (roundnos == 0) {
        const score = document.querySelectorAll(".box");
        score.forEach(box => {
            box.remove();
        });
        cont4.classList.remove("rounds", "tie", "win", "lose");
        let text = document.querySelectorAll(".crv");
        text.forEach(box => {
            box.remove();
        });

        par2.textContent = "Choose the number of rounds first";
        stmt.textContent = "Choose the number of rounds first";
        container.innerHTML = "";
        cont4.classList.add("round");
        container.appendChild(par2);
        cont4.appendChild(stmt);

    }


}
function playRound(humanscore, computerscore, but) {
    if (roundsplayed > 0) {
        const score = document.querySelectorAll(".box");
        score.forEach(box => {
            box.remove();
        });
    }

    let compchoice = getComputerChoice();
    let humanchoice = but.value;
    let par = document.createElement("div");
    let comp = document.createElement("div");
    let human = document.createElement("div");
    let round = document.createElement("div");
    let rock = document.createElement("div");
    let paper = document.createElement("div");
    let scissor = document.createElement("div");
    let cscore = document.createElement("div");
    let hscore = document.createElement("div");
    let txt = document.createElement("div");
    par.classList.add("Score");

    human.textContent = "Human";
    comp.textContent = "Computer";
    rock.textContent = "✊";
    paper.textContent = "✋";
    scissor.textContent = "✌️";



    human.classList.add("box");

    comp.classList.add("box");
    round.classList.add("box");
    rock.classList.add("box");
    paper.classList.add("box");
    scissor.classList.add("box");
    cscore.classList.add("box");
    hscore.classList.add("box");
    txt.classList.add("crv");

    let bee = document.querySelector(".crv");
    cont4.classList.remove("rounds", "tie", "win", "lose");

    if (roundnos == 0) {

    }
    else {
        bee.remove();
        hum1.appendChild(human);
        comp1.appendChild(comp);
        roundsplayed = roundsplayed + 1;
        if (compchoice == humanchoice) {
            computerScore++;
            humanScore++;
            round.textContent = `Round ${roundsplayed}`;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;


            par.textContent = `Round ${roundsplayed}: It's a tie this round,you both chose ${compchoice}`;
            txt.textContent = `It's a tie you both chose ${compchoice}`;
            if (compchoice == "Rock") {
                hum1.appendChild(hscore);
                comp1.appendChild(cscore);
                hum1.appendChild(rock);
                comp1.appendChild(rock.cloneNode(true));
            }
            else if (compchoice == "Paper") {
                hum1.appendChild(hscore);
                comp1.appendChild(cscore);
                hum1.appendChild(paper);
                comp1.appendChild(paper.cloneNode(true));
            }
            else if (compchoice == "Scissor") {
                hum1.appendChild(hscore);
                comp1.appendChild(cscore);
                hum1.appendChild(scissor);
                comp1.appendChild(scissor.cloneNode(true));
            }
            cont4.classList.add("tie");
        }
        else if (compchoice == "Rock" && humanchoice == "Scissor") {
            round.textContent = `Round ${roundsplayed}`;

            computerScore++;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;
            txt.textContent = `You lost this round! ${compchoice} beats ${humanchoice}`;
            par.textContent = `Round ${roundsplayed}: You lose! ${compchoice} beats ${humanchoice}`;
            hum1.appendChild(hscore);
            comp1.appendChild(cscore);
            hum1.appendChild(scissor);
            comp1.appendChild(rock);
            cont4.classList.add("lose");
        }
        else if (compchoice == "Scissor" && humanchoice == "Rock") {
            round.textContent = `Round ${roundsplayed}`;

            humanScore++;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;
            par.textContent = `Round ${roundsplayed}: You win! ${humanchoice} beats ${compchoice}`;
            txt.textContent = `You won this round! ${humanchoice} beats ${compchoice}`;
            hum1.appendChild(hscore);
            comp1.appendChild(cscore);
            comp1.appendChild(scissor);
            hum1.appendChild(rock);
            cont4.classList.add("win");
        }
        else if (compchoice == "Rock" && humanchoice == "Paper") {

            round.textContent = `Round ${roundsplayed}`;
            humanScore++;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;
            par.textContent = `Round ${roundsplayed}: You win! ${humanchoice} beats ${compchoice}`;
            txt.textContent = `You won this round! ${humanchoice} beats ${compchoice}`;
            hum1.appendChild(hscore);
            comp1.appendChild(cscore);
            comp1.appendChild(rock);
            hum1.appendChild(paper);
            cont4.classList.add("win");
        }
        else if (compchoice == "Paper" && humanchoice == "Rock") {

            round.textContent = `Round ${roundsplayed}`;
            computerScore++;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;
            par.textContent = `Round ${roundsplayed}: You lose! ${compchoice} beats ${humanchoice}`;
            txt.textContent = `You lost this round! ${compchoice} beats ${humanchoice}`;
            hum1.appendChild(hscore);
            comp1.appendChild(cscore);
            comp1.appendChild(paper);
            hum1.appendChild(rock);
            cont4.classList.add("lose");
        }
        else if (compchoice == "Scissor" && humanchoice == "Paper") {

            round.textContent = `Round ${roundsplayed}`;
            computerScore++;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;
            txt.textContent = `You lost this round! ${compchoice} beats ${humanchoice}`;
            par.textContent = `Round ${roundsplayed}: You lose! ${compchoice} beats ${humanchoice}`;
            hum1.appendChild(hscore);
            comp1.appendChild(cscore);
            comp1.appendChild(scissor);
            hum1.appendChild(paper);
            cont4.classList.add("lose");
        }
        else if (compchoice == "Paper" && humanchoice == "Scissor") {

            round.textContent = `Round ${roundsplayed}`;
            humanScore++;
            cscore.textContent = computerScore;
            hscore.textContent = humanScore;


            txt.textContent = `You won this round! ${humanchoice} beats ${compchoice}`;
            par.textContent = `Round ${roundsplayed}: You win! ${humanchoice} beats ${compchoice}`;
            hum1.appendChild(hscore);
            comp1.appendChild(cscore);
            comp1.appendChild(paper);
            hum1.appendChild(scissor);
            cont4.classList.add("win");
        }

        container.appendChild(par);
        cont.appendChild(round);
        cont4.appendChild(txt);



    }
}
but.forEach(function (button) {
    button.addEventListener("click", function () {
        playRound(humanScore, computerScore, button);
        statement();
    });

});
but1.addEventListener("click", function () {
    roundnos = prompt("Enter the number of rounds");
    console.log(roundnos);
});