function nextPage(pageNumber) {
    const pages = document.querySelectorAll(".page");
    const nextPageElement = document.getElementById("page" + pageNumber);

    if (!nextPageElement) {
        return;
    }

    pages.forEach(page => page.classList.remove("active"));
    nextPageElement.classList.add("active");
    nextPageElement.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function yesClicked() {
    for (let i = 0; i < 80; i++) {
        createHeartBurst();
    }

    alert("YAY!! \u{1F496} You just made me the happiest person ever!");

    setTimeout(() => {
        nextPage(3);
    }, 800);
}

const noBtn = document.getElementById("noBtn");

if (noBtn) {
    noBtn.addEventListener("mouseenter", moveNoButton);
    noBtn.addEventListener("touchstart", function(e) {
        e.preventDefault();
        moveNoButton();
    });
}

function moveNoButton() {
    if (!noBtn) {
        return;
    }

    const maxX = Math.max(0, window.innerWidth - noBtn.offsetWidth - 20);
    const maxY = Math.max(0, window.innerHeight - noBtn.offsetHeight - 20);

    const x = 10 + Math.random() * maxX;
    const y = 10 + Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

const heartsContainer = document.getElementById("hearts");

function createFloatingHeart() {
    if (!heartsContainer) {
        return;
    }

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "&hearts;";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createFloatingHeart, 300);

function createHeartBurst() {
    const heart = document.createElement("div");

    heart.innerHTML = "&hearts;";
    heart.style.position = "fixed";
    heart.style.left = (window.innerWidth / 2) + "px";
    heart.style.top = (window.innerHeight / 2) + "px";
    heart.style.fontSize = "30px";
    heart.style.pointerEvents = "none";
    heart.style.transition = "1s";
    heart.style.color = "#ff006e";

    document.body.appendChild(heart);

    const angle = Math.random() * Math.PI * 2;
    const distance = 250 + Math.random() * 200;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    requestAnimationFrame(() => {
        heart.style.transform = `translate(${x}px, ${y}px) scale(0)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => {
        heart.remove();
    }, 1000);
}
