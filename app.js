document.addEventListener("DOMContentLoaded",()=>{
 document.querySelectorAll("[data-confirm]").forEach(x=>x.addEventListener("click",e=>{if(!confirm(x.dataset.confirm))e.preventDefault()}));
 document.querySelectorAll(".flash").forEach(x=>setTimeout(()=>x.remove(),4500));
});
