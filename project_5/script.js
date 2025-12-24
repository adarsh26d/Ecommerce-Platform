const start = document.getElementById("start")
const stop = document.getElementById("stop")
const body = document.querySelector("body")

// why it is not working?
// because setTimeout should be inside a function passed to the event listener

// why it is not changing continuously?
// because setTimeout only runs once after the specified delay
// to
let intervalID;
start.addEventListener('click' ,() =>{
    if(!intervalID){
        intervalID = setInterval(function(){
            body.style.backgroundColor = randomColor();
        }, 200);
    }
})

stop.addEventListener('click' , () => {
    clearInterval(intervalID);
    intervalID = null;
})

const randomColor = () => {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
}