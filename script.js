/* Everest Cafe - Simple JS */

document.addEventListener("DOMContentLoaded", function () {

  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("show");
    });
  }

  // Menu filter (Menu page)
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".menu-item");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      items.forEach(function (item) {
        const category = item.getAttribute("data-category");

        if (filter === "all" || filter === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // FAQ toggle (Contact page)
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(function (q) {
    q.addEventListener("click", function () {
      const answer = q.nextElementSibling;

      if (answer.style.display === "block") {
        answer.style.display = "none";
      } else {
        answer.style.display = "block";
      }
    });
  });

  // Simple form check
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      const name = form.name.value;
      const email = form.email.value;
      const message = form.message.value;

      if (name === "" || email === "" || message === "") {
        e.preventDefault();
        alert("Please fill all required fields");
      } else {
        alert("Message sent successfully!");
      }
    });
  }

});