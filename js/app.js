(function () {
  window.AIStudyHub = window.AIStudyHub || {};

  let toastTimeout = null;

  window.AIStudyHub.showToast = function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    if (toastTimeout) window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      el.classList.remove("show");
    }, 2400);
  };

  function updateNavbar(route) {
    const { store } = window.AIStudyHub;
    const overall = store.getOverallStats();

    const pill = document.getElementById("navProgressText");
    if (pill) {
      pill.textContent = `${overall.completedQuestions} / ${overall.totalQuestions}`;
    }

    document.querySelectorAll("[data-nav]").forEach((link) => {
      const target = link.getAttribute("data-nav");
      const active =
        target === route.page ||
        (target === "materials" && route.page === "study") ||
        (target === "exam" && route.page === "results");
      link.classList.toggle("active", active);
    });

    const drawer = document.getElementById("mobileDrawer");
    if (drawer) drawer.classList.remove("open");
  }

  function renderCurrentRoute() {
    const { router, views, cleanupExamTimer } = window.AIStudyHub;
    const appRoot = document.getElementById("app");
    if (!appRoot) return;

    if (typeof cleanupExamTimer === "function") {
      cleanupExamTimer();
    }

    const route = router.parseRoute();
    updateNavbar(route);

    // Trigger subtle entrance animation cleanly
    appRoot.style.animation = "none";
    void appRoot.offsetHeight;
    appRoot.style.animation = "";

    const viewFn = views[route.page] || views.home;
    viewFn(appRoot, route.params);
  }

  function initApp() {
    const { store, icons } = window.AIStudyHub;

    // Populate navbar icons cleanly
    const brandIcon = document.getElementById("brandIcon");
    if (brandIcon) brandIcon.innerHTML = icons.brain(22);

    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn) {
      menuBtn.innerHTML = icons.menu(20);
      menuBtn.addEventListener("click", () => {
        if (drawer) drawer.classList.toggle("open");
      });
    }

    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      if (icons[name]) el.innerHTML = icons[name](16);
    });

    // Keep navbar progress synced whenever storage changes
    store.subscribe(() => {
      updateNavbar(window.AIStudyHub.router.parseRoute());
    });

    window.addEventListener("hashchange", renderCurrentRoute);
    renderCurrentRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
