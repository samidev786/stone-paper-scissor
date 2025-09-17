var btns = document.querySelectorAll(".btn");
var userScorePara = document.getElementById("uScore");
var computerScorePara = document.getElementById("compScore");
var btnArr = Array.from(btns);
var Uscore = 0;
var comScore = 0; 
var userChoice;
var compChoice;
var uChoicePara = document.getElementById("uChoice")
var compChoicePara = document.getElementById("compChoice")

btnArr.forEach((btn)=>{
    btn.addEventListener("click",()=>{
      userChoice = btn.id;
      console.log("user:",userChoice)
      compFunc()

      if(userChoice == compChoice){
        console.log("game draw")
      }
      else if(userChoice == "stone" && compChoice =="paper"){
        comScore++
      }
      else if(userChoice == "scissor" && compChoice =="stone"){
        comScore++
      }
      else if(userChoice == "paper" && compChoice =="scissor"){
        comScore++
      }
      else if(userChoice == "paper" && compChoice =="stone"){
        Uscore++
      }
      else if(userChoice == "stone" && compChoice =="scissor"){
        Uscore++
      }
      else if(userChoice == "scissor" && compChoice =="paper"){
        Uscore++
      }
      userScorePara.innerText = Uscore;
      computerScorePara.innerText = comScore;
      uChoicePara.innerText = userChoice;
      compChoicePara.innerText = compChoice;
    })
    

    

})



const compFunc = () =>{
    var randIdx = Math.floor(Math.random() * 3)
    compChoice = btnArr[randIdx].id;
    console.log("comp :",compChoice)


}