let boxes= document.querySelectorAll(".box");
let resetBtn =document.querySelector("#reset-btn");
let turn0=true;
let newGameBtn=document.querySelector("#new-btn");
let msgContainer =document.querySelector(".msg-container");
let msg= document.querySelector("#msg");
let count=0;
boxes.forEach((box)=>{
box.addEventListener("click",()=>{
    count++;
    console.log(count);
})})
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("button clicked");
       if(turn0){
         box.innerText ="O";
         box.style.color="black";
         box.style.backgroundColor="white";
         turn0=false;
       }
       else{
         box.innerText ="X";
         box.style.color="white";
         box.style.backgroundColor="black";
         turn0=true;
       }
       box.disabled= true;
       checkWinner();
    })
})
const disabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText=" ";
         box.style.backgroundColor="white";
        msgContainer.classList.add("hide");
        count=0;
    }
}
const showWinner=(winner)=>{
    msg.innerText=`Congratulation the winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
}
const checkWinner=()=>{
    for(let pattern of winPatterns){
       /// like we are chceking the text in our boxes on the positions of win patterns only 
       // console.log(pattern[0],pattern[1],pattern[2]); 
      //  console.log(
       //     boxes[pattern[0]].innerText, //these are positions
       //     boxes[pattern[1]].innerText,
       //     boxes[pattern[2]].innerText
      //  );
       let pos1Val =   boxes[pattern[0]].innerText;
       let pos2Val = boxes[pattern[1]].innerText;
       let pos3Val=boxes[pattern[2]].innerText;
        
       if(pos1Val!=""&& pos2Val!="" && pos3Val!=""){
        if (pos1Val==pos2Val && pos2Val==pos3Val ){
            console.log("winner",pos1Val);  
            showWinner(pos1Val);  
        }
        else{
            checkDraw();
        }
       }
    }
};
const checkDraw=()=>{
    if(count==9){
         msg.innerText=`Draw`;
    msgContainer.classList.remove("hide");
    }
}
const resetGame =()=>{
    turn0=true; 
    enableBoxes();
}


newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
