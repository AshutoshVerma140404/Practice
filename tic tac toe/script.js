let currentPlayer = "X";
let arr = Array(9).fill(null);

function handleClick(el){

    const id = Number(el.id);
    if(arr[id] != null) return;

    arr[id] = currentPlayer;
    el.innerText = currentPlayer;

    winner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function winner(){
    const win =
    (arr[0] && arr[0]==arr[1] && arr[1]==arr[2]) ||
    (arr[3] && arr[3]==arr[4] && arr[4]==arr[5]) ||
    (arr[6] && arr[6]==arr[7] && arr[7]==arr[8]) ||
    (arr[0] && arr[0]==arr[3] && arr[3]==arr[6]) ||
    (arr[1] && arr[1]==arr[4] && arr[4]==arr[7]) ||
    (arr[2] && arr[2]==arr[5] && arr[5]==arr[8]) ||
    (arr[0] && arr[0]==arr[4] && arr[4]==arr[8]) ||
    (arr[2] && arr[2]==arr[4] && arr[4]==arr[6]);

    if(win){
        document.write(`Winner is ${currentPlayer}`);
        gameOver = true;
    }
    else if(!arr.includes(null)){
        document.write("It's a Draw!");
    }
}
