let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return options[randomIndex];
};
// 0 , 1, 2
// math.random() => 0 -  1, 0.5*3 => 1.5 => floor => 1
// math.random() => 0 - 1, 0.9*3 => 2.7 => floor => 2
// math.random() => 0 - 1, 0.1*3 => 0.3 => floor => 0
//

const drawGame = () => {
  msg.innerText = "Game was Draw. Play again";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "rgb(235, 39, 39)";
  }
};

// Reset message text and background after a short delay.
// and avoid flicker or delayed resets.
let msgResetTimer = null;
const resetMsgAfter = (ms = 2000) => {
  if (msgResetTimer) {
    clearTimeout(msgResetTimer);
  }
  msgResetTimer = setTimeout(() => {
    msg.innerText = "play and move";
    msg.style.backgroundColor = "#081b31"; // fallback to default
    msgResetTimer = null;
  }, ms);
};

const playGame = (userChoice) => {
  //genrate computer choice
  const compChoice = genComputerChoice();

  if (userChoice === compChoice) {
    //draw game

    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //scissors, rock
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
  // Reset the message (text + background) after 2 seconds
  resetMsgAfter(2000);
};

choices.forEach((choice) => {
  console.log("choice", choice);
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");

    playGame(userChoice);
  });
});
