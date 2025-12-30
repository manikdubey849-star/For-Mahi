document.addEventListener("DOMContentLoaded", () => {

    // ===== HEART FALL EFFECT =====
    const hc = document.querySelector(".heart-container");
    if(hc){
        for(let i=0;i<30;i++){
            const h = document.createElement("div");
            h.className = "heart";
            h.style.left = Math.random()*95 + "vw"; // leave small margin
            h.style.animationDuration = (4 + Math.random()*4) + "s";
            hc.appendChild(h);
        }
    }

    // ===== HEART BURST + TEXT REVEAL =====
    const heart = document.getElementById("burstHeart");
    const text = document.getElementById("surpriseText");
    if(heart && text && hc){
        heart.addEventListener("click", () => {

            // Burst hearts
            for(let i=0;i<20;i++){
                const h = document.createElement("div");
                h.className = "burst-heart";
                h.style.setProperty("--x", (Math.random()-0.5)*200 + "px");
                h.style.setProperty("--y", (Math.random()-0.5)*200 + "px");
                h.style.left = "50%";
                h.style.top = "45%";
                hc.appendChild(h);
                setTimeout(()=>h.remove(), 1200);
            }

            // Reveal message
            text.classList.remove("hidden");
            text.style.opacity = "0";
            text.style.transition = "opacity 1s ease";
            setTimeout(()=>{ text.style.opacity = "1"; }, 50);
        });
    }

    // ===== RECORD CLICK ON GIFT BUTTON =====
    const giftBtn = document.querySelector(".gift-btn");
    if(giftBtn){
        giftBtn.addEventListener("click", () => {
            localStorage.setItem("playMusic", "yes");
        });
    }
});

// ===== AUTOPLAY MUSIC ON HOME.HTML =====
window.addEventListener("load", () => {
    const music = document.getElementById("bgMusic");
    const shouldPlay = localStorage.getItem("playMusic");
    if(music && shouldPlay === "yes"){
        music.volume = 0.4;
        music.play().catch(()=>{});
        localStorage.removeItem("playMusic");
    }
});
