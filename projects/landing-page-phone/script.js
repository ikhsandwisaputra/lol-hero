import gsap from "gsap";

const link = document.querySelector('.tes');

gsap.to(link, 
    {
        y: 300, duration: 1, 
    })