(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('inview');io.unobserve(e.target)}})},{threshold:.08});document.querySelectorAll('.heading,.save,nav>a,.wechat,.copy-row').forEach(e=>io.observe(e))}
const btn=document.querySelector('#copy'),status=document.querySelector('#status');
btn?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('@JAMLIN125');status.textContent='Copied @JAMLIN125';btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy Telegram handle',2500)}catch{status.textContent='Please copy: @JAMLIN125'}});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details').forEach(other=>{if(other!==d)other.open=false})}));
})();
