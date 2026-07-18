let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");
const genCompChoice =()=>{
    const options=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random() * 3); 
    // generate random number and math.floor is to remove decimal value
    return options[randIdx]; // comuter choice
};
const drawGame=()=>{
    // console.log("game was draw");
    msg.innerText="Game was draw, Play again";
    msg.style.backgroundColor="#081b31";
};
const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;

        // console.log("you win!");
msg.innerText=`YOu win! ${userChoice} beats ${compChoice}`;
 msg.style.backgroundColor="red";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        // console.log("you loose");
        msg.innerText=`You loose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="#3ee635";
    }
};
const playGame=(userChoice)=>{
console.log("user Choice =",userChoice);//generate computer choice->modular function
const compChoice=genCompChoice();
console.log("comp choice =",compChoice);
if(userChoice===compChoice){
drawGame();
}
else{
    let userWin=true;
    if( userChoice==="rock"){//scissor,paper
      userWin=  compChoice==="paper" ? false:true;// if we choose rock and cmpute choose paper so computer wins
    }
    else if(userChoice==="paper"){//rock,scissor
      userWin=  compChoice==="scissors"?false:true;
    }
    else{//rock,paper
      userWin=  compChoice==="rock"?false:true;
    }
showWinner(userWin,userChoice,compChoice);
}
};
choices.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
console.log("choice was clicked",userChoice );
playGame(userChoice);   
    });
});