let opt1=document.getElementById("London")
let opt2=document.getElementById("Paris")
let opt3=document.getElementById("Rome")
let opt4=document.getElementById("Berlin")
let result=document.getElementById("result")


function checkAnswer(){
 if(opt1.checked)
 {
     result.innerHTML = "Wrong answer😢, Try again!";
        result.style.color = "red";
 }
 else if(opt2.checked)
 {
     
      result.innerHTML= "Correct!🎉";
        result.style.color = "lightgreen";
 }
 else if(opt3.checked)
 {
     result.innerHTML = "Wrong answer😢, Try again!";
        result.style.color = "red";
 }
else if(opt4.checked)
 {
     result.textContent = "Wrong answer😢, Try again!";
        result.style.color = "red";
 }
else{ result.innerHTML = "Please select an answer";
        result.style.color = "orange";}
}