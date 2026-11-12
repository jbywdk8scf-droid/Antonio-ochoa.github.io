document.addEventListener("DOMContentLoaded", () => {
  const year = new Date().getFullYear();
  const footer = document.querySelector(".resume-footer p");

  if (footer) {
    footer.textContent = `Let's connect — ${year}`;
  }
});
