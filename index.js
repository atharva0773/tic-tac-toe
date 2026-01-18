let boxs =document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgame = document.querySelector("#newgame");
let Msg= document.querySelector(".msg")
let player1= true;

const winningpattern =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const enableboxs= ()=>{
    for(let box of boxs){
        box.disabled=false;
        box.style.backgroundColor=""
    }
}

const resetgame = ()=>{
    player1=true;
    enableboxs();
    Msg.classList.add('hide')

}
boxs.forEach((box) => {
    box.addEventListener('click',()=>{
    
        if(player1){
            box.style.backgroundColor="red";
            player1=false;
        }else{
             box.style.backgroundColor="blue";
            player1=true;
        }
        box.disabled =true;
        checkwinner();
    })
});


const disablebox = function(){
    for(let box of boxs){
        box.disabled=true;
    }
}
const newGame=()=>{
     player1=true;
    enableboxs();
     Msg.classList.add('hide')
}

const showwinner =(winner)=>{
   Msg.innerText=`congrats ${winner} is our  Winner`
   Msg.classList.remove('hide')
     disablebox();
}
const checkwinner = function (){
    for( let pattern of winningpattern){
       
        let pos1 = boxs[pattern[0]].style.backgroundColor
        let pos2 = boxs[pattern[1]].style.backgroundColor;
        let pos3 = boxs[pattern[2]].style.backgroundColor;

        if(pos1!="" && pos2!=""&&pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                showwinner(pos1);
            }
            
        }

    }
}

reset.addEventListener('click',resetgame);
newgame.addEventListener('click',newGame);