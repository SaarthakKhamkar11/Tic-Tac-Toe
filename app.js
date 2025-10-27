let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let msg = document.querySelector(".msg");
let newbtn = document.querySelector("#new");
let turnx=true;
let count = 0;

const WinPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach(box => {
    box.addEventListener("click", () =>{
        if(turnx){
            box.innerText = "X";
            turnx=false;
        }
        else{
            box.innerText = "O";
            turnx=true;
        }
        box.disabled = true;
        let winner = checkWinner();
        count++;
        if(count == 9 && !winner){
            game_drew();
        }
    })
});

reset.addEventListener("click", () =>{
    count = 0;
    boxes.forEach(box =>{
        box.innerText = "";
        box.disabled = false;
    })
    turnx=true;
    msg.classList.add("hide");
    newbtn.classList.add("hide");
})

const checkWinner = () => {
    for(let winPattern of WinPatterns){
        let pos1val = boxes[winPattern[0]].innerText;
        let pos2val = boxes[winPattern[1]].innerText;
        let pos3val = boxes[winPattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos2val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("Winner" ,pos1val);
                showWinner(pos1val);
                return true;
            }
        }
    }
}

const showWinner = (pos1val) =>{
    msg.innerText = `Congratulations! Winner is ${pos1val}`;
    msg.classList.remove("hide");
    newbtn.classList.remove("hide");
    disable_boxes();
}

const disable_boxes = (box) =>{
    boxes.forEach(box =>{
        box.disabled = true;
    })
}

newbtn.addEventListener("click", () =>{
    count = 0;
    boxes.forEach(box =>{
        box.innerText = "";
        box.disabled = false;
    })
    turnx=true;
    msg.classList.add("hide");
    newbtn.classList.add("hide");
})

const game_drew = () => {
    msg.innerText = "Game Drew";
    msg.classList.remove("hide");
    newbtn.classList.remove('hide');
    disable_boxes();
}