
const $ = (q, ctx=document) => ctx.querySelector(q);
const $$ = (q, ctx=document) => Array.from(ctx.querySelectorAll(q));

// Mobile menu
function toggleMenu(){ $('#mobileMenu').classList.toggle('hidden'); }
$('#menuBtn')?.addEventListener('click', toggleMenu);

// Footer year (safe: só escreve se o elemento existir)
$('#year')?.textContent = new Date().getFullYear();

/* -------- Modal Vídeo (lazy) -------- */
const modal = $('#videoModal');
const frame = $('#videoFrame');
const openBtn = document.querySelector('[data-open-modal]');

function openModal(){
  modal.classList.remove('hidden');
  frame.src = 'https://www.youtube.com/embed/4S0EevS5i2M?autoplay=1&rel=0'; // altere para o vídeo oficial
}
function closeModal(){
  frame.src = '';
  modal.classList.add('hidden');
}

openBtn?.addEventListener('click', openModal);
document.querySelector('[data-close-modal]')?.addEventListener('click', closeModal);
document.querySelector('.close-modal')?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });

/* -------- Smooth scroll -------- */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href');
    if(id.length > 1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
