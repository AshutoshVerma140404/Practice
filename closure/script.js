const myname = document.getElementById("name");
const button = document.getElementById("clickMe");
function makeCounter(){
    let count=1;
    function increment(){
        console.log(count++);
    }
    return increment;
}

const counter1 = makeCounter();
counter1();