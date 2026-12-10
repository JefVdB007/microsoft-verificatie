const form =
document.getElementById('loginForm');

form.addEventListener(
'submit',
function(e){

e.preventDefault();

const loading =
document.getElementById(
'loadingScreen'
);

loading.style.display =
'flex';

const bar =
document.getElementById(
'progressBar'
);

const text =
document.getElementById(
'loadingText'
);

const stappen = [

'Gebruiker controleren...',
'Beveiligingsstatus controleren...',
'Aanmelding controleren...',
'Resultaat voorbereiden...'

];

let index = 0;
let progress = 0;

const timer = setInterval(()=>{

progress += 25;

bar.style.width =
progress + '%';

text.innerText =
stappen[index];

index++;

if(progress >= 100){

clearInterval(timer);

window.location.href =
'resultaat.html';

}

},1000);

});
