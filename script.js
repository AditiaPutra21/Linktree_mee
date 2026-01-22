const card = document.getElementById("card");
const themeBtn = document.getElementById("themeBtn");
const hoverSound = document.getElementById("hoverSound");

// 3D Tilt Effect
document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 25;
  const y = (window.innerHeight / 2 - e.clientY) / 25;
  card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

document.addEventListener("mouseleave", () => {
  card.style.transform = "rotateY(0deg) rotateX(0deg)";
});

// Sound Hover Effect
document.querySelectorAll(".link").forEach(link => {
  link.addEventListener("mouseenter", () => {
    hoverSound.currentTime = 0;
    hoverSound.play();
  });
});

// Ripple Effect
document.querySelectorAll(".link").forEach(btn => {
  btn.addEventListener("click", function(e){
    const ripple = document.createElement("span");
    ripple.style.position = "absolute";
    ripple.style.width = "20px";
    ripple.style.height = "20px";
    ripple.style.background = "white";
    ripple.style.borderRadius = "50%";
    ripple.style.opacity = "0.6";
    ripple.style.left = e.offsetX + "px";
    ripple.style.top = e.offsetY + "px";
    ripple.style.transform = "scale(0)";
    ripple.style.transition = "0.6s";
    this.appendChild(ripple);

    setTimeout(() => {
      ripple.style.transform = "scale(15)";
      ripple.style.opacity = "0";
    }, 10);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Dark / Light Mode
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// Typing Effect (Hacker Style)
const text = ">> Welcome to my Linktree ⚡ Ikuti Media Sosial Lainnya Disini !";
let index = 0;
function typing(){
  if(index < text.length){
    document.getElementById("typing").textContent += text.charAt(index);
    index++;
    setTimeout(typing, 50);
  }
}
typing();
