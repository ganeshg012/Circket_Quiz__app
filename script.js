const form = document.querySelector('form')
const answers={
    q1: "Sachin Tendulkar",
    q2: "West Indies",
    q3: "Sachin Tendulkar",
    q4: "264",
    q5: "Muttiah Muralitharan"
}


form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const data = new FormData(form);

    let finalScore = 0;
    for (let [name,value] of data.entries()) {
        console.log(name,value);
        
        if(answers[name] == value){
            finalScore++        
        }
    }

    
    const outBox = document.querySelector('.box')
    
    if (finalScore == 5) {
        
        outBox.innerHTML = "Congratulations!<br> You have scored all answers right!";
        outBox.style.display = "block"

    } else {
        
        document.querySelector('.output').textContent = `You Scored ${finalScore} Out of 5. `
        
    }

    form.reset()

    
})