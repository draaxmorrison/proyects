const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const SIZE = 20;
let snake = [{x:10,y:10}];
let dir = {x:1,y:0};
let food = randomFood();
let score = 0;

function randomFood(){
  return {
    x: Math.floor(Math.random()*20),
    y: Math.floor(Math.random()*20)
  };
}
document.addEventListener('keydown', e => {
  if(e.key==='ArrowUp'    && dir.y===0) dir={x:0,y:-1};
  if(e.key==='ArrowDown'  && dir.y===0) dir={x:0,y:1};
  if(e.key==='ArrowLeft'  && dir.x===0) dir={x:-1,y:0};
  if(e.key==='ArrowRight' && dir.x===0) dir={x:1,y:0};
});
function update(){
  const head = {x:snake[0].x+dir.x, y:snake[0].y+dir.y};
  if(head.x<0||head.x>=20||head.y<0||head.y>=20||
     snake.some(s=>s.x===head.x&&s.y===head.y)){
    alert('¡Juego terminado! Puntos: '+score);
    snake=[{x:10,y:10}]; dir={x:1,y:0}; score=0;
    document.getElementById('score').textContent='Puntos: 0';
    return;
  }
  snake.unshift(head);
  if(head.x===food.x && head.y===food.y){
    score++; food=randomFood();
    document.getElementById('score').textContent='Puntos: '+score;
  } else snake.pop();
}
function draw(){
  ctx.fillStyle='#16213e'; ctx.fillRect(0,0,400,400);
  ctx.fillStyle='#a8edea';
  food && ctx.fillRect(food.x*SIZE,food.y*SIZE,SIZE-2,SIZE-2);
  snake.forEach((s,i)=>{
    ctx.fillStyle = i===0 ? '#4ade80' : '#22c55e';
    ctx.fillRect(s.x*SIZE,s.y*SIZE,SIZE-2,SIZE-2);
  });
}
setInterval(()=>{ update(); draw(); }, 150);