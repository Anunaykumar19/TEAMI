const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".site-nav");
menuButton?.addEventListener("click",()=>{
  const open=menuButton.getAttribute("aria-expanded")==="true";
  menuButton.setAttribute("aria-expanded",String(!open));
  navigation.classList.toggle("open",!open);
  document.body.classList.toggle("menu-open",!open);
});
document.querySelectorAll(".site-nav a").forEach(link=>link.addEventListener("click",()=>{
  menuButton?.setAttribute("aria-expanded","false");
  navigation?.classList.remove("open");
  document.body.classList.remove("menu-open");
}));
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach((element,index)=>{
  element.style.transitionDelay=`${Math.min(index%4,3)*70}ms`;
  observer.observe(element);
});
const glow=document.querySelector(".cursor-glow");
window.addEventListener("pointermove",event=>{
  if(!glow)return;
  glow.style.left=`${event.clientX}px`;
  glow.style.top=`${event.clientY}px`;
});
const portrait=document.querySelector(".portrait-placeholder");
const testImage=new Image();
testImage.src="assets/portrait.jpg";
testImage.onload=()=>{
  portrait.style.backgroundImage="linear-gradient(to top,rgba(9,9,11,.35),transparent 55%),url('assets/portrait.jpg')";
  portrait.style.backgroundSize="cover";
  portrait.style.backgroundPosition="center";
  portrait.innerHTML="";
};
document.getElementById("year").textContent=new Date().getFullYear();
