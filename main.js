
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

const modal = document.getElementById('myModal');
const openBtn = document.getElementById('yesBtn');
const closeBtn = document.querySelector('.close-btn');

// Open popup
openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
});

// Close popup
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
});

// Click outside to close
window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 500);
    }
});




