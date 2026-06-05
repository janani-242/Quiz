let user="",i=0,score=0,time=15,timer;

/* QUESTIONS */
const bank=[
{q:"CPU full form?",o:["Central Processing Unit","Control Unit","Core Unit","None"],a:"Central Processing Unit"},
{q:"RAM is?",o:["Memory","Software","Hardware","OS"],a:"Memory"},
{q:"Binary uses?",o:["0 and 1","1-9","A-Z","True only"],a:"0 and 1"},
{q:"HTTP is?",o:["Protocol","Language","OS","App"],a:"Protocol"},
{q:"OS example?",o:["Windows","Chrome","Java","Python"],a:"Windows"},
{q:"Cache is?",o:["Fast memory","Slow memory","Disk","Cloud"],a:"Fast memory"},
{q:"SQL is used for?",o:["Database","Gaming","Design","OS"],a:"Database"},
{q:"AI stands for?",o:["Artificial Intelligence","Auto Input","Advanced Internet","None"],a:"Artificial Intelligence"},
{q:"Compiler does?",o:["Convert code","Play","Design","Store"],a:"Convert code"},
{q:"IP stands for?",o:["Internet Protocol","Input Program","Internal Page","None"],a:"Internet Protocol"}
];

/* NAV */
function show(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

/* START */
function start(){
user=document.getElementById("name").value;
if(!user){alert("Enter Name");return;}
i=0;score=0;
show("quiz");
loadQ();
}

/* LOAD */
function loadQ(){
clearInterval(timer);
time=15;

let q=bank[i];
document.getElementById("timer").innerText="Time: 15s";
document.getElementById("qtext").innerText=`Q${i+1}: ${q.q}`;

document.getElementById("options").innerHTML=
q.o.map(o=>`<button class="quiz-btn" onclick="check('${o}')">${o}</button>`).join("");

timer=setInterval(()=>{
time--;
document.getElementById("timer").innerText="Time: "+time+"s";
if(time<=0) next();
},1000);
}

/* CHECK */
function check(ans){
if(ans===bank[i].a) score++;
next();
}

/* NEXT */
function next(){
clearInterval(timer);
i++;
if(i<10) loadQ();
else finish();
}

/* RESULT */
function finish(){

document.getElementById("score").innerText = score + "/10";

let badge = "BRONZE";

if(score >= 8){
badge = "GOLD 🏆";
}
else if(score >= 5){
badge = "SILVER 🥈";
}

document.getElementById("badge").innerText = badge;

fetch("https://inviting-gannet-50.hasura.app/v1/graphql", {
method: "POST",

headers: {
"Content-Type": "application/json",
"x-hasura-admin-secret": "Azffo5AwG44Qy6JLKsEvkM38ynY3luwzz73emwDCNawG8Ls4LOtHBUbvug5330M5",
"x-hasura-role": "admin"
},

body: JSON.stringify({
query: `
mutation InsertQuiz($name:String!, $dob:date!, $score:Int!) {
insert_quiz_one(object:{
name:$name,
dob:$dob,
score:$score
}) {
id
}
}
`,
variables: {
name: user,
dob: document.getElementById("dob").value,
score: score
}
})
})

.then(res => res.json())

.then(data => {
console.log(data);

if(data.errors){
alert(JSON.stringify(data.errors));
}
else{
alert("Saved Successfully");
show("result");
}
})

.catch(err => {
console.log(err);
alert("Connection Failed");
});
show("result");

}

/* CERT */
function showCert(){
document.getElementById("cname").innerText=user;
show("cert");
}

/* DOWNLOAD */
function downloadCert(){
html2canvas(document.getElementById("certBox")).then(canvas=>{
let a=document.createElement("a");
a.download="Quizora_Certificate.png";
a.href=canvas.toDataURL("image/png");
a.click();
});
}

