const image = document.querySelector(".parallax-image");

window.addEventListener("scroll", () => {
  const speed = 0.3;
  const offset = window.pageYOffset * speed;
  image.style.transform = `translate(-50%, ${offset}px)`;
});
