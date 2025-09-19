const startBtn = document.getElementById('startBtn');
const playerNameInput = document.getElementById('playerName');
const welcome = document.getElementById('welcome');
const gameArea = document.getElementById('gameArea');
const displayName = document.getElementById('displayName');
const moves = document.querySelectorAll('.move');
const resultDiv = document.getElementById('result');
const scorePlayer = document.getElementById('scorePlayer');
const scoreComp = document.getElementById('scoreComp');
const resetBtn = document.getElementById('resetBtn');


let player = { name: '', score: 0 };
let comp = { score: 0 };


startBtn.addEventListener('click', () => {
const name = playerNameInput.value.trim() || 'Jugador';
player.name = name;
displayName.textContent = name;
welcome.classList.add('hidden');
gameArea.classList.remove('hidden');
});


function compChoice(){
const opts = ['piedra','papel','tijera'];
return opts[Math.floor(Math.random()*opts.length)];
}


function decide(p, c){
if(p === c) return 'empate';
if((p==='piedra' && c==='tijera') || (p==='papel' && c==='piedra') || (p==='tijera' && c==='papel')) return 'gana';
return 'pierde';
}


moves.forEach(btn => {
btn.addEventListener('click', () => {
const my = btn.dataset.move;
const pc = compChoice();
const res = decide(my, pc);
if(res==='gana') { player.score++; resultDiv.textContent = `${player.name} gana — ${my} vence a ${pc}` }
else if(res==='pierde'){ comp.score++; resultDiv.textContent = `PC gana — ${pc} vence a ${my}` }
else { resultDiv.textContent = `Empate — ambos eligieron ${my}` }
scorePlayer.textContent = player.score;
scoreComp.textContent = comp.score;
})
});


resetBtn.addEventListener('click', ()=>{
player.score = 0; comp.score = 0;
scorePlayer.textContent = '0'; scoreComp.textContent = '0';
resultDiv.textContent = 'Elige una opción';
welcome.classList.remove('hidden');
gameArea.classList.add('hidden');
playerNameInput.value = '';
});