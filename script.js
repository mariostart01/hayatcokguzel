const nobutton = document.getElementById('butty2');

nobutton.addEventListener("mouseenter", () => {
  const maxX = window.innerWidth - nobutton.offsetWidth;
  const maxY = window.innerHeight - nobutton.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  nobutton.style.left = `${x}px`;
  nobutton.style.top = `${y}px`;
});


const yesbutton = document.getElementById('butty1');
yesbutton.addEventListener("click", () => {
    texty.textContent = "NENIMIN GÜCÜNÜ HİSSET ÇOCUĞUMMMMM!!!!!";
    butty1.style.display = "none";
    butty2.style.display = "none";
    gif1.style.display = "block";
    gif2.style.display = "block";
    kedo2.style.display = "none";
    subby.style.display = "none";
});


function heartPop(x, y) {
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";

    const dx = (Math.random() - 0.5) * 800 + "px";
    const dy = (Math.random() - 1) * 800 + "px";

    heart.style.setProperty("--x", dx);
    heart.style.setProperty("--y", dy);

    heart.style.left = x + "px";
    heart.style.top = y + "px";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}

function multiPop(x, y, times = 10, delay = 250) {
  let count = 0;

  const interval = setInterval(() => {
    heartPop(x, y);
    count++;

    if (count >= times) clearInterval(interval);
  }, delay);
}


yesbutton.addEventListener("click", (e) => {
  heartPop(e.clientX, e.clientY);
  setTimeout(() => {
    multiPop(e.clientX, e.clientY, 999, 1000);
  }, 200);
});