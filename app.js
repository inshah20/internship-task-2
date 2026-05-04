document.querySelectorAll(".offcanvas-body a").forEach(link => {
  link.addEventListener("click", () => {
    const sidebar = document.querySelector(".offcanvas.show");
    if (sidebar) {
      const closeBtn = sidebar.querySelector(".btn-close");
      if (closeBtn) closeBtn.click();
    }
  });
});


// Active page highlight
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".offcanvas-body a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.fontWeight = "bold";
    link.style.color = "#f4acb7";
  }
});


// Smooth page load animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "0.4s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});