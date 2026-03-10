let playerScore = 0;
let aiScore = 0;
let match = 0;

function playerChoice(choice){

    const options = ["rock","paper","scissors"];
    const ai = options[Math.floor(Math.random() * options.length)];

    let result = "";
     let roundWinner = "";

     if(
        (choice === "rock" && ai === "scissors") ||
        (choice === "paper" && ai === "rock") ||
        (choice === "scissors" && ai === "paper")
    ){
        playerScore++;
        result = "You Win!";
         roundWinner = "Player";
    }
      else if(choice === ai){
        result = "It's a Draw!";
        roundWinner = "Draw";
      }
    else{
        aiScore++;
        result = "AI Wins!";
         roundWinner = "AI";
    }
    

    match++;

    const aiChoice = document.getElementById("aiChoice");
    const resultText = document.getElementById("result");
    const scoreText = document.getElementById("score");
     const roundHistory = document.getElementById("roundHistory");

    if(aiChoice){
        aiChoice.innerHTML = `
             <p>You chose: <b>${choice}</b></p>
            <p>AI chose: <b>${ai}</b></p>
        `;
    }

    if(resultText){
         resultText.textContent = result;
    }

    if(scoreText){
        scoreText.textContent =
        `Player: ${playerScore} | AI: ${aiScore} | Match: ${match}/5`;
    }
   

    if(match === 5){
             if(match === 5){
        showNextRoundButton();
    }

        setTimeout(nextRound,5);
    }
}
function showNextRoundButton(){

    const btn = document.createElement("button");
    btn.textContent = "Next Round";
    btn.onclick = nextRound;

    document.body.appendChild(btn);
}


function nextRound(){

    let playerTotal = Number(localStorage.getItem("playerTotal")) || 0;
    let aiTotal = Number(localStorage.getItem("aiTotal")) || 0;

    localStorage.setItem("playerTotal", playerTotal + playerScore);
    localStorage.setItem("aiTotal", aiTotal + aiScore);

    const next = document.body.getAttribute("data-next");

    if(next){
        window.location.href = next;
    }
}