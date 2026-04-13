/**
 * Portfolio Arthur Grulet — JavaScript vanilla
 * - Scroll fluide (complété par scroll-behavior CSS)
 * - Scroll spy sur la navigation
 * - Animation légère au scroll (Intersection Observer)
 * - Menu mobile
 */

(function () {
  "use strict";

  var sectionIds = [
    "accueil",
    "a-propos",
    "competences",
    "projets",
    "experiences",
    "contact",
  ];

  /**
   * Met à jour la classe active sur les liens de navigation selon la section visible.
   */
  function initScrollSpy() {
    var navLinks = document.querySelectorAll(".nav__link[data-section]");
    if (!navLinks.length) return;

    var sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    function getSectionTop(el) {
      return el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
    }

    function updateActiveLink() {
      var scrollY = window.scrollY || window.pageYOffset;
      var header = document.querySelector(".site-header");
      var offset = header ? header.offsetHeight + 32 : 100;
      /* Section active = dernière dont le haut est passé au-dessus du repère (sous le header) */
      var reference = scrollY + offset;
      var current = sectionIds[0];

      for (var i = sections.length - 1; i >= 0; i--) {
        var el = sections[i];
        if (el && getSectionTop(el) <= reference) {
          current = el.id;
          break;
        }
      }

      navLinks.forEach(function (link) {
        var sec = link.getAttribute("data-section");
        if (sec === current) {
          link.classList.add("is-active");
        } else {
          link.classList.remove("is-active");
        }
      });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    updateActiveLink();
  }

  /**
   * Clic sur les liens : fermer le menu mobile après navigation.
   */
  function initNavCloseOnClick() {
    var menu = document.getElementById("nav-menu");
    var toggle = document.getElementById("nav-toggle");
    var links = document.querySelectorAll(".nav__link");

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu && menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
          }
        }
      });
    });
  }

  /**
   * Bouton hamburger : ouverture / fermeture du menu.
   */
  function initMobileMenu() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /**
   * Fade-in au scroll : ajoute .is-visible lorsque l’élément entre dans le viewport.
   */
  function initFadeInOnScroll() {
    var elements = document.querySelectorAll(".fade-in");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Année courante dans le pied de page.
   */
  function initYear() {
    var el = document.getElementById("year");
    if (el) {
      el.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScrollSpy();
    initMobileMenu();
    initNavCloseOnClick();
    initFadeInOnScroll();
    initYear();
  });
})();
