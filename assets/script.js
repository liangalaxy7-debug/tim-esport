const navbar = document.getElementById("main-navbar");
const toTop = document.getElementById("to-top");
window.onscroll = function () {
  if (window.pageYOffset > 50) {
    // Sudah scroll lebih dari 50px
    navbar.classList.add("navbar-fixed");
    navbar.classList.remove("bg-transparent");
    toTop.style.display = "flex";
  } else {
    // Masih di atas (scroll < 50px)
    navbar.classList.remove("navbar-fixed");
    navbar.classList.add("bg-transparent");
    toTop.style.display = "none";
  }
};