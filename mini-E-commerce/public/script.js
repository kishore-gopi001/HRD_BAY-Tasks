// script.js
console.log("QuickCart JS loaded ✅");

// Example: Alert when user checks a product
document.addEventListener("DOMContentLoaded", () => {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(box => {
    box.addEventListener("change", (e) => {
      if (e.target.checked) {
        alert(`Added: ${e.target.closest('.product').querySelector('h3').textContent}`);
      }
    });
  });
});
