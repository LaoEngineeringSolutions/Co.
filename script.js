// =========================================
// LAO ENGINEERING SOLUTIONS
// script.js
// =========================================

// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "#071a30";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,.25)";

    } else {

        header.style.background = "rgba(10,35,66,.96)";
        header.style.boxShadow = "none";

    }

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ===============================
// SCROLL REVEAL
// ===============================

const revealElements = document.querySelectorAll(

".about, .service-card, .project-card, .stat-card, .contact-item"

);

function reveal(){

    revealElements.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".counter");

let started = false;

function counterAnimation(){

    const stats = document.querySelector(".stats");

    if(!stats) return;

    const top = stats.getBoundingClientRect().top;

    if(top < window.innerHeight-120 && !started){

        started = true;

        counters.forEach(counter=>{

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 120;

            function update(){

                count += speed;

                if(count < target){

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = target;

                }

            }

            update();

        });

    }

}

window.addEventListener("scroll", counterAnimation);

// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.classList.add("visible");

    }else{

        topButton.classList.remove("visible");

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

// ===============================
// HERO PARALLAX
// ===============================

window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero");

    hero.style.backgroundPositionY=window.scrollY*0.45+"px";

});

// ===============================
// BUTTON RIPPLE
// ===============================

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.classList.add("ripple");

this.appendChild(ripple);

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

setTimeout(()=>{

ripple.remove();

},600);

});

});

// ===============================
// LOADER
// ===============================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},700);

}

});

// ===============================
// RANDOM HERO QUOTES
// ===============================

const quotes=[

"Engineering Tomorrow.",

"Powering Innovation.",

"Design. Build. Inspire.",

"Precision Meets Creativity."

];

const heroTitle=document.querySelector(".hero h4");

if(heroTitle){

let i=0;

setInterval(()=>{

heroTitle.innerHTML=quotes[i];

i++;

if(i>=quotes.length){

i=0;

}

},3500);

}

// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("%cLAO ENGINEERING SOLUTIONS","color:#FFC300;font-size:22px;font-weight:bold;");

console.log("Website Loaded Successfully 🚀");