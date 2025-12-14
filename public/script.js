const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById("closeBtn");

const signinBtn = document.getElementById("signinBtn");
const signupBtn = document.getElementById("signupBtn");

const backdrop = document.getElementById("backdrop");

const signinModal = document.getElementById("signinModal");
const signupModal = document.getElementById("signupModal");

const modalCloseSignin = document.getElementById("modalCloseSignin");
const modalCloseSignup = document.getElementById("modalCloseSignup");

hamburger.addEventListener("click", () => {
  sidebar.classList.add("open");
  hamburger.classList.add("hidden");
});

closeBtn.addEventListener("click", () => {
  sidebar.classList.remove("open");
  hamburger.classList.remove("hidden");
});

signinBtn.addEventListener("click", () => {
  signinModal.style.display = "flex";
  backdrop.style.display = "block";
  sidebar.classList.remove("open");
  hamburger.classList.remove("hidden");
});

signupBtn.addEventListener("click", () => {
  signupModal.style.display = "flex";
  backdrop.style.display = "block";
  sidebar.classList.remove("open");
  hamburger.classList.remove("hidden");
});

modalCloseSignin.addEventListener("click", () => {
  signinModal.style.display = "none";
  backdrop.style.display = "none";
});

modalCloseSignup.addEventListener("click", () => {
  signupModal.style.display = "none";
  backdrop.style.display = "none";
});

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById('about_box');
  const counter = document.getElementById('charCount');
  counter.textContent = box.value.length;
  box.addEventListener('input', () => {
    counter.textContent = box.value.length;
  });
});
