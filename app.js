let you = document.querySelector("#myScore");
let computerScore = document.querySelector("#computerScore");
let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin === "draw")
    {    
        msg.innerText = "GAME IS DRAW! PLAY AGAIN.";
        msg.style.backgroundColor = "black";}
    else if(userWin === false)
    {    
        msg.innerText = `COMPUTER WIN! ${compChoice} BEATS YOUR ${userChoice}`;
        msg.style.backgroundColor = "red";
        computerScore.innerText = Number(computerScore.innerText) + 1;}
    else
    { 
        msg.innerText  = `USER WIN! YOUR ${userChoice} BEATS ${compChoice}`;
        msg.style.backgroundColor = "green";
        you.innerText = Number(you.innerText) + 1;
    }
}
const genCompChoice = (userChoice) =>{
    const choice = ["ROCK","PAPER","SCISSOR"];
    const num = Math.floor(Math.random()*3);
    return choice[num];
}
const playGame = (userChoice) =>{
    const compChoice = genCompChoice(userChoice);
    let userWin = true;
    if(userChoice === compChoice)
    {
        userWin = "draw";
    }
    else if(userChoice === "ROCK")
      userWin = compChoice === "PAPER"? false : true;
    else if(userChoice === "PAPER")
        userWin = compChoice === "SCISSOR"?false:true;
    else
        userWin = compChoice === "ROCK"?false:true;
    showWinner(userWin,userChoice,compChoice);
}
choices.forEach((choice) => {
    
    choice.addEventListener("click",() =>{
        const userChoice  = choice.getAttribute("id");
        playGame(userChoice);
    });
});

