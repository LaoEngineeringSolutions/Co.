// ===========================================
// LAO ENGINEERING SOLUTIONS
// script.js
// ===========================================

// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ===============================
// ACTIVE NAVIGATION
// ===============================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link=>{

    if(link.href===window.location.href){

        link.classList.add("active");

    }

});

// ===============================
// SCROLL REVEAL
// ===============================

const reveals = document.querySelectorAll(

".service-card, .project-card, .stat-card, .about, .why-us, .contact-preview"

);

function reveal(){

    const windowHeight = window.innerHeight;

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".stat-card h2");

let started = false;

function startCounter(){

    if(started) return;

    const stats = document.querySelector(".stats");

    if(!stats) return;

    const trigger = stats.getBoundingClientRect().top;

    if(trigger < window.innerHeight-100){

        started = true;

        counters.forEach(counter=>{

            const target = counter.innerText;

            const number = parseInt(target);

            if(isNaN(number)) return;

            let count = 0;

            const speed = number / 120;

            const update = ()=>{

                count += speed;

                if(count < number){

                    counter.innerText = Math.floor(count)+"+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = number+"+";

                }

            }

            update();

        });

    }

}

window.addEventListener("scroll", startCounter);

startCounter();

// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.classList.add("show");

    }else{

        topButton.classList.remove("show");

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons = document.querySelectorAll("button");

buttons.forEach(button=>{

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
// HERO TYPING EFFECT
// ===============================

const heroTitle=document.querySelector(".hero h1");

if(heroTitle){

const text=heroTitle.innerHTML;

heroTitle.innerHTML="";

let i=0;

function typing(){

    if(i<text.length){

        heroTitle.innerHTML+=text.charAt(i);

        i++;

        setTimeout(typing,35);

    }

}

typing();

}

// ===============================
// IMAGE HOVER ZOOM
// ===============================

const images=document.querySelectorAll(".project-card img");

images.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});

// ===============================
// PRELOADER SUPPORT
// ===============================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.classList.add("loader-hidden");

setTimeout(()=>{

loader.remove();

},700);

}

});

console.log("================================");

console.log("LAO ENGINEERING SOLUTIONS");

console.log("Website Loaded Successfully");

console.log("Created by Ivan Lao");

console.log("================================");