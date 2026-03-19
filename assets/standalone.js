(() => {
  let toastTimer = null;

  const showToast = (messageText) => {
    let toast = document.querySelector(".standalone-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "standalone-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = messageText;
    toast.classList.add("is-visible");

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4200);
  };

  const bindNewsletterForms = () => {
    document.querySelectorAll('form[data-framer-name="Newsletter Form"]').forEach((form) => {
      if (form.dataset.standaloneBound === "true") {
        return;
      }

      form.dataset.standaloneBound = "true";

      let message = form.querySelector(".standalone-form-message");
      if (!message) {
        message = document.createElement("p");
        message.className = "standalone-form-message";
        message.hidden = true;
        form.appendChild(message);
      }

      form.addEventListener(
        "submit",
        (event) => {
          event.preventDefault();
          event.stopImmediatePropagation();

          const emailInput = form.querySelector('input[type="email"]');
          const emailValue = emailInput?.value?.trim();

          message.hidden = false;
          message.textContent = emailValue
            ? `Saved locally: ${emailValue}. Connect your own email provider to enable submissions.`
            : "Saved locally. Connect your own email provider to enable submissions.";
          showToast("Newsletter submissions are saved locally in this standalone build.");

          if (emailInput) {
            emailInput.value = "";
          }
        },
        true,
      );
    });
  };

  const bindStandaloneShopLinks = () => {
    document.querySelectorAll("a[data-standalone-shop-link]").forEach((link) => {
      if (link.dataset.standaloneBound === "true") {
        return;
      }

      link.dataset.standaloneBound = "true";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("Shop checkout is stubbed locally. Replace these links with your own product or checkout flow.");
      });
    });
  };

  const hideBadge = () => {
    const badge = document.getElementById("__framer-badge-container");
    if (badge) {
      badge.remove();
    }
  };

  bindNewsletterForms();
  bindStandaloneShopLinks();
  hideBadge();

  const observer = new MutationObserver(() => {
    bindNewsletterForms();
    bindStandaloneShopLinks();
    hideBadge();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
