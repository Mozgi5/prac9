
document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".menu-toggle"), nav = document.querySelector(".nav");
    if (toggle && nav) toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target) } }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    document.querySelectorAll("form[data-demo-form]").forEach(form => form.addEventListener("submit", e => { e.preventDefault(); const msg = form.querySelector(".form-message"); if (msg) { msg.textContent = "Спасибо! Ваша заявка принята (демонстрационный режим)."; msg.className = "form-message success"; } form.reset(); }));
});
