let button = document.getElementById("submitbutton");
let finalbutton = document.getElementById("finalsubmitbutton");
let cat1 = [
    "Which phase comes first in the software development life cycle?",
    "Which language is mainly used for styling web pages?",
    "What does CPU stand for?",
    "Which data structure works on a Last-In-First-Out principle?",
    "What is debugging?",
    "Which of these is an operating system?",
    "What does UI stand for?",
    "Which symbol is commonly used for comments in many programming languages?",
    "What is the main purpose of algorithms?",
    "What is the main purpose of algorithms?",
    "CLICK TO FINALIZE YOUR QUIZ"
]

let cat1option = [
    "A. Testing",
    "B. Deployment",
    "C. Maintenance",
    "D. Requirement analysis",
    "E. Implementation",

    "A. HTML",
    "B. Python",
    "C. CSS",
    "D. Java",
    "E. SQL",

    "A. Central Program Unit",
    "B. Central Processing Unit",
    "C. Computer Power Unit",
    "D. Control Processing Unit",
    "E. Core Performance Unit",

    "A. Queue",
    "B. Tree",
    "C. Stack",
    "D. Graph",
    "E. Array",

    "A. Writing new code",
    "B. Designing interfaces",
    "C. Removing errors from code",
    "D. Compiling software",
    "E. Testing hardware",

    "A. Compiler",
    "B. Browser",
    "C. Database",
    "D. Kernel",
    "E. Platform software",

    "A. User Interaction",
    "B. Unified Interface",
    "C. User Interface",
    "D. Universal Input",
    "E. User Integration",

    "A. %%",
    "B. **",
    "C. //",
    "D. <>",
    "E. @@",

    "A. Store data",
    "B. Design graphics",
    "C. Solve problems step-by-step",
    "D. Control hardware",
    "E. Manage users",

    "A. Cybersecurity",
    "B. Data storage",
    "C. Artificial intelligence",
    "D. Networking",
    "E. Web hosting",
]

let markscheme =[
    "D. Requirement analysis","C. CSS","B. Central Processing Unit","C. Stack",
    "C. Removing errors from code","E. Platform software","C. User Interface","C. //",
    "C. Solve problems step-by-step","C. Artificial intelligence"
]

let question = document.getElementById("question");
let optionA = document.getElementById("A");
let optionB = document.getElementById("B");
let optionC = document.getElementById("C");
let optionD = document.getElementById("D");
let optionE = document.getElementById("E");
question.textContent = cat1[0];
optionA.textContent = cat1option[0];
optionB.textContent = cat1option[1];
optionC.textContent = cat1option[2];
optionD.textContent = cat1option[3];
optionE.textContent = cat1option[4];

