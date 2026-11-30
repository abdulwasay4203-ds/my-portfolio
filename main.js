/*
 * Abdul Wasay - Portfolio
 * Behaviour: header state, theme toggle, mobile menu, scroll reveal,
 * animated counters, active navigation link, hero name replay and the
 * certificate / demo-video lightbox. No external libraries.
 */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canObserve = "IntersectionObserver" in window;

  const store = {
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (error) { /* storage can be blocked */ }
    },
  };

  /* Footer year ------------------------------------------------------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* Header shadow and reading progress --------------------------------- */
  const header = $(".bar");
  const progress = $("#progress");
  const updateScroll = () => {
    const max = root.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    header.classList.toggle("scrolled", scrollY > 8);
  };
  addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  /* Light / dark theme ------------------------------------------------- */
  $("#theme").addEventListener("click", () => {
    const current = root.getAttribute("data-theme")
      || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    store.set("aw-theme", next);
  });

  /* Mobile menu -------------------------------------------------------- */
  const menu = $("#menu");
  const menuButton = $("#menu-button");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

  /* Scroll reveal ------------------------------------------------------ */
  if (canObserve) {
    root.classList.add("js");
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    const targets = "section > h2, section > p, section > .btns, .about-text, .facts, .objective, .mini, "
      + ".stats > div, .tile, .card, .panel, .timeline li";
    $$(targets).forEach((element) => {
      const position = [...element.parentNode.children].indexOf(element);
      element.style.setProperty("--d", `${Math.min(position, 5) * 0.08}s`);
      element.classList.add("rv");
      reveal.observe(element);
    });
  }

  /* Animated counters -------------------------------------------------- */
  if (canObserve && !reduceMotion) {
    $$(".stats b").forEach((counter) => {
      const target = Number(counter.dataset.n);
      const watcher = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / 1100, 1);
          counter.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      counter.textContent = "0";
      watcher.observe(counter);
    });
  }

  /* Active navigation link -------------------------------------------- */
  if (canObserve) {
    const links = $$("#menu a");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const active = $(`#menu a[href="#${entry.target.id}"]`);
        if (!active) return; // sections without a menu link keep the previous highlight
        links.forEach((link) => link.removeAttribute("aria-current"));
        active.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((section) => spy.observe(section));
  }

  /* Hero name: replay the slide-in on hover and when scrolled back ----- */
  const heroName = $(".hero h1");
  const heroRole = $(".hero .role");
  const replay = () => {
    [heroName, heroRole].forEach((element) => element.classList.remove("go"));
    void heroName.offsetWidth; // restart the CSS animation
    [heroName, heroRole].forEach((element) => element.classList.add("go"));
  };
  if (!reduceMotion) {
    heroName.addEventListener("mouseenter", replay);
    if (canObserve) {
      let wasHidden = false;
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) { wasHidden = true; return; }
          if (wasHidden) { wasHidden = false; replay(); }
        });
      }, { threshold: 0.5 }).observe(heroName);
    }
  }

  /* Hero tagline: slides through the three focus areas ---------------- */
  const role = $(".hero .role");
  if (role) {
    const labels = $$("b", role).map((item) => item.textContent);
    const windowEl = document.createElement("span");
    const track = document.createElement("span");
    windowEl.className = "role-window";
    windowEl.setAttribute("aria-hidden", "true");
    track.className = "role-track";
    [...labels, labels[0]].forEach((label) => {
      const line = document.createElement("span");
      line.textContent = label;
      track.append(line);
    });
    windowEl.append(track);
    role.append(windowEl);
    role.classList.add("is-slider");

    let index = 0;
    let loops = 0;
    let paused = false;
    const maxLoops = reduceMotion ? 1 : 3; // the slider stops by itself, so it never runs forever
    const step = () => {
      if (paused || document.hidden) return;
      index += 1;
      track.style.transition = `transform ${reduceMotion ? 0.3 : 0.6}s cubic-bezier(0.65, 0, 0.35, 1)`;
      track.style.transform = `translateY(${(-index * 100) / (labels.length + 1)}%)`;
      if (index === labels.length) {
        setTimeout(() => { // jump back to the first line without an animation
          track.style.transition = "none";
          track.style.transform = "translateY(0)";
          index = 0;
          loops += 1;
          if (loops >= maxLoops) clearInterval(timer);
        }, 650);
      }
    };
    const timer = setInterval(step, 2800);
    role.addEventListener("mouseenter", () => { paused = true; });
    role.addEventListener("mouseleave", () => { paused = false; });
  }

  /* Email: one address used everywhere, with three ways to reach it ---- */
  const OWNER_EMAIL = "abdulwasay4203@gmail.com";
  const WHATSAPP_NUMBER = "923702758758";
  const gmailLink = (subject = "", body = "") =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoLink = (subject = "", body = "") =>
    `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const emailButton = $("#email-btn");
  const emailPanel = $("#email-panel");
  const emailNote = $("#email-note");
  if (emailButton && emailPanel) {
    // The button works as a normal mailto link without JavaScript. With JavaScript it opens a small panel,
    // because no single method works on every device (some have no mail app, some block pop-ups).
    emailButton.addEventListener("click", (event) => {
      event.preventDefault();
      const open = emailPanel.hidden;
      emailPanel.hidden = !open;
      emailButton.setAttribute("aria-expanded", String(open));
      if (open) $("#email-address").focus();
    });
    $("#copy-email").addEventListener("click", async () => {
      let copied = false;
      try { await navigator.clipboard.writeText(OWNER_EMAIL); copied = true; } catch (error) { /* clipboard can be blocked */ }
      if (!copied) {
        const field = document.createElement("textarea");
        field.value = OWNER_EMAIL;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        try { copied = document.execCommand("copy"); } catch (error) { /* ignore */ }
        field.remove();
      }
      emailNote.textContent = copied ? "Email address copied." : "Press and hold the address above to copy it.";
    });
  }

  /* Inquiry form: sent by email through FormSubmit, with a fallback ---- */
  const form = $("#contact-form");
  if (form) {
    const status = $("#form-status");
    const submit = $("button[type=submit]", form);
    const typeSelect = $("#f-type");
    const freelanceFields = $(".freelance", form);
    const endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
    
    typeSelect.addEventListener("change", () => {
      freelanceFields.hidden = typeSelect.value !== "Freelance project";
    });

    const makeLink = (label, href) => {
      const link = document.createElement("a");
      link.className = "btn";
      link.textContent = label;
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener";
      return link;
    };
    const summary = (data) => [
      `Inquiry type: ${data.inquiry_type}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      data.budget ? `Budget: ${data.budget}` : "",
      data.deadline ? `Deadline: ${data.deadline}` : "",
      "",
      data.message,
    ].filter((line, position) => line || position === 6).join("\n");

    const showSuccess = (data) => {
      const done = document.createElement("div");
      done.className = "form-done";
      done.tabIndex = -1;
      const heading = document.createElement("h3");
      heading.textContent = `Thank You, ${data.name.split(" ")[0]}`;
      const text = document.createElement("p");
      text.textContent = `Your inquiry has been sent. I will reply to ${data.email}.`;
      const again = document.createElement("button");
      again.className = "btn";
      again.type = "button";
      again.textContent = "Send Another Inquiry";
      again.addEventListener("click", () => { done.remove(); form.hidden = false; $("#f-name").focus(); });
      done.append(heading, text, again);
      form.reset();
      freelanceFields.hidden = true;
      form.hidden = true;
      form.after(done);
      done.focus();
    };

    // Append ?debug=1 to the page address to see why a send failed (shown on the page and in the console).
    const showReason = (error) => {
      console.warn("Inquiry form could not be sent:", error);
      if (!new URLSearchParams(location.search).has("debug")) return;
      const reason = document.createElement("p");
      reason.className = "form-reason";
      reason.textContent = `Debug: ${error && error.message ? error.message : error}`;
      status.append(reason);
    };

    const showFailure = (data, error) => {
      status.className = "form-status error";
      status.textContent = "Your inquiry could not be sent from this page. Your text is still in the form. You can send it with one of these instead:";
      const actions = document.createElement("div");
      actions.className = "form-fallback";
      const text = summary(data);
      actions.append(
        makeLink("Send On WhatsApp", `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Abdul, I found you through your portfolio.\n\n${text}`)}`),
        makeLink("Open Gmail", gmailLink(data.subject, text)),
        makeLink("Open Mail App", mailtoLink(data.subject, text)),
      );
      status.append(actions);
      showReason(error);
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (data._honey) return; // a bot filled the hidden field
      submit.disabled = true;
      submit.textContent = "Sending...";
      status.className = "form-status";
      status.textContent = "";
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, _subject: `Portfolio inquiry: ${data.inquiry_type} from ${data.name}` }),
          signal: controller.signal,
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || String(result.success) !== "true") throw new Error(result.message || response.status);
        showSuccess(data);
      } catch (error) {
        showFailure(data, error);
      } finally {
        clearTimeout(timer);
        submit.disabled = false;
        submit.textContent = "Send Inquiry";
      }
    });
  }

  /* Lightbox: certificate images and project demo videos --------------- */
  const lightbox = $("#lightbox");
  const lightboxImage = $("img", lightbox);
  const lightboxVideo = $("video", lightbox);
  const docBar = $(".doc-bar", lightbox);

  const openLightbox = (thumb) => {
    lightbox.classList.remove("doc");
    docBar.hidden = true;
    const videoSource = thumb.dataset.video;
    if (videoSource) {
      lightboxImage.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.src = videoSource;
      lightbox.showModal();
      const playing = lightboxVideo.play();
      if (playing && playing.catch) playing.catch(() => {});
    } else {
      const picture = $("img", thumb);
      lightboxVideo.hidden = true;
      lightboxImage.hidden = false;
      lightboxImage.src = picture.src;
      lightboxImage.alt = picture.alt;
      lightbox.showModal();
    }
  };

  // Resume viewer: shows the CV page inside the lightbox.
  $$("[data-doc]").forEach((button) => {
    button.addEventListener("click", () => {
      lightbox.classList.add("doc");
      docBar.hidden = false;
      lightboxVideo.hidden = true;
      lightboxImage.hidden = false;
      lightboxImage.src = button.dataset.doc;
      lightboxImage.alt = button.dataset.alt || "Document preview";
      lightbox.showModal();
      lightbox.scrollTop = 0;
    });
  });

  $$(".card").forEach((card) => {
    const thumb = $(".thumb", card);
    if (!thumb) return;
    thumb.addEventListener("click", () => openLightbox(thumb));
    const button = $(".linkbtn", card);
    if (button) button.addEventListener("click", () => openLightbox(thumb));
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lb-close")) lightbox.close();
  });
  lightbox.addEventListener("close", () => {
    lightbox.classList.remove("doc");
    docBar.hidden = true;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
  });
})();
