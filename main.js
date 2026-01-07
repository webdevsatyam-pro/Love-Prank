
    const noBtnEl = document.getElementById("noBtn");

noBtnEl.addEventListener("mouseenter", (event) => {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const randomValueX = Math.floor(Math.random() * (screenWidth - 100)); 
  const randomValueY = Math.floor(Math.random() * (screenHeight - 100)); 

  noBtnEl.style.position = "absolute"; 
  noBtnEl.style.left = `${randomValueX}px`;
  noBtnEl.style.top = `${randomValueY}px`;
});




