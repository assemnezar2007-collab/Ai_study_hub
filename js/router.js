(function () {
  window.AIStudyHub = window.AIStudyHub || {};

  function parseRoute() {
    const raw = (window.location.hash || "#/").replace(/^#/, "");
    const clean = raw.startsWith("/") ? raw : "/" + raw;
    const parts = clean.split("/").filter(Boolean);

    if (parts.length === 0) {
      return { page: "home", params: {} };
    }
    if (parts[0] === "materials") {
      return { page: "materials", params: {} };
    }
    if (parts[0] === "study" && parts[1]) {
      return { page: "study", params: { fileId: parts[1] } };
    }
    if (parts[0] === "exam" && parts[1] === "results") {
      return { page: "results", params: {} };
    }
    if (parts[0] === "exam") {
      return { page: "exam", params: { fileId: parts[1] || null } };
    }
    return { page: "home", params: {} };
  }

  function navigate(path) {
    const target = path.startsWith("#") ? path : "#" + path;
    if (window.location.hash === target) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.AIStudyHub.router = {
    parseRoute,
    navigate,
  };
})();
