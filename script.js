const heartBtn = document.getElementById("heartBtn");
const secretBox = document.getElementById("secretBox");

function spawnHearts(x, y){
  for(let i=0;i<10;i++){
    const el = document.createElement("div");
    el.textContent = "❤";
    el.className = "mini-heart";
    document.body.appendChild(el);

    const dx = (Math.random() * 120 - 60);
    const dy = (Math.random() * -120 - 40);
    const s = 14 + Math.random() * 18;

    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.fontSize = s + "px";
    el.style.opacity = "1";

    el.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.9)`, opacity: 0 }
    ], { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" });

    setTimeout(() => el.remove(), 700);
  }
}

heartBtn.addEventListener("click", (e) => {
  const isHidden = secretBox.classList.contains("hidden");
  secretBox.classList.toggle("hidden");

  heartBtn.setAttribute("aria-expanded", String(isHidden));

  const rect = heartBtn.getBoundingClientRect();
  spawnHearts(rect.left + rect.width/2, rect.top + rect.height/2);
});

/* мини-сердечки стиль прямо из JS */
const style = document.createElement("style");
style.textContent = `
.mini-heart{
  position: fixed;
  z-index: 9999;
  transform: translate(-50%, -50%);
  color: rgba(255,105,135,0.95);
  pointer-events: none;
  text-shadow: 0 8px 18px rgba(0,0,0,0.2);
}
`;
document.head.appendChild(style);
