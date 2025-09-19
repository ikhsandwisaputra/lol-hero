import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
 // Registrasi plugin  
  gsap.registerPlugin(ScrollTrigger);
window.addEventListener("load", () => {
  const cursor = document.querySelector(".cursor");

    // animasi mengikuti gerakan mouse
    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power2.out"
      });
    });

    // animasi saat klik
    window.addEventListener("click", () => {
      gsap.fromTo(cursor, 
        { scale: 1 }, 
        { scale: 1.8, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }
      );
    });

    // efek hover pada link & button
    const hoverTargets = document.querySelectorAll("a, button");
    hoverTargets.forEach(target => {
      target.addEventListener("mouseenter", () => {
        gsap.to(cursor, { scale: 2, duration: 0.3, ease: "power2.out" });
      });
      target.addEventListener("mouseleave", () => {
        gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out" });
      });
    });

  const links = document.querySelectorAll('.link');
  const text1 = document.querySelector('.text-1');
  const text2 = document.querySelector('.text-2');
  const text3 = document.querySelector('.text-3');
  const text4 = document.querySelector('.text-4');
  const text5 = document.querySelector('.text-5');
  const icon = document.querySelector('.icon');
  const text6 = document.querySelectorAll('.text-6');

  const tl = gsap.timeline();

  tl.from(links, {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.20
})
tl.from(text1, {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "power3.inOut",  
  }, 1.2)
tl.from(text2, {
    x: -200,
    opacity: 0,
    duration: 1.3,
    ease: "power3.inOut",      
  }, 1.8)
tl.from(text3, {
    x: 200,
    opacity: 0,
    duration: 1.3,
    ease: "power3.inOut",  
  }, 2.2)
tl.from(text4, {    
    opacity: 0,
    duration: 1.3,
    ease: "power3.inOut",  
  }, 2.8)
tl.from(text5, {
    y: 20,
    opacity: 0,
    duration: 1.3,
    ease: "power3.inOut",  
  }, 2.8)
// Fade-in sekali saja
gsap.from(icon, {
  x: 20,
  opacity: 0,
  duration: 1.5,
  ease: "power1.inOut",
  delay: 3.3,   // jeda sebelum masuk
  onComplete: () => {
    // Setelah fade in selesai → goyang infinite
    gsap.to(icon, {
      x: 5,
      duration: 1.5,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true
    });
  }
});
gsap.utils.toArray(text6).forEach((el) => {
  gsap.fromTo(el, 
    { opacity: 0, y: 200 },   // kondisi awal
    { 
      opacity: 1, 
      y: 0, 
      duration: 1, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "center center",   // animasi mulai saat elemen pas di tengah viewport
        end: "center top",        // selesai saat elemen naik ke atas viewport
        toggleActions: "play reverse play reverse",
        markers: false            // ubah ke true kalau mau lihat garis start/end
      }
    }
  );
});




});

