const body = document.querySelector('body')
const buttons = document.querySelectorAll('.button')

function change(colour) {
    body.style.backgroundColor = colour;
}

buttons.forEach(function(button){
    button.addEventListener('click' , function(e){
        body.style.backgroundColor = e.target.id;    
    })
})