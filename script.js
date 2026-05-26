

let humanScore = 0;
let computerScore = 0;

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const resultadoDiv = document.querySelector("#resultado");
const placarP = document.querySelector("#placar");
const reiniciarBtn = document.querySelector("#btnReiniciar");


function getComputerChoice() {
    const number = Math.floor(Math.random() * 3)

    if (number === 0) {
        return 'rock'
    } else if (number === 1) {
        return 'paper'
    } else {
        return 'scissors'
    }
}


function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        resultadoDiv.textContent = 'Empate! Ambos escolheram ' + humanChoice;
    }
    else if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        humanScore++;
        resultadoDiv.textContent = 'Ganhaste! ' + humanChoice + ' vence ' + computerChoice;
    } else {
        computerScore++;
        resultadoDiv.textContent = 'Perdeste! ' + computerChoice + ' vence ' + humanChoice;
    }

    placarP.textContent = "jogador:" + humanScore + " | computador: " + computerScore;

    if (humanScore === 5) {
        resultadoDiv.textContent = "Parabéns! Chegaste aos 5 pontos e ganhaste o jogo!";
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;
    }
    else if (computerScore === 5) {
        resultadoDiv.textContent = "Fim de jogo! O computador atingiu 5 pontos e venceu!";
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;
    }
}

rockBtn.addEventListener("click", () => {
    const computerSelection = getComputerChoice();
    playRound("rock", computerSelection);
});

paperBtn.addEventListener("click", () => {
    const computerSelection = getComputerChoice();
    playRound("paper", computerSelection);
});

scissorsBtn.addEventListener("click", () => {
    const computerSelection = getComputerChoice();
    playRound("scissors", computerSelection);
});

reiniciarBtn.addEventListener("click", () => {
  humanScore = 0;
  computerScore = 0;  
  placarP.textContent = "jogador: 0 - Computador: 0";
  resultadoDiv.textContent = "Jogo reiniciado! Escolhe uma opção para começar.";
  
  rockBtn.disabled = false;
  paperBtn.disabled = false;
  scissorsBtn.disabled = false;
});
