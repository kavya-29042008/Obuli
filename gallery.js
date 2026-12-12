const gi=[...document.querySelectorAll(".gi")],lb=document.getElementById("lb"),li=document.getElementById("li"),lc=document.getElementById("lc");let k=0,x0=0;
const show=n=>{k=(n+gi.length)%gi.length;li.src=gi[k].querySelector("img").src;lc.innerHTML=gi[k].querySelector("figcaption").innerHTML;lb.classList.add("on")};
gi.forEach((g,n)=>g.onclick=()=>show(n));
document.getElementById("lx").onclick=()=>lb.classList.remove("on");document.getElementById("lp").onclick=()=>show(k-1);document.getElementById("ln").onclick=()=>show(k+1);
lb.onclick=e=>{if(e.target==lb)lb.classList.remove("on")};
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key=="Escape")lb.classList.remove("on");if(e.key=="ArrowLeft")show(k-1);if(e.key=="ArrowRight")show(k+1)});
lb.addEventListener("touchstart",e=>x0=e.touches[0].clientX);lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(d<0?k+1:k-1)});
