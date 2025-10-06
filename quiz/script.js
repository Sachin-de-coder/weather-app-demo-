document.addEventListener("DOMContentLoaded",() => {

   const quizcontainer = document.getElementById("quiz-container");
   const questioncontainer = document.getElementById("question-container");
   const questiontext = document.getElementById("question-text");
   const choiceslist = document.getElementById("choices-list");
   const nextbtn = document.getElementById("next-btn");
   const resultcontainer = document.getElementById("result-container");
   const scoredispaly = document.getElementById("scorenum");
   const restartbtn = document.getElementById("restart-btn");
   const startbtn = document.getElementById("start-btn");

    const questions = [
        {
            question: "what is the capital of india?",
            choices: ["Delhi","Tamil nadu","Gujarat","Bihar"],
            answer: "Delhi",
        },
        {
           question: "Which Planet is Known as the Red Planet?",
           choices:["Mars","Venus","Jupiter","Saturn"],
            answer:"Mars",
        },
        {
           question: "Which language is used to syling?",
           choices:["HTML","CSS","Java script","Java"],
            answer:"CSS",
        }
    ];

    let currentquestionindex = 0;
    let score = 0;
    let answered = false;
    
    startbtn.addEventListener("click",startquiz);
    
    nextbtn.addEventListener("click",() =>{
        currentquestionindex++
        if (currentquestionindex < questions.length) {
            showquestion();
        } else {
            showresult();
        }
    })

    function startquiz(){
        startbtn.classList.add("hidden");
        questioncontainer.classList.remove("hidden");
        showquestion();
    }
    
    function showquestion(){
        //let answered = false;
        answered = false;
        nextbtn.classList.add("hidden");
    questiontext.textContent = questions[currentquestionindex].question;
    choiceslist.innerHTML = "";
    questions[currentquestionindex].choices.forEach((choice) => {
        const li = document.createElement("li");
        li.textContent = choice;
        li.addEventListener("click",() => selectanswer(choice))
        choiceslist.appendChild(li);
    });
   };
   function selectanswer(choice){
     if(answered) return;
     answered = true;
    const correctanswer = questions[currentquestionindex].answer;
    if( choice === correctanswer){
        score++
    };
    nextbtn.classList.remove("hidden");
   }

   function showresult(){
    resultcontainer.classList.remove("hidden");
    questioncontainer.classList.add("hidden");
    scoredispaly.textContent = `${score} Out of ${questions.length}`;
   };
   restartbtn.addEventListener("click",() => {
    currentquestionindex = 0;
    score = 0;
    resultcontainer.classList.add("hidden");
    startquiz();
    
   });
});