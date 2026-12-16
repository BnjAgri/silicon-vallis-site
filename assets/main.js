(() => {
  // Met a jour automatiquement l'annee dans le footer.
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const contactForm = document.querySelector("form[data-contact-form]");

  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const message = contactForm.elements.message;
    const activity = params.get("activity")?.trim();
    const draft = [activity && `Activité : ${activity}`, params.get("message")].filter(Boolean).join("\n\n");
    if (draft && !message.value) message.value = draft.slice(0, message.maxLength);

    const fields = contactForm.querySelector("fieldset");
    const submit = contactForm.querySelector('button[type="submit"]');
    const status = document.querySelector("[data-contact-status]");
    const endpoint = contactForm.action;
    const configured = /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint);

    const showStatus = (text, tone) => {
      status.textContent = text;
      status.classList.remove("text-danger", "text-success");
      if (tone) status.classList.add(tone);
    };

    message.addEventListener("input", () => message.setCustomValidity(""));

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!configured || fields.disabled) return;

      if (!message.value.trim()) {
        message.setCustomValidity("Décrivez votre demande avant de l’envoyer.");
        message.reportValidity();
        return;
      }

      const data = new FormData(contactForm);
      data.set("message", message.value.trim());
      if (data.get("_gotcha")) {
        showStatus("Le formulaire ne peut pas être envoyé. Vous pouvez me contacter par courriel.", "text-danger");
        status.focus();
        return;
      }

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      fields.disabled = true;
      showStatus("Envoi en cours…");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
          redirect: "error",
          signal: controller.signal,
        });

        if (response.status >= 500) throw new Error("Service indisponible");

        if (!response.ok) {
          const error = response.status === 429
            ? "Le formulaire reçoit trop de demandes. Réessayez plus tard ou écrivez-moi par courriel."
            : "Le formulaire a refusé la demande. Vérifiez le courriel et le message, ou écrivez-moi par courriel.";
          showStatus(error, "text-danger");
        } else {
          const result = await response.json();
          // Formspree renvoie un lien de confirmation dans le résultat accepté.
          if ((result?.ok !== true && typeof result?.next !== "string") || result.error || result.errors?.length) {
            throw new Error("Réponse de confirmation absente");
          }

          contactForm.reset();
          showStatus("Merci, votre demande a été envoyée.", "text-success");
        }
      } catch {
        showStatus("Impossible de confirmer l’envoi. Votre saisie est conservée. Vous pouvez me contacter par courriel.", "text-danger");
      } finally {
        window.clearTimeout(timeout);
        fields.disabled = false;
        status.focus();
      }
    });

    if (configured) {
      submit.disabled = false;
      showStatus("");
    }
  }

  // Active l'etat "scroll" de la navbar sticky.
  // Le but n'est pas de la transformer radicalement, juste de la rendre
  // un peu plus nette et elegante quand on descend dans la page.
  const siteHeader = document.querySelector(".js-site-header");

  if (siteHeader) {
    const menuToggle = siteHeader.querySelector(".navbar-toggler");
    const prestationsLink = siteHeader.querySelector('a[href$="#prestations"]');

    prestationsLink?.addEventListener("click", () => {
      if (menuToggle?.getAttribute("aria-expanded") === "true") menuToggle.click();
    });

    const updateHeaderState = () => {
      const isScrolled = window.scrollY > 12;
      siteHeader.classList.toggle("is-scrolled", isScrolled);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  // Hero reveal :
  // au chargement, on ajoute la classe "visible" aux elements du hero.
  // requestAnimationFrame permet de laisser le navigateur peindre l'etat
  // initial avant d'appliquer la classe finale et donc la transition CSS.
  const heroItems = document.querySelectorAll(".sv-reveal--hero");

  if (heroItems.length > 0) {
    window.requestAnimationFrame(() => {
      heroItems.forEach((item) => item.classList.add("sv-is-visible"));
    });
  }

  // Reveal on scroll :
  // on utilise IntersectionObserver pour detecter quand un bloc entre
  // dans le viewport. C'est plus performant qu'un calcul manuel a chaque scroll.
  const revealItems = document.querySelectorAll(".sv-reveal-on-scroll");

  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          // Tant que l'element n'est pas suffisamment visible, on ne fait rien.
          if (!entry.isIntersecting) return;

          entry.target.classList.add("sv-is-visible");

          // Une fois revele, on arrete de l'observer pour ne pas refaire
          // inutilement le meme travail.
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    // Fallback simple si IntersectionObserver n'est pas disponible.
    revealItems.forEach((item) => item.classList.add("sv-is-visible"));
  }

  // CTA sticky mobile :
  // sur la homepage, on affiche un bouton fixe apres un peu de scroll.
  // On le masque a l'approche du footer pour eviter qu'il chevauche la fin de page.
  const mobileCta = document.querySelector(".sv-mobile-cta");
  const footer = document.querySelector(".footer");

  if (mobileCta && footer) {
    const updateMobileCta = () => {
      const scrolledEnough = window.scrollY > 320;
      const footerRect = footer.getBoundingClientRect();
      const footerIsClose = footerRect.top < window.innerHeight - 80;

      const shouldShow = scrolledEnough && !footerIsClose;
      mobileCta.classList.toggle("is-visible", shouldShow);
    };

    updateMobileCta();
    window.addEventListener("scroll", updateMobileCta, { passive: true });
    window.addEventListener("resize", updateMobileCta);
  }
})();
