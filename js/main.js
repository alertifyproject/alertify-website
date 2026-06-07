
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


}

/* ==========================
Close Menu After Click
========================== */

document.querySelectorAll(".nav-links a").forEach(link => {


link.addEventListener("click", () => {

    navLinks.classList.remove("active");

});


});

/* ==========================
Scroll Reveal Animation
========================== */

const reveals = document.querySelectorAll(".reveal");

function revealElements(){


reveals.forEach(element => {

    const windowHeight = window.innerHeight;

    const revealTop = element.getBoundingClientRect().top;

    const revealPoint = 120;

    if(revealTop < windowHeight - revealPoint){

        element.classList.add("active");

    }

});


}

window.addEventListener("scroll", revealElements);

revealElements();

/* ==========================
Navbar Scroll Effect
========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {


if(window.scrollY > 50){

    navbar.style.background =
    "rgba(15,23,42,0.95)";

    navbar.style.boxShadow =
    "0 10px 25px rgba(0,0,0,.3)";

}

else{

    navbar.style.background =
    "rgba(15,23,42,0.85)";

    navbar.style.boxShadow =
    "none";

}


});

/* ==========================
Active Navigation Highlight
========================== */

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {


let current = "";

sections.forEach(section => {

    const sectionTop =
    section.offsetTop - 150;

    const sectionHeight =
    section.clientHeight;

    if(window.scrollY >= sectionTop){

        current =
        section.getAttribute("id");

    }

});

navItems.forEach(link => {

    link.classList.remove("current");

    if(
        link.getAttribute("href") ===
        "#" + current
    ){

        link.classList.add("current");

    }

});


});

/* ==========================
Smooth Anchor Scrolling
========================== */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {


anchor.addEventListener("click", function(e){

    e.preventDefault();

    const target =
    document.querySelector(
        this.getAttribute("href")
    );

    if(target){

        window.scrollTo({

            top:
            target.offsetTop - 70,

            behavior:"smooth"

        });

    }

});


});

/* ==========================
Animated Counter
========================== */

const counters =
document.querySelectorAll(".counter");

const speed = 150;

const runCounter = () => {


counters.forEach(counter => {

    const target =
    +counter.getAttribute("data-target");

    const count =
    +counter.innerText;

    const increment =
    target / speed;

    if(count < target){

        counter.innerText =
        Math.ceil(count + increment);

        setTimeout(runCounter,15);

    }

    else{

        counter.innerText =
        target;

    }

});


};

/* ==========================
Counter Trigger
========================== */

let counterStarted = false;

window.addEventListener("scroll", () => {


const statsSection =
document.querySelector(".stats");

if(!statsSection) return;

const sectionTop =
statsSection.offsetTop - 400;

if(
    window.scrollY > sectionTop &&
    !counterStarted
){

    runCounter();

    counterStarted = true;
}


});

/* ==========================
Floating Effect
========================== */

const floatingItems =
document.querySelectorAll(".float");

floatingItems.forEach(item => {


item.style.animationDelay =
Math.random() * 2 + "s";


});

/* ==========================
Console Signature
========================== */

console.log(

"%cALERTify Project Website",
"color:#FACC15;font-size:18px;font-weight:bold;"

);

console.log(

"%cDeveloped by ALERTify Development Team",
"color:#3B82F6;font-size:12px;"

);
