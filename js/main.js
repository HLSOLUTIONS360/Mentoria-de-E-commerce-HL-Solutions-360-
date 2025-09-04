
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
console.log('%cHL Solutions 360° - Loja Virtual', 'padding:6px 10px;border-radius:6px;background:#22d3ee;color:#0b1220;font-weight:700');
