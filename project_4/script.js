const input = document.getElementById('input')
const previous_attempt = document.getElementById('previous_attempt')
const attempt = document.getElementById('attempt')
const button = document.querySelector('button')
const last = document.querySelector('h4')

const random = Math.floor(Math.random()*100)+1;
let guess = 10
attempt.innerHTML = guess;
button.addEventListener('click' , ()=>{
    guess--;

    const input_number = Number(input.value);
    previous_attempt.innerHTML += input_number +' ';

    if(input_number === random){
        last.innerHTML = "You guessed the number correctly"
        button.disabled = true;
    }
    else if (input_number < random) {
        last.innerHTML = `Your guessed number ${input_number} is lower than number`
    } else {
        last.innerHTML = `Your guessed number ${input_number} is higher than number`
    }
    attempt.innerHTML= guess;
    if(guess<=0){
        last.innerHTML = `You're out of attempts. The number was ${random}.`;
        button.disabled = true;
    }
    input.value = '';
})

