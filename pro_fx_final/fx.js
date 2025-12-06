
// Final Pro FX Animations
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.pro-fx-glow').forEach(el=>{
    el.style.opacity = "0";
    setTimeout(()=>{ el.style.transition='1s'; el.style.opacity='1'; }, 200);
  });
});
