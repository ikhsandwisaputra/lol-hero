import gsap from "gsap";

document.addEventListener("DOMContentLoaded", function () {
  let isIntroDone = false;
  const tl = gsap.timeline({
    // repeat: -1,
    // yoyo: true,
      onComplete: () => {
    isIntroDone = true; // ✅ buka lock setelah animasi intro selesai
  },
    defaults: { ease: "power4.inOut" }
    
  });
  const animasi2 = ()=>{

  // Animasi latar belakang masuk dengan blur dan scale untuk efek kedalaman
  tl.from(".bg", {
    opacity: 0,
    scale: 1.3,
    filter: "blur(20px)",
    duration: 1.8,
    stagger: 0.3,
  })
    // Karakter muncul dengan efek "jump-in" yang lebih bertenaga
    .from(
      ".karakter",
      {
        opacity: 0,
        y: 200,
        scale: 2.5,
        rotate: -15,
        filter: "brightness(0.5) saturate(0)", // Muncul dari gelap/tanpa warna
        duration: 1.2,
        ease: "back.in",
        stagger: 0.4,
      },
      "-=1.2" // Mulai sedikit setelah animasi background
    )

    // Teks muncul dengan efek "glitch" atau "slide-in" yang cepat dan tajam
    .from(
      [".text-pick", ".text-pick-2", ".text-wr", ".text-wr-2", ".name", ".role"],
      {
        opacity: 0,
        y: 30,
        skewX: -15, // Menambah efek miring yang dinamis
        filter: "blur(10px)",
        stagger: 0.1, // Stagger lebih cepat untuk kesan modern
        duration: 1,
      },
      "-=1.2" // Mulai hampir bersamaan dengan karakter
    );

   const cards = document.querySelectorAll(".bg");

let audioUnlocked = false;

cards.forEach((card) => {
  const img1 = card.querySelector(".karakter");
  const img2 = card.querySelector(".karakter-hover");
  const voices = card.querySelectorAll(".voice");
  const about = card.querySelector('.about')
  let lastVoiceIndex = -1;

  // fungsi play suara random
  function playRandomVoice() {
    if (!audioUnlocked) return; // jangan play kalau belum unlock
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * voices.length);
    } while (randomIndex === lastVoiceIndex);

    lastVoiceIndex = randomIndex;

    // stop semua dulu
    voices.forEach((v) => {
      v.pause();
      v.currentTime = 0;
    });

    voices[randomIndex].play().catch(() => {});
  }

  card.addEventListener("mouseenter", () => {
    if (!isIntroDone) return; 
    gsap.to(card, { flex: 4, duration: 0.7, ease: "power2.out" });
    cards.forEach((other) => {
      if (other !== card) {
        gsap.to(other, { flex: 1, duration: 0.7, ease: "power2.inOut" });
      }
    });

    gsap.to(img1, { opacity: 0,  duration: 0.7, ease: "power2.inOut" });
    gsap.to(img2, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" });
     // 🎮 Animasi PRO GAME STYLE untuk about
  gsap.fromTo(
    about,
    { opacity: 0, y: 50, scale: 0.8, filter: "blur(10px)" },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: 1,
      ease: "elastic.out(1, 0.5)",
      
    }
  );

    
    playRandomVoice();
  });

  card.addEventListener("mouseleave", () => {
    if (!isIntroDone) return; 
    // === stop semua suara saat mouse keluar ===
  voices.forEach((v) => {
    v.pause();
    v.currentTime = 0;
  });
    cards.forEach((c) => gsap.to(c, { flex: 1, duration: 0.7, ease: "power2.inOut" }));
    gsap.to(img2, { opacity: 0, scale: 1.25, duration: 0.7, ease: "power2.inOut" });
    gsap.to(img1, { opacity: 1, duration: 0.7, ease: "power2.out" });
  // 🚀 keluar dengan animasi fade + turun
  gsap.to(about, {
    opacity: 0,
    y: 50,
    scale: 0.8,
    filter: "blur(10px)",
    duration: 0.6,
    ease: "power3.in",
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  });
  });
});

// ============== UNLOCK DENGAN BUTTON ==============
document.getElementById("voiceUnlock").addEventListener("click", () => {
  document.querySelectorAll(".voice").forEach((v) => {
    v.play().then(() => {
      v.pause();
      v.currentTime = 0;
    }).catch(() => {});
  });
  audioUnlocked = true;

  // optional: ubah button jadi nonaktif / warna abu
  const btn = document.getElementById("voiceUnlock");
  btn.textContent = "✅";
  btn.disabled = true;
  btn.classList.add("bg-gray-400");
});

  }

animasi2();
});

