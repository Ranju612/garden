const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const rows = 10, cols = 10;
let player = { x: 0, y: 0 };
let exit = { x: 9, y: 9 };
let maze = [];
let level = 1;
let timeLeft = 120; // 2 minutes per level

function generateMaze() {
  maze = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => (Math.random() > 0.7 ? 1 : 0))
  );
  maze[0][0] = 0;
  maze[rows-1][cols-1] = 0;
  player = { x: 0, y: 0 };
  timeLeft = 120;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cell = canvas.width / cols;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      ctx.fillStyle = maze[y][x] ? "#222" : "#eee";
      ctx.fillRect(x*cell, y*cell, cell-2, cell-2);
    }
  }
  ctx.fillStyle = "gold";
  ctx.fillRect(player.x*cell, player.y*cell, cell-2, cell-2);
  ctx.fillStyle = "lime";
  ctx.fillRect(exit.x*cell, exit.y*cell, cell-2, cell-2);
}

// Move player automatically every 5 seconds randomly (black box moves)
setInterval(()=>{
  const directions = [[0,1],[0,-1],[1,0],[-1,0]];
  const [dx,dy] = directions[Math.floor(Math.random()*4)];
  const nx = player.x + dx;
  const ny = player.y + dy;
  if(nx>=0 && nx<cols && ny>=0 && ny<rows && maze[ny][nx]===0) {
    player.x = nx; player.y = ny; draw();
  }
  if(player.x===exit.x && player.y===exit.y) {
    alert(`Level ${level} complete!`);
    level++;
    // Placeholder: Add your ad code here
    generateMaze();
  }
}, 5000);

document.addEventListener('keydown', e=>{
  let nx=player.x, ny=player.y;
  if(e.key==='ArrowUp') ny--;
  if(e.key==='ArrowDown') ny++;
  if(e.key==='ArrowLeft') nx--;
  if(e.key==='ArrowRight') nx++;
  if(nx>=0 && nx<cols && ny>=0 && ny<rows && maze[ny][nx]===0){
    player.x=nx; player.y=ny; draw();
  }
});

document.querySelectorAll('.mobile-controls button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const dir = btn.dataset.dir;
    let nx=player.x, ny=player.y;
    if(dir==='up') ny--;
    if(dir==='down') ny++;
    if(dir==='left') nx--;
    if(dir==='right') nx++;
    if(nx>=0 && nx<cols && ny>=0 && ny<rows && maze[ny][nx]===0){
      player.x=nx; player.y=ny; draw();
    }
  });
});

generateMaze();
draw();

// Timer countdown
setInterval(()=>{
  timeLeft--;
  if(timeLeft<=0){
    alert('Time up! Try again.');
    generateMaze();
    draw();
  }
},1000);
