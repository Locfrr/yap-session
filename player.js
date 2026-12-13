document.querySelectorAll('.row').forEach(r=>{
 const a=r.querySelector('audio'),b=r.querySelector('.thumb'),bar=r.querySelector('.bar'),fill=bar.querySelector('span');
 b.addEventListener('click',()=>{if(a.paused){document.querySelectorAll('audio').forEach(x=>{if(x!==a)x.pause()});a.play()}else a.pause()});
 a.addEventListener('play',()=>r.classList.add('playing'));a.addEventListener('pause',()=>r.classList.remove('playing'));
 a.addEventListener('timeupdate',()=>{fill.style.width=(a.currentTime/a.duration*100||0)+'%';r.classList.toggle('started',a.currentTime>0)});
 bar.addEventListener('click',e=>{const x=bar.getBoundingClientRect();if(a.duration)a.currentTime=(e.clientX-x.left)/x.width*a.duration});
});
