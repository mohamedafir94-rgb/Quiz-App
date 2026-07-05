var questions=[
{question:'1. Largest planet?',A:'Earth',B:'Mars',C:'Jupiter',D:'Venus',answer:'C'},
{question:'2. Capital of France?',A:'Berlin',B:'Madrid',C:'Paris',D:'Rome',answer:'C'},
{question:'3. HTML stands for?',A:'Hyper Text Markup Language',B:'High Text',C:'Home Tool',D:'Hyper Tool',answer:'A'},
{question:'4. CSS used for?',A:'Styling',B:'Database',C:'Server',D:'OS',answer:'A'},
{question:'5. JS comments?',A:'//',B:'##',C:'**',D:'%%',answer:'A'},
{question:'6. Water formula?',A:'O2',B:'H2O',C:'CO2',D:'NaCl',answer:'B'},
{question:'7. Largest mammal?',A:'Elephant',B:'Blue Whale',C:'Tiger',D:'Giraffe',answer:'B'},
{question:'8. React is?',A:'DB',B:'Library',C:'OS',D:'Browser',answer:'B'},
{question:'9. Node.js runs on?',A:'Chrome V8',B:'MySQL',C:'PHP',D:'Java',answer:'A'},
{question:'10. console output?',A:'echo()',B:'print()',C:'console.log()',D:'write()',answer:'C'}
];
var current=0,score=0,time=15,timer;
function loadQuestion(){
document.getElementById('progress').innerText='Question '+(current+1)+' / '+questions.length;
document.getElementById('question').innerText=questions[current].question;
['A','B','C','D'].forEach(x=>document.getElementById(x).innerText=questions[current][x]);
document.getElementById('message').innerText='';
startTimer();
}
function startTimer(){
clearInterval(timer);time=15;document.getElementById('timer').innerText='Time Left: '+time;
timer=setInterval(function(){time--;document.getElementById('timer').innerText='Time Left: '+time;
if(time<=0){clearInterval(timer);nextQ();}},1000);}
function checkAnswer(op){
clearInterval(timer);
if(op===questions[current].answer){score++;document.getElementById('message').style.color='green';document.getElementById('message').innerText='Correct!';}
else{document.getElementById('message').style.color='red';document.getElementById('message').innerText='Wrong! Correct: '+questions[current].answer;}
setTimeout(nextQ,1000);
}
function nextQ(){current++;if(current<questions.length)loadQuestion();else document.querySelector('.quiz').innerHTML='<h1>Your Score: '+score+'/'+questions.length+'</h1><button onclick="location.reload()">Restart</button>';}
loadQuestion();
