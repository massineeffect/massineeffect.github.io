const b=document.getElementById('book');
function r(n){return Math.floor(Math.random()*n)}
function draw(){let m=100+r(5)/20,h='';for(let i=4;i>0;i--)h+=`<tr><td></td><td class="down">${(m+i*.05).toFixed(2)}</td><td class="down">${10+r(490)}</td></tr>`;
for(let i=1;i<5;i++)h+=`<tr><td class="up">${10+r(490)}</td><td class="up">${(m-i*.05).toFixed(2)}</td><td></td></tr>`;b.innerHTML=h}
draw();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(draw,1200);
