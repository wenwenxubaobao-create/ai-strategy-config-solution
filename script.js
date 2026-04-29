const viewButtons = document.querySelectorAll("[data-view]");
const panels = document.querySelectorAll("[data-panel]");
const toast = document.querySelector(".toast");
const modal = document.querySelector(".modal");
const openModalButton = document.querySelector("[data-open-modal]");
const closeModalButtons = document.querySelectorAll(".modal-close, .modal-cancel");
const confirmModalButton = document.querySelector(".modal-confirm");
const runDebugButton = document.querySelector(".run-debug");
const shotTabs = document.querySelectorAll(".shot-tab");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function setActiveView(viewName) {
  viewButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === viewName);
  });

  panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === viewName);
  });
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveView(button.dataset.view);
  });
});

if (openModalButton) {
  openModalButton.addEventListener("click", () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });
}

closeModalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
});

if (confirmModalButton) {
  confirmModalButton.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    showToast("已停用资源，并同步停用 2 条引用策略");
  });
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }
  });
}

if (runDebugButton) {
  runDebugButton.addEventListener("click", () => {
    setActiveView("debug");
    showToast("调试完成：已命中 MAX-用户-1-策略");
  });
}

shotTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const card = tab.closest(".screen-card");
    const target = tab.dataset.shotTarget;

    card.querySelectorAll(".shot-tab").forEach((item) => {
      item.classList.toggle("is-active", item === tab);
    });

    card.querySelectorAll(".screen-shot").forEach((shot) => {
      shot.classList.toggle("is-active", shot.dataset.shot === target);
    });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const navLinks = document.querySelectorAll(".site-nav a");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { threshold: [0.28, 0.55] }
);

sections.forEach((section) => {
  navObserver.observe(section);
});
