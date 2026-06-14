<script>

/* ==========================
   LOADER
========================== */

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

if(loader){

setTimeout(()=>{

loader.style.opacity="0";
loader.style.visibility="hidden";

},2000);

}

});

/* ==========================
   FLOATING GOLD PARTICLES
========================== */

function createParticle(){

const particle=
document.createElement("div");

particle.classList.add("particle");

document.body.appendChild(particle);

const size=
Math.random()*5+2;

particle.style.width=size+"px";
particle.style.height=size+"px";

particle.style.left=
Math.random()*window.innerWidth+"px";

particle.style.bottom="-10px";

const duration=
Math.random()*5+4;

particle.animate([

{
transform:"translateY(0)",
opacity:1
},

{
transform:"translateY(-100vh)",
opacity:0
}

],{

duration:duration*1000,
easing:"linear"

});

setTimeout(()=>{

particle.remove();

},duration*1000);

}

setInterval(createParticle,250);

/* ==========================
   SCROLL REVEAL
========================== */

const observer=
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0)";

}

});

},{
threshold:.15
});

document
.querySelectorAll(
"section,.card,.stat-card"
)
.forEach(el=>{

el.style.opacity="0";

el.style.transform=
"translateY(60px)";

el.style.transition=
"all .9s ease";

observer.observe(el);

});

/* ==========================
   NAVBAR EFFECT
========================== */

window.addEventListener("scroll",()=>{

const nav=
document.querySelector("nav");

if(window.scrollY>50){

nav.style.background=
"rgba(0,0,0,.9)";

nav.style.boxShadow=
"0 0 20px rgba(246,176,0,.2)";

}

else{

nav.style.background=
"rgba(0,0,0,.5)";

nav.style.boxShadow="none";

}

});

/* ==========================
   CARD HOVER EFFECT
========================== */

document
.querySelectorAll(".card")
.forEach(card=>{

card.addEventListener(
"mousemove",
e=>{

const rect=
card.getBoundingClientRect();

const x=
e.clientX-rect.left;

const y=
e.clientY-rect.top;

const centerX=
rect.width/2;

const centerY=
rect.height/2;

const rotateX=
(y-centerY)/15;

const rotateY=
(centerX-x)/15;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.03)`;

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform=
"perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

});

console.log(
"🔥 VIJJU COOKING PRO EDITION LOADED"
);

</script>