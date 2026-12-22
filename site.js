(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  const video = document.querySelector(".hero-media video");

  const INTEREST_LABELS = {
    "joint-repair": "joint repair",
    prp: "PRP therapy",
    hormones: "hormone optimization",
    "weight-loss": "medical weight loss",
    neuropathy: "neuropathy care",
    peptides: "peptide therapy",
    ozone: "ozone therapy",
    referral: "patient referral",
    workshop: "workshops and lunch-and-learns",
  };

  const SERVICE_PATHS = {
    "joint-repair": "services/joint-repair.html",
    prp: "services/prp.html",
    hormones: "services/hormones.html",
    "weight-loss": "services/weight-loss.html",
    neuropathy: "services/neuropathy.html",
    peptides: "services/peptides.html",
    ozone: "services/ozone.html",
  };

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (video) {
    video.muted = true;
    video.playsInline = true;
    video.play().catch(() => {});
  }

  const params = new URLSearchParams(window.location.search);
  const interest = params.get("interest");
  const banner = document.getElementById("interest-banner");
  if (banner && interest) {
    const label = INTEREST_LABELS[interest] || interest.replace(/-/g, " ");
    if (!banner.textContent.trim()) {
      banner.textContent =
        "You are asking about " + label + ". Tell us a little more in the form below.";
    }
    banner.hidden = false;
  }
  if (interest && window.location.hash === "#consult-form") {
    const formAnchor = document.getElementById("consult-form");
    if (formAnchor) {
      requestAnimationFrame(() => {
        formAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  const consultIframe = document.querySelector("#consult-form iframe");
  if (consultIframe && interest) {
    try {
      const embedUrl = new URL(consultIframe.src);
      embedUrl.searchParams.set("interest", interest);
      consultIframe.src = embedUrl.toString();
    } catch (_) {
      /* keep default embed URL */
    }
  }

  const doorPanel = document.querySelector("[data-door-finder]");
  if (doorPanel) {
    const resultEl = doorPanel.querySelector("[data-door-result]");
    const actions = doorPanel.querySelector("[data-door-actions]");
    const learn = doorPanel.querySelector("[data-door-learn]");
    const book = doorPanel.querySelector("[data-door-book]");

    doorPanel.querySelectorAll("[data-door-interest]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-door-interest");
        const label = INTEREST_LABELS[key] || key;
        const servicePath = SERVICE_PATHS[key] || "contact.html";
        if (resultEl) {
          resultEl.textContent =
            "Sounds like " + label + " is the right place to start.";
          resultEl.hidden = false;
        }
        if (learn) learn.setAttribute("href", servicePath);
        if (book) {
          book.setAttribute(
            "href",
            "contact.html?interest=" + encodeURIComponent(key) + "#consult-form"
          );
        }
        if (actions) actions.hidden = false;
      });
    });
  }
})();