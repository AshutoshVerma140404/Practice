const button = document.getElementById("startBtn");
const val = document.getElementById("timer");
const timeText = document.getElementById('time');
var result;

let interval;
function Timer(){
    timeText.innerText = result ;
    result--;
    if(result<0){
        clearInterval(interval);
    }
}


button.addEventListener('click',()=>{
    clearInterval(interval);
    result = val.value;
    timeText.innerText = result ;
    interval=setInterval(Timer,1000);
});