let optionindex=5;
let index = 1;
let answerindex = 0;
let getscores = document.getElementById("makescores");
button.addEventListener('click',function clicked(){

    let selected = document.querySelector('input[name="choice"]:checked');
    console.log(selected.value);
    question.textContent = cat1[index];
    optionA.textContent = cat1option[optionindex];
    optionB.textContent = cat1option[optionindex+1];
    optionC.textContent = cat1option[optionindex+2];
    optionD.textContent = cat1option[optionindex+3];
    optionE.textContent = cat1option[optionindex+4];
    selected.checked = false;
   if(index==10){
        let questionlogo = document.getElementById("questionlogo");
        questionlogo.textContent= "YOU HAVE REACHED THE END OF THE QUIZ"
   } 

    if(index==1){
        let question1 = document.getElementById("q1");
        let youroption1 = document.getElementById("o1");
        let answer1 = document.getElementById("a1");

        question1.textContent=cat1[0];
        answer1.textContent=markscheme[0];

        if(selected.value=="A"){
            youroption1.textContent = cat1option[0];
        }
        if(selected.value=="B"){
            youroption1.textContent = cat1option[1];
        }
        if(selected.value=="C"){
            youroption1.textContent = cat1option[2];
        }
        if(selected.value=="D"){
            youroption1.textContent = cat1option[3];
        }
        if(selected.value=="E"){
            youroption1.textContent = cat1option[4];
        } 
        if(!(youroption1.textContent == answer1.textContent)){
            let checkmark1 = document.getElementById("check1");
            checkmark1.textContent = "❌";
            checkmark1.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark1.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==2){
        let question2 = document.getElementById("q2");
        let youroption2 = document.getElementById("o2");
        let answer2 = document.getElementById("a2");

        question2.textContent=cat1[1];
        answer2.textContent=markscheme[1];

        if(selected.value=="A"){
            youroption2.textContent = cat1option[5];
        }
        if(selected.value=="B"){
            youroption2.textContent = cat1option[6];
        }
        if(selected.value=="C"){
            youroption2.textContent = cat1option[7];
        }
        if(selected.value=="D"){
            youroption2.textContent = cat1option[8];
        }
        if(selected.value=="E"){
            youroption2.textContent = cat1option[9];
        }
        if(!(youroption2.textContent == answer2.textContent)){
            let checkmark2 = document.getElementById("check2");
            checkmark2.textContent = "❌";
            checkmark2.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark2.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==3){
        let question3 = document.getElementById("q3");
        let youroption3 = document.getElementById("o3");
        let answer3 = document.getElementById("a3");

        question3.textContent=cat1[2];
        answer3.textContent=markscheme[2];

        if(selected.value=="A"){
            youroption3.textContent = cat1option[10];
        }
        if(selected.value=="B"){
            youroption3.textContent = cat1option[11];
        }
        if(selected.value=="C"){
            youroption3.textContent = cat1option[12];
        }
        if(selected.value=="D"){
            youroption3.textContent = cat1option[13];
        }
        if(selected.value=="E"){
            youroption3.textContent = cat1option[14];
        }
        if(!(youroption3.textContent == answer3.textContent)){
            let checkmark3 = document.getElementById("check3");
            checkmark3.textContent = "❌";
            checkmark3.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark3.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==4){
        let question4 = document.getElementById("q4");
        let youroption4 = document.getElementById("o4");
        let answer4 = document.getElementById("a4");

        question4.textContent=cat1[3];
        answer4.textContent=markscheme[3];

        if(selected.value=="A"){
            youroption4.textContent = cat1option[15];
        }
        if(selected.value=="B"){
            youroption4.textContent = cat1option[16];
        }
        if(selected.value=="C"){
            youroption4.textContent = cat1option[17];
        }
        if(selected.value=="D"){
            youroption4.textContent = cat1option[18];
        }
        if(selected.value=="E"){
            youroption4.textContent = cat1option[19];
        }
        if(!(youroption4.textContent == answer4.textContent)){
            let checkmark4 = document.getElementById("check4");
            checkmark4.textContent = "❌";
            checkmark4.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark4.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==5){
        let question5 = document.getElementById("q5");
        let youroption5 = document.getElementById("o5");
        let answer5 = document.getElementById("a5");

        question5.textContent=cat1[4];
        answer5.textContent=markscheme[4];

        if(selected.value=="A"){
            youroption5.textContent = cat1option[20];
        }
        if(selected.value=="B"){
            youroption5.textContent = cat1option[21];
        }
        if(selected.value=="C"){
            youroption5.textContent = cat1option[22];
        }
        if(selected.value=="D"){
            youroption5.textContent = cat1option[23];
        }
        if(selected.value=="E"){
            youroption5.textContent = cat1option[24];
        }
        if(!(youroption5.textContent == answer5.textContent)){
            let checkmark5 = document.getElementById("check5");
            checkmark5.textContent = "❌";
            checkmark5.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark5.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==6){
        let question6 = document.getElementById("q6");
        let youroption6 = document.getElementById("o6");
        let answer6 = document.getElementById("a6");

        question6.textContent=cat1[5];
        answer6.textContent=markscheme[5];

        if(selected.value=="A"){
            youroption6.textContent = cat1option[25];
        }
        if(selected.value=="B"){
            youroption6.textContent = cat1option[26];
        }
        if(selected.value=="C"){
            youroption6.textContent = cat1option[27];
        }
        if(selected.value=="D"){
            youroption6.textContent = cat1option[28];
        }
        if(selected.value=="E"){
            youroption6.textContent = cat1option[29];
        }
        if(!(youroption6.textContent == answer6.textContent)){
            let checkmark6 = document.getElementById("check6");
            checkmark6.textContent = "❌";
            checkmark6.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark6.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==7){
        let question7 = document.getElementById("q7");
        let youroption7 = document.getElementById("o7");
        let answer7 = document.getElementById("a7");

        question7.textContent=cat1[6];
        answer7.textContent=markscheme[6];

        if(selected.value=="A"){
            youroption7.textContent = cat1option[30];
        }
        if(selected.value=="B"){
            youroption7.textContent = cat1option[31];
        }
        if(selected.value=="C"){
            youroption7.textContent = cat1option[32];
        }
        if(selected.value=="D"){
            youroption7.textContent = cat1option[33];
        }
        if(selected.value=="E"){
            youroption7.textContent = cat1option[34];
        }
        if(!(youroption7.textContent == answer7.textContent)){
            let checkmark7 = document.getElementById("check7");
            checkmark7.textContent = "❌";
            checkmark7.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark7.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    
    if(index==8){
        let question8 = document.getElementById("q8");
        let youroption8 = document.getElementById("o8");
        let answer8 = document.getElementById("a8");

        question8.textContent=cat1[7];
        answer8.textContent=markscheme[7];

        if(selected.value=="A"){
            youroption8.textContent = cat1option[35];
        }
        if(selected.value=="B"){
            youroption8.textContent = cat1option[36];
        }
        if(selected.value=="C"){
            youroption8.textContent = cat1option[37];
        }
        if(selected.value=="D"){
            youroption8.textContent = cat1option[38];
        }
        if(selected.value=="E"){
            youroption8.textContent = cat1option[39];
        }
        if(!(youroption8.textContent == answer8.textContent)){
            let checkmark8 = document.getElementById("check8");
            checkmark8.textContent = "❌";
            checkmark8.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark8.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==9){
        let question9 = document.getElementById("q9");
        let youroption9 = document.getElementById("o9");
        let answer9 = document.getElementById("a9");

        question9.textContent=cat1[8];
        answer9.textContent=markscheme[8];

        if(selected.value=="A"){
            youroption9.textContent = cat1option[40];
        }
        if(selected.value=="B"){
            youroption9.textContent = cat1option[41];
        }
        if(selected.value=="C"){
            youroption9.textContent = cat1option[42];
        }
        if(selected.value=="D"){
            youroption9.textContent = cat1option[43];
        }
        if(selected.value=="E"){
            youroption9.textContent = cat1option[44];
        }
        if(!(youroption9.textContent == answer9.textContent)){
            let checkmark9 = document.getElementById("check9");
            checkmark9.textContent = "❌";
            checkmark9.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark9.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
    }
    if(index==10){
        console.log("ejfninfqa")
        let question10 = document.getElementById("q10");
        let youroption10 = document.getElementById("o10");
        let answer10 = document.getElementById("a10");

        question10.textContent=cat1[9];
        answer10.textContent=markscheme[9];

        if(selected.value=="A"){
            youroption10.textContent = cat1option[45];
        }
        if(selected.value=="B"){
            youroption10.textContent = cat1option[46];
        }
        if(selected.value=="C"){
            youroption10.textContent = cat1option[47];
        }
        if(selected.value=="D"){
            youroption10.textContent = cat1option[48];
        }
        if(selected.value=="E"){
            youroption10.textContent = cat1option[49];
        }
        if(!(youroption10.textContent == answer10.textContent)){
            let checkmark10 = document.getElementById("check10");
            checkmark10.textContent = "❌";
            checkmark10.style.border = "5px solid rgba(175, 0, 0, 1)";
            checkmark10.style.color = "rgba(175, 0, 0, 1)";
        }
        else{
            getscores.textContent = parseInt(getscores.textContent) + 1;
        }
        button.style.display = "none";
        finalbutton.style.display = "inline-block";
    }
    index = index+1;
    optionindex = optionindex+5;
});



let viewcorrection = document.getElementById("viewcorrection");
let feedback = document.getElementById("page4");


viewcorrection.addEventListener("click",function finalclicked(){
        let questionpage = document.getElementById("page3");
        let correctionpage = document.getElementById("page5");

        feedback.style.display="none";
        questionpage.style.display="none";
        correctionpage.style.display="inline-block";

});


finalbutton.addEventListener("click",function finalclicked(){
        let questionpage = document.getElementById("page3");
        let correctionpage = document.getElementById("page5");


        feedback.style.display="inline-block";
        questionpage.style.display="none";
        correctionpage.style.display="none";

});