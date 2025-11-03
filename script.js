// Simple smooth scroll for better reading UX
document.querySelectorAll("h2").forEach(h2 => {
  h2.addEventListener("click", () => {
    h2.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

// Console intro message
console.log("📘 Closed-Loop BCI Paper Viewer loaded successfully!");