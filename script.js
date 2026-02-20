document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  const state = {
    x: 0,
    y: 0
  };

  const MAX_TILT = 25;
  const PERSPECTIVE = 1200;
  const EASE = 0.08;

  cards.forEach(card => {
    card._rx = 0;
    card._ry = 0;
  });

  document.addEventListener("mousemove", (e) => {
    state.x = (e.clientX / window.innerWidth - 0.5) * 2;
    state.y = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    cards.forEach(card => {
      card._rx += ((-state.y * MAX_TILT) - card._rx) * EASE;
      card._ry += (( state.x * MAX_TILT) - card._ry) * EASE;

      card.style.transform = `
        perspective(${PERSPECTIVE}px)
        rotateX(${card._rx}deg)
        rotateY(${card._ry}deg)
        scale(1.05)
      `;

      card.style.boxShadow = `
        ${-card._ry * 2}px
        ${card._rx * 2}px
        40px
        rgba(241, 242, 245, 0.45)
      `;
    });

    requestAnimationFrame(animate);
  }

  animate();

  const overlay = document.getElementById("introOverlay");
  const music = document.getElementById("bgMusic");

  overlay.addEventListener("click", () => {
    music.play();

    overlay.style.opacity = 0;

    setTimeout(() => overlay.remove(), 750);
  });
});
