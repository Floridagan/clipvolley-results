'use strict'
const modes = {
  4: {views:[1260,840,960], top:1500, text:'TikTok led after four hours. See what happened by the next day.'},
  24:{views:[3520,4690,2910], top:5000, text:'Instagram passed TikTok by the end of day one. The early lead changed.'}
}
const switches = document.querySelectorAll('button[data-age]')
for (const btn of switches) btn.addEventListener('click', () => {
  const mode = modes[btn.dataset.age]
  for (const b of switches) b.setAttribute('aria-pressed',String(b===btn))
  document.querySelectorAll('.bar').forEach((row,i)=>{
    row.querySelector('strong').textContent=mode.views[i].toLocaleString('en-US')
    row.querySelector('.track span').style.width=(100*mode.views[i]/mode.top)+'%'
  })
  document.querySelector('#insight').textContent=mode.text
})
