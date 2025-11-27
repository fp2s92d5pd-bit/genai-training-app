// Simple application state for now.
// We will expand this later with XP, lessonsCompleted, etc.
const appState = {
  currentView: "home",
};

// Show a particular view and update nav button styles
function showView(viewName) {
  appState.currentView = viewName;

  // Hide all sections
  const views = document.querySelectorAll(".view");
  views.forEach((section) => {
    section.style.display = "none";
  });

  // Show the selected section
  const activeSection = document.getElementById(`view-${viewName}`);
  if (activeSection) {
    activeSection.style.display = "block";
  }

  // Update nav button highlighting
  const navButtons = document.querySelectorAll(".nav-btn");
  navButtons.forEach((btn) => {
    const btnView = btn.getAttribute("data-view");
    if (btnView === viewName) {
      btn.classList.add("nav-btn-active");
    } else {
      btn.classList.remove("nav-btn-active");
    }
  });
}

// Initialise to the Home view when the page is ready
document.addEventListener("DOMContentLoaded", () => {
  showView("home");
});