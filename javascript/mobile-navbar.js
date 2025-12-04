/* NavBar Responsivo */
class MobileNavbar {
  constructor(mobileMenu, navList, navLinks) {
    this.mobileMenu = document.querySelector(mobileMenu);
    this.navList = document.querySelector(navList);
    this.navLinks = document.querySelectorAll(navLinks);
    this.activeClass = "active";

    this.handleClick = this.handleClick.bind(this);
  }

  animateLinks() {
    this.navLinks.forEach((link, index) => {
      link.style.animation
        ? (link.style.animation = "")
        : (link.style.animation = `navLinkFade 0.5s ease forwards ${
            index / 7 + 0.3
          }s`);
    });
  }

  handleClick() {
    this.navList.classList.toggle(this.activeClass);
    this.mobileMenu.classList.toggle(this.activeClass);
    this.animateLinks();
  }

  addClickEvent() {
    this.mobileMenu.addEventListener("click", this.handleClick);
  }

  init() {
    if (this.mobileMenu) {
      this.addClickEvent();
    }
    return this;
  }
}

const mobileNavbar = new MobileNavbar(
  ".mobile-menu",
  ".nav-list",
  ".nav-list li",
);
mobileNavbar.init();

/* Dark Mode */ 
const btn = document.getElementById("btn-tema");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Troca do ícone
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "☀️"; // ícone de modo claro
  } else {
    btn.textContent = "🌙"; // ícone de modo escuro
  }
});

// ===== CAROUSEL =====
let index = 0;
const imagens = document.querySelectorAll(".carousel img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");


let autoplay; // variável para guardar o intervalo

function showImage(i) {
    imagens.forEach(img => img.classList.remove("active"));
    imagens[i].classList.add("active");
}

function startAutoplay() {
    autoplay = setInterval(() => {
        index = (index + 1) % imagens.length;
        showImage(index);
    }, 2000); // troca a cada 2s
}

function stopAutoplay() {
    clearInterval(autoplay);
}

// Botão usuário clicou ▶ parar autoplay
next.addEventListener("click", () => {
    stopAutoplay();
    index = (index + 1) % imagens.length;
    showImage(index);
});

prev.addEventListener("click", () => {
    stopAutoplay();
    index = (index - 1 + imagens.length) % imagens.length;
    showImage(index);
});

// Iniciar autoplay assim que carregar a página
startAutoplay();

// ===== CONTADOR DE CURTIDAS =====
let Likes = 0;
const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");
const heartsContainer = document.querySelector(".hearts-container");

likeBtn.addEventListener("click", () => {
    // contador
    Likes++;
    likeCount.textContent = `${Likes} Likes`;

    // Criar coração animado
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";

    // posição aleatória
    heart.style.left = `${(Math.random() * 40) - 20}px`;

    // adiciona no container
    heartsContainer.appendChild(heart);

    // remove após animação
    setTimeout(() => {
        heart.remove();
    }, 1000);
});


