// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    document.querySelector(
      this.getAttribute("href")
    ).scrollIntoView({

      behavior: "smooth"
    });

  });

});

// Navbar Scroll Effect

window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  if (window.scrollY > 50) {

    header.style.background =
    "rgba(10,15,10,0.95)";

  } else {

    header.style.background =
    "rgba(18,25,18,0.7)";
  }

});

// Typing Effect

const text =
"Web Developer | Front-End Designer | UI Creator";

let i = 0;

const typing =
document.getElementById("typing-text");

function typeEffect() {

  if (i < text.length) {

    typing.innerHTML += text.charAt(i);

    i++;

    setTimeout(typeEffect, 50);
  }
}

typing.innerHTML = "";

typeEffect();