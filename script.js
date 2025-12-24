document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".circle-container div");

  // Cria a caixa de mensagem
  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  document.body.appendChild(tooltip);

  items.forEach(item => {
    item.addEventListener("mouseenter", (e) => {
      const message = item.getAttribute("data-msg");

      tooltip.textContent = message;
      tooltip.style.opacity = "1";

      const rect = item.getBoundingClientRect();

      tooltip.style.left =
        rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + "px";

      tooltip.style.top =
        rect.top - tooltip.offsetHeight - 12 + "px";
    });

    item.addEventListener("mouseleave", () => {
      tooltip.style.opacity = "0";
    });
  });
});
