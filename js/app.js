const toast = document.querySelector("#toast");
let toastTimer;
function notify(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1900);
}
document.querySelectorAll(".filter-panel").forEach(panel=>{
  panel.querySelectorAll(".section-heading").forEach(button=>{
    button.addEventListener("click",()=>{
      const content=button.nextElementSibling;
      content.classList.toggle("collapsed");
      const arrow=button.querySelector("span:last-child");
      if(arrow && !arrow.classList.contains("count")) arrow.textContent=content.classList.contains("collapsed")?"⌄":"⌃";
    });
  });
  panel.querySelectorAll(".chip").forEach(chip=>{
    chip.addEventListener("click",()=>{
      chip.classList.toggle("active");
      const count=panel.querySelector('[data-section="brand"] .count');
      if(count){const n=panel.querySelectorAll('[data-section="brand"] .chip.active').length;count.textContent=n||"";count.style.display=n?"grid":"none";}
    });
  });
  panel.querySelectorAll(".swatch").forEach(swatch=>{
    swatch.addEventListener("click",()=>{
      panel.querySelectorAll(".swatch").forEach(s=>s.classList.remove("selected"));
      swatch.classList.add("selected");
    });
  });
  const slider=panel.querySelector(".price-slider");
  const maxOutput=panel.querySelector(".max-value");
  function updateRange(){
    const min=Number(slider.min),max=Number(slider.max),value=Number(slider.value);
    const pct=((value-min)/(max-min))*100;
    slider.style.setProperty("--range",pct+"%");
    maxOutput.textContent=value.toLocaleString("en-IN");
  }
  slider.addEventListener("input",updateRange);updateRange();

  panel.querySelector(".filter-search").addEventListener("input",event=>{
    const term=event.target.value.trim().toLowerCase();
    panel.querySelectorAll(".filter-section").forEach(section=>{
      const heading=section.querySelector(".section-heading b")?.textContent.toLowerCase()||"";
      const values=[...section.querySelectorAll("label,.chip")].map(el=>el.textContent.toLowerCase()).join(" ");
      section.hidden=!!term && !(heading.includes(term)||values.includes(term));
    });
  });
  panel.querySelector(".clear-btn").addEventListener("click",()=>{
    panel.querySelectorAll('input[type="radio"]').forEach(input=>input.checked=input.value==="All");
    panel.querySelectorAll('input[type="checkbox"]').forEach(input=>input.checked=false);
    panel.querySelectorAll(".chip").forEach(chip=>chip.classList.remove("active"));
    panel.querySelectorAll(".swatch").forEach(s=>s.classList.remove("selected"));
    panel.querySelector(".filter-search").value="";
    panel.querySelectorAll(".filter-section").forEach(section=>section.hidden=false);
    panel.querySelector(".sort-select").selectedIndex=0;
    slider.value=slider.max;updateRange();
    const count=panel.querySelector('[data-section="brand"] .count');
    if(count){count.textContent="";count.style.display="none";}
    notify("All filters have been reset!");
  });
  panel.querySelector(".apply-btn").addEventListener("click",()=>{
    const category=panel.querySelector('input[type="radio"]:checked')?.value||"All";
    const brands=[...panel.querySelectorAll(".chip.active")].map(x=>x.textContent);
    notify(`Filters applied · ${category}${brands.length?" · "+brands.join(", "):""}`);
  });
  panel.querySelector(".close-btn").addEventListener("click",()=>{
    panel.classList.toggle("is-closed");
    notify(panel.classList.contains("is-closed")?"Filter panel hidden":"Filter panel restored");
  });
});
document.querySelectorAll(".search-filter-btn").forEach(btn=>{
  btn.addEventListener("click",()=>btn.closest(".filter-panel").querySelector(".filter-search").focus());
});
