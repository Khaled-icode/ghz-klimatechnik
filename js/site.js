const header=document.querySelector(".site-header");
const updateHeader=()=>header?.classList.toggle("is-scrolled",window.scrollY>12);
updateHeader();
window.addEventListener("scroll",updateHeader,{passive:true});

document.querySelectorAll("[data-menu-toggle]").forEach((button)=>{
  const menu=document.getElementById(button.getAttribute("aria-controls"));
  if(!menu)return;
  const close=()=>{button.setAttribute("aria-expanded","false");menu.classList.remove("is-open")};
  button.addEventListener("click",()=>{const open=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!open));menu.classList.toggle("is-open",!open)});
  menu.querySelectorAll("a").forEach((link)=>link.addEventListener("click",close));
  document.addEventListener("keydown",(event)=>{if(event.key==="Escape")close()});
  document.addEventListener("click",(event)=>{if(button.getAttribute("aria-expanded")==="true"&&!menu.contains(event.target)&&!button.contains(event.target))close()});
});

const revealItems=document.querySelectorAll("main section,main>.container,.card,.step,.metric,.quote,.faq details,.region-panel");
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const revealObserver=new IntersectionObserver((entries)=>entries.forEach((entry)=>{entry.target.classList.toggle("is-visible",entry.isIntersecting)}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  revealItems.forEach((item,index)=>{item.classList.add("reveal");item.style.setProperty("--reveal-delay",`${Math.min(index%4,3)*90}ms`);revealObserver.observe(item)});
}else revealItems.forEach((item)=>item.classList.add("is-visible"));

const form=document.querySelector("[data-contact-form]");
if(form)form.addEventListener("submit",(event)=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const subject=encodeURIComponent("Anfrage über die GHZ-Website");const body=encodeURIComponent("Name: "+data.get("name")+"\nE-Mail: "+data.get("email")+"\nTelefon: "+(data.get("phone")||"keine Angabe")+"\n\nNachricht:\n"+data.get("message"));window.location.href="mailto:ghz-klimatechnik@hotmail.com?subject="+subject+"&body="+body});