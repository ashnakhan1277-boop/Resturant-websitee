const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Message Sent Successfully!");
    form.reset();
    const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
});
