let Name=prompt("Enter your name:");
let age=prompt("Enter age:");
let email=prompt("Enter your email:")
if(Name==="VISHAL T" && age>=12) {




alert("--------------------WEB DEVELOPMENT QUIZ  --------------------");

alert("Rules of the game");

alert("You will be given 3 Multiple choice question");

alert("Each has four option and each right answer carries 100 point and wrong answer carries 0 pionts ");

alert("Max score is 300 in the game");

let score=0;

let a=parseInt(prompt("Enter a number(1-3):"));

if(a===1){

let q1=parseInt(prompt('What does "CSS" stand for?\n(1)cascading style sheets\n(2)Creative Style Syntax\n(3)Computer Styled Structure\n(4)Central Styling Service'));

switch(q1){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nScore:"+score+"/300");
        break;
        
    default:
        alert("WRONG ANSWER\nScore:"+score+"/300");
}

let q2=parseInt(prompt("What does HTML stand for?\n(1)HyperText Markup Language\n(2)High-Tech Machine Language\n(3)Home Tool Management Language\n(4)- Hyperlink Text Management Language"));

switch(q2){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nScore:"+score+"/300");
        break;

    default:
        alert("WRONG ANSWER\nScore:"+score+"/300");
}

let q3=parseInt(prompt("What is the use of javascript?\n(1)To create interactive and dynamic web pages\n(2)To design database schemas\n(3)To manage server hardware\n(4)To edit images and videos directly in HTML"));

switch(q3){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nFinal Score:"+score+"/300");
        break;

    default:
        alert("WRONG ANSWER\nFinal Score:"+score+"/300");
}



}


if(a===2){

let q1=parseInt(prompt('What does "CSS" stand for?\n(1)cascading style sheets\n(2)Creative Style Syntax\n(3)Computer Styled Structure\n(4)Central Styling Service'));

switch(q1){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nScore:"+score+"/300");
        break;
        
    default:
        alert("WRONG ANSWER\nScore:"+score+"/300");
}

let q2=parseInt(prompt("What does HTML stand for?\n(1)HyperText Markup Language\n(2)High-Tech Machine Language\n(3)Home Tool Management Language\n(4)- Hyperlink Text Management Language"));

switch(q2){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nScore:"+score+"/300");
        break;

    default:
        alert("WRONG ANSWER\nScore:"+score+"/300");
}

let q3=parseInt(prompt("What is the use of javascript?\n(1)To create interactive and dynamic web pages\n(2)To design database schemas\n(3)To manage server hardware\n(4)To edit images and videos directly in HTML"));

switch(q3){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nFinal Score:"+score+"/300");
        break;

    default:
        alert("WRONG ANSWER\nFinal Score:"+score+"/300");
}



}



if(a===3){

let q1=parseInt(prompt('What does "CSS" stand for?\n(1)cascading style sheets\n(2)Creative Style Syntax\n(3)Computer Styled Structure\n(4)Central Styling Service'));

switch(q1){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nScore:"+score+"/300");
        break;
        
    default:
        alert("WRONG ANSWER\nScore:"+score+"/300");
}

let q2=parseInt(prompt("What does HTML stand for?\n(1)HyperText Markup Language\n(2)High-Tech Machine Language\n(3)Home Tool Management Language\n(4)- Hyperlink Text Management Language"));

switch(q2){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nScore:"+score+"/300");
        break;

    default:
        alert("WRONG ANSWER\nScore:"+score+"/300");
}

let q3=parseInt(prompt("What is the use of javascript?\n(1)To create interactive and dynamic web pages\n(2)To design database schemas\n(3)To manage server hardware\n(4)To edit images and videos directly in HTML"));

switch(q3){
    case 1:
        score=score+100;
        alert("RIGHT ANSWER\nFinal Score:"+score+"/300");
        break;

    default:
        alert("WRONG ANSWER\nFinal Score:"+score+"/300");
}



}






alert("Total score:"+score);

let average=(score/300)*100;

if(average>=90){
    alert("GRADE : A");
}

else if(average>=75){
    alert("GRADE: B");
}

else if(average>=50){
    alert("GRADE: C");
}

else if(average<50){
    alert("GRADE:D(Fail)");
}

let time=new Date().getHours();

alert("Result Time :"+time);

function showStudentInfo(score) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let average = (score / 300) * 100;
      let Student_json = {
        TotalPoints: score,
        Percentage: average
      };
      resolve(Student_json);
    }, 1000); 
  });
}


showStudentInfo(score).then((Student_json) => {
  alert("Student Info in JSON format:\n" + JSON.stringify(Student_json, null, 2));
});

}

else if(Name==="VISHAL T" && age<=12){
   alert("Invalid Roll number");
   
 }

 else if(Name!=="VISHAL T" && age>=12){
   alert("Invalid Name");
 }


else{
    alert("Invalid Name and Roll number");
}







