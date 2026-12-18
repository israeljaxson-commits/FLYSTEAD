const searchForm=document.querySelector("#searchForm");
const status=document.querySelector(".search-status");
const depart=document.querySelector("#depart");const returnDate=document.querySelector("#return");
const today=new Date();const first=new Date(today);first.setDate(today.getDate()+21);const last=new Date(first);last.setDate(first.getDate()+7);
const dateValue=(d)=>d.toISOString().slice(0,10);
depart.min=dateValue(today);depart.value=dateValue(first);returnDate.min=dateValue(first);returnDate.value=dateValue(last);
depart.addEventListener("change",()=>{returnDate.min=depart.value;if(returnDate.value<depart.value){const next=new Date(`${depart.value}T12:00:00`);next.setDate(next.getDate()+7);returnDate.value=dateValue(next)}});
document.querySelectorAll("[data-tab]").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll("[data-tab]").forEach(t=>t.classList.remove("active"));tab.classList.add("active");
  const hotel=tab.dataset.tab==="hotels";document.querySelector(".origin-field").style.display=hotel?"none":"";document.querySelector(".swap-button").style.display=hotel?"none":"";document.querySelector(".return-field").style.display=hotel?"none":"";
  document.querySelector("#destination").placeholder=hotel?"City or hotel":"City or airport";
}));
document.querySelector(".swap-button").addEventListener("click",()=>{const o=document.querySelector("#origin");const d=document.querySelector("#destination");[o.value,d.value]=[d.value,o.value]});
searchForm.addEventListener("submit",e=>{e.preventDefault();const d=document.querySelector("#destination").value.trim();if(!d){document.querySelector("#destination").focus();status.textContent="Add a destination to begin.";return}status.textContent=`Search ready for ${d}. Connect this form to a live widget.`});
const menuButton=document.querySelector(".menu-button");const nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("menu-open");menuButton.setAttribute("aria-expanded",String(open))});
document.querySelector("[data-scroll-search]").addEventListener("click",()=>searchForm.scrollIntoView({behavior:"smooth",block:"center"}));
