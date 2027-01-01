/* ==========================================================================
   BizPrime Jewelry — Interactive Scripts (Plain Vanilla JavaScript)
   Handles mobile navigation, FAQ accordion, and placeholder link notices.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("primary-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu after selecting a navigation link
    var navLinks = siteNav.querySelectorAll("a");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (siteNav.classList.contains("is-open")) {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Close mobile menu with Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. FAQ Accordion (opens one answer at a time)
     ------------------------------------------------------------------------ */
  var faqButtons = document.querySelectorAll(".faq-trigger");

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var isExpanded = button.getAttribute("aria-expanded") === "true";
      var panelId = button.getAttribute("aria-controls");
      var targetPanel = document.getElementById(panelId);

      // Collapse all other FAQ items
      faqButtons.forEach(function (otherButton) {
        if (otherButton !== button) {
          otherButton.setAttribute("aria-expanded", "false");
          var otherPanel = document.getElementById(otherButton.getAttribute("aria-controls"));
          if (otherPanel) {
            otherPanel.hidden = true;
          }
        }
      });

      // Toggle selected FAQ item
      button.setAttribute("aria-expanded", String(!isExpanded));
      if (targetPanel) {
        targetPanel.hidden = isExpanded;
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Helpful Notice for Placeholder "#" Affiliate Links
     Once you replace href="#" in index.html with real Amazon URLs,
     those links will automatically open normally with no notice shown.
     ------------------------------------------------------------------------ */
  var amazonButtons = document.querySelectorAll(".btn-amazon");
  var toast = document.getElementById("placeholder-toast");
  var toastTimer = null;

  amazonButtons.forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      var href = btn.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        if (!toast) {
          return;
        }
        var productName = btn.getAttribute("data-product") || "this product";
        toast.textContent =
          "Placeholder link for " +
          productName +
          ". Replace href=\"#\" in index.html with your Amazon affiliate link.";
        toast.hidden = false;

        if (toastTimer) {
          clearTimeout(toastTimer);
        }
        toastTimer = setTimeout(function () {
          toast.hidden = true;
        }, 4200);
      }
    });
  });
});
