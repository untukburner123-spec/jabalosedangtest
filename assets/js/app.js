(function () {
  "use strict";

  const paths = {
    home: "content/home.json",
    about: "content/about.json",
    contact: "content/contact.json",
    seo: "content/seo.json",
    settings: "content/settings.json",
    tours: "content/generated/tours.json",
    destinations: "content/generated/destinations.json",
    gallery: "content/generated/gallery.json"
  };

  const fallback = {
    home: {
      headline: "Explore Paradise Beyond Expectations",
      subheadline: "Luxury Tour & Travel Experience",
      hero_background: "assets/images/uploads/hero-jabalo-escape.jpg",
      primary_cta_label: "View Packages",
      secondary_cta_label: "Contact Us"
    },
    about: {
      company_profile: "Jabalo Escape merancang perjalanan premium yang personal, nyaman, dan mudah dipesan.",
      vision: "Menjadi partner perjalanan premium terpercaya di Indonesia.",
      mission: ["Menyediakan itinerary personal", "Memberikan layanan responsif", "Menjaga kualitas pengalaman perjalanan"],
      advantages: ["Private itinerary", "Tim lokal", "Respon cepat"]
    },
    contact: {
      whatsapp: "6281234567890",
      email: "hello@jabaloescape.com",
      instagram: "https://instagram.com/jabaloescape",
      facebook: "https://facebook.com/jabaloescape",
      tiktok: "https://tiktok.com/@jabaloescape",
      google_maps: "https://maps.google.com/?q=Bali%20Indonesia",
      address: "Bali, Indonesia"
    },
    seo: {
      meta_title: "Jabalo Escape - Luxury Tour & Travel Indonesia",
      meta_description: "Luxury Tour & Travel Experience untuk destinasi premium Indonesia.",
      canonical_url: "https://jabalo-escape.netlify.app/",
      og_image: "assets/images/uploads/hero-jabalo-escape.jpg",
      twitter_card: "summary_large_image",
      keywords: "tour travel premium, jabalo escape"
    },
    settings: {
      company_name: "Jabalo Escape",
      logo: "assets/images/uploads/logo-jabalo-escape.png",
      favicon: "assets/images/uploads/favicon-jabalo-escape.png",
      footer: "Jabalo Escape. Luxury Tour & Travel Experience.",
      social_media: {}
    },
    tours: [],
    destinations: [],
    gallery: []
  };

  const state = {
    data: {},
    lastFocused: null
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  function assetUrl(value) {
    if (!value) return "";
    const text = String(value);
    if (/^(https?:|mailto:|tel:|data:|#)/i.test(text)) return text;
    return text.replace(/^\/+/, "");
  }

  const icons = {
    whatsapp: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.01 3.2A12.75 12.75 0 0 0 5 25.38L3.6 30l4.75-1.35A12.75 12.75 0 1 0 16.01 3.2Zm0 23.17c-2.07 0-4-.6-5.62-1.65l-.4-.25-2.82.8.83-2.72-.27-.42A10.42 10.42 0 1 1 16 26.37Zm5.7-7.78c-.31-.16-1.84-.9-2.13-1-.29-.1-.5-.16-.72.16-.21.31-.82 1-.99 1.2-.18.21-.36.23-.67.08-.31-.16-1.31-.49-2.5-1.55-.92-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.54.08-.82.39-.29.31-1.08 1.06-1.08 2.58s1.11 2.99 1.26 3.2c.16.21 2.18 3.33 5.28 4.67.74.32 1.31.51 1.76.65.74.24 1.41.2 1.95.12.59-.09 1.84-.75 2.1-1.48.26-.72.26-1.34.18-1.48-.08-.13-.29-.21-.6-.36Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 5-8-5V6l8 5 8-5v2.24Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.75A4.25 4.25 0 1 1 12 16.5a4.25 4.25 0 0 1 0-8.5Zm0 2A2.25 2.25 0 1 0 12 14.5a2.25 2.25 0 0 0 0-4.5ZM17.5 6.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.49-1.46h1.59V4.96c-.77-.08-1.54-.12-2.31-.12-2.29 0-3.86 1.4-3.86 3.97V11H7.8v3h2.6v8h3.1Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.82A5.43 5.43 0 0 0 19.8 7V4.2a2.77 2.77 0 0 1-.68-.08 2.67 2.67 0 0 1-1.66-1.03A2.66 2.66 0 0 1 16.9 2h-2.8v12.2a2.35 2.35 0 1 1-1.7-2.25V9.1a5.14 5.14 0 1 0 4.1 5.03V8.2a8.25 8.25 0 0 0 4.8 1.54V6.9a5.45 5.45 0 0 1-4.7-1.08Z"/></svg>',
    maps: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function cleanPhone(phone) {
    return String(phone || "").replace(/[^\d]/g, "");
  }

  function waLink(phone, message) {
    return `https://wa.me/${cleanPhone(phone)}?text=${encodeURIComponent(message)}`;
  }

  async function loadJson(key, url) {
    try {
      const response = await fetch(`${assetUrl(url)}?v=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`${url} ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn(`Using fallback for ${key}:`, error);
      return fallback[key];
    }
  }

  async function loadAll() {
    const entries = await Promise.all(
      Object.entries(paths).map(async ([key, url]) => [key, await loadJson(key, url)])
    );
    state.data = Object.fromEntries(entries);
  }

  function setMeta(name, content, attr = "name") {
    if (!content) return;
    let tag = document.querySelector(`meta[${attr}="${name}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, name);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  }

  function applySeo() {
    const { seo, settings, contact } = state.data;
    const title = seo.meta_title || `${settings.company_name} - Luxury Tour & Travel`;
    const description = seo.meta_description || "Luxury Tour & Travel Experience.";
    const canonicalUrl = seo.canonical_url || window.location.href.split("#")[0];
    const ogImage = new URL(assetUrl(seo.og_image || fallback.seo.og_image), canonicalUrl).href;

    document.title = title;
    setMeta("description", description);
    setMeta("keywords", seo.keywords);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:image", ogImage, "property");
    setMeta("og:url", canonicalUrl, "property");
    setMeta("twitter:card", seo.twitter_card || "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", ogImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon && settings.favicon) favicon.href = assetUrl(settings.favicon);

    const structured = $("#structured-data");
    if (structured) {
      structured.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        name: settings.company_name || "Jabalo Escape",
        url: canonicalUrl,
        image: ogImage,
        description,
        email: contact.email,
        telephone: contact.whatsapp ? `+${cleanPhone(contact.whatsapp)}` : undefined,
        areaServed: "Indonesia",
        sameAs: [contact.instagram, contact.facebook, contact.tiktok].filter(Boolean)
      });
    }
  }

  function applySettings() {
    const { settings, home } = state.data;
    $("#siteLogo").src = assetUrl(settings.logo || fallback.settings.logo);
    $("#siteLogo").alt = `Logo ${settings.company_name || "Jabalo Escape"}`;
    $("#footerText").textContent = settings.footer || fallback.settings.footer;
    $("#heroHeadline").textContent = home.headline || fallback.home.headline;
    $("#heroSubheadline").textContent = home.subheadline || fallback.home.subheadline;
    $("#heroPrimaryCta").textContent = home.primary_cta_label || fallback.home.primary_cta_label;
    $("#heroSecondaryCta").textContent = home.secondary_cta_label || fallback.home.secondary_cta_label;
    $("#heroMedia").style.setProperty("--hero-bg", `url("${assetUrl(home.hero_background || fallback.home.hero_background)}")`);

    document.documentElement.style.setProperty(
      "--wa-icon",
      `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23fff' d='M16.01 3.2A12.75 12.75 0 0 0 5 25.38L3.6 30l4.75-1.35A12.75 12.75 0 1 0 16.01 3.2Zm0 23.17c-2.07 0-4-.6-5.62-1.65l-.4-.25-2.82.8.83-2.72-.27-.42A10.42 10.42 0 1 1 16 26.37Zm5.7-7.78c-.31-.16-1.84-.9-2.13-1-.29-.1-.5-.16-.72.16-.21.31-.82 1-.99 1.2-.18.21-.36.23-.67.08-.31-.16-1.31-.49-2.5-1.55-.92-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.54.08-.82.39-.29.31-1.08 1.06-1.08 2.58s1.11 2.99 1.26 3.2c.16.21 2.18 3.33 5.28 4.67.74.32 1.31.51 1.76.65.74.24 1.41.2 1.95.12.59-.09 1.84-.75 2.1-1.48.26-.72.26-1.34.18-1.48-.08-.13-.29-.21-.6-.36Z'/%3E%3C/svg%3E")`
    );
  }

  function renderTours() {
    const tours = Array.isArray(state.data.tours) ? state.data.tours : [];
    const featured = tours.filter((tour) => tour.featured);
    $("#tourList").innerHTML = tours.map((tour) => tourCard(tour)).join("");
    $("#featuredTours").innerHTML = (featured.length ? featured : tours.slice(0, 2)).map((tour) => tourCard(tour)).join("");

    $$(".tour-detail").forEach((button) => {
      button.addEventListener("click", () => {
        const tour = tours.find((item) => item.slug === button.dataset.slug || item.id === button.dataset.slug);
        if (tour) openTourModal(tour);
      });
    });
  }

  function tourCard(tour) {
    const phone = state.data.contact.whatsapp || state.data.settings.social_media?.whatsapp || fallback.contact.whatsapp;
    const booking = waLink(phone, `Halo Jabalo Escape, saya tertarik dengan paket ${tour.name}.`);
    return `
      <article class="tour-card">
        <img src="${escapeHtml(assetUrl(tour.thumbnail))}" alt="${escapeHtml(tour.name)}" loading="lazy" width="640" height="420">
        <div class="card-body">
          <div class="card-meta">
            <span class="pill">${escapeHtml(tour.price)}</span>
            <span class="pill">${escapeHtml(tour.duration)}</span>
          </div>
          <h3>${escapeHtml(tour.name)}</h3>
          <p>${escapeHtml(tour.short_description)}</p>
          <div class="card-actions">
            <button class="btn btn-secondary tour-detail" type="button" data-slug="${escapeHtml(tour.slug || tour.id)}">Detail</button>
            <a class="btn btn-primary" href="${booking}" target="_blank" rel="noopener">Booking</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderDestinations() {
    const destinations = Array.isArray(state.data.destinations) ? state.data.destinations : [];
    $("#destinationList").innerHTML = destinations.map((item) => `
      <article class="destination-card">
        <img src="${escapeHtml(assetUrl(item.thumbnail))}" alt="${escapeHtml(item.name)}" loading="lazy" width="640" height="420">
        <div class="card-body">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <a href="${escapeHtml(item.google_maps)}" target="_blank" rel="noopener" aria-label="Buka Google Maps ${escapeHtml(item.name)}">Google Maps</a>
        </div>
      </article>
    `).join("");
  }

  function renderGallery() {
    const gallery = Array.isArray(state.data.gallery) ? state.data.gallery : [];
    $("#galleryList").innerHTML = gallery.map((item) => `
      <button class="gallery-item" type="button" data-image="${escapeHtml(assetUrl(item.image))}" data-alt="${escapeHtml(item.alt || item.title)}">
        <img src="${escapeHtml(assetUrl(item.image))}" alt="${escapeHtml(item.alt || item.title)}" loading="lazy">
        <span class="gallery-caption">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.category || "Jabalo Escape")}</span>
        </span>
      </button>
    `).join("");

    $$(".gallery-item").forEach((button) => {
      button.addEventListener("click", () => openLightbox(button.dataset.image, button.dataset.alt));
    });
  }

  function renderAbout() {
    const about = state.data.about;
    $("#aboutProfile").textContent = about.company_profile || "";
    $("#aboutVision").textContent = about.vision || "";
    $("#aboutMission").innerHTML = (about.mission || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    $("#aboutAdvantages").innerHTML = (about.advantages || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  function contactAnchor(label, href, iconName) {
    if (!href) return "";
    return `
      <a class="contact-link" href="${escapeHtml(href)}" target="_blank" rel="noopener" aria-label="${escapeHtml(label)}">
        <span class="contact-icon">${icons[iconName] || ""}</span>
        <span>${escapeHtml(label)}</span>
      </a>
    `;
  }

  function renderContact() {
    const contact = state.data.contact;
    const phone = contact.whatsapp || state.data.settings.social_media?.whatsapp || fallback.contact.whatsapp;
    const generalMessage = "Halo Jabalo Escape, saya ingin konsultasi perjalanan.";
    const whatsappUrl = waLink(phone, generalMessage);

    $("#contactLinks").innerHTML = [
      contactAnchor("WhatsApp", whatsappUrl, "whatsapp"),
      contactAnchor("Email", contact.email ? `mailto:${contact.email}` : "", "email"),
      contactAnchor("Instagram", contact.instagram, "instagram"),
      contactAnchor("Facebook", contact.facebook, "facebook"),
      contactAnchor("TikTok", contact.tiktok, "tiktok"),
      contactAnchor("Google Maps", contact.google_maps, "maps")
    ].join("");

    $("#ctaWhatsapp").href = whatsappUrl;
    $("#floatingWhatsapp").addEventListener("click", () => {
      window.open(whatsappUrl, "_blank", "noopener");
    });
  }

  function openTourModal(tour) {
    state.lastFocused = document.activeElement;
    const phone = state.data.contact.whatsapp || state.data.settings.social_media?.whatsapp || fallback.contact.whatsapp;
    const booking = waLink(phone, `Halo Jabalo Escape, saya tertarik dengan paket ${tour.name}.`);
    const facilities = (tour.facilities || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const itinerary = (tour.itinerary || []).map((item) => `
      <div class="itinerary-item">
        <strong>${escapeHtml(item.day)} - ${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.description)}</p>
      </div>
    `).join("");
    const gallery = (tour.gallery || []).slice(1, 4).map((image) => `<img src="${escapeHtml(assetUrl(image))}" alt="${escapeHtml(tour.name)}" loading="lazy">`).join("");

    $("#modalContent").innerHTML = `
      <div class="modal-hero">
        <img src="${escapeHtml(assetUrl(tour.thumbnail))}" alt="${escapeHtml(tour.name)}">
        <div class="modal-copy">
          <div class="card-meta">
            <span class="pill">${escapeHtml(tour.price)}</span>
            <span class="pill">${escapeHtml(tour.duration)}</span>
          </div>
          <h2 id="modalTitle">${escapeHtml(tour.name)}</h2>
          <p>${escapeHtml(tour.long_description || tour.short_description)}</p>
          <div class="card-actions">
            <a class="btn btn-primary" href="${booking}" target="_blank" rel="noopener">Booking via WhatsApp</a>
          </div>
          <div class="modal-section">
            <h3>Fasilitas</h3>
            <ul>${facilities}</ul>
          </div>
          <div class="modal-section">
            <h3>Itinerary</h3>
            <div class="itinerary">${itinerary}</div>
          </div>
          ${gallery ? `<div class="modal-section modal-gallery">${gallery}</div>` : ""}
        </div>
      </div>
    `;

    const modal = $("#tourModal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $(".modal-close").focus();
  }

  function closeTourModal() {
    const modal = $("#tourModal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (state.lastFocused) state.lastFocused.focus();
  }

  function openLightbox(src, alt) {
    state.lastFocused = document.activeElement;
    $("#lightboxImage").src = src;
    $("#lightboxImage").alt = alt || "";
    $("#lightbox").classList.add("is-open");
    $("#lightbox").setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $(".lightbox-close").focus();
  }

  function closeLightbox() {
    $("#lightbox").classList.remove("is-open");
    $("#lightbox").setAttribute("aria-hidden", "true");
    $("#lightboxImage").src = "";
    document.body.classList.remove("modal-open");
    if (state.lastFocused) state.lastFocused.focus();
  }

  function initNavigation() {
    const header = $("#siteHeader");
    const navToggle = $("#navToggle");
    const nav = $("#siteNav");
    const scrollTop = $("#scrollTop");

    function updateScrollState() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      scrollTop.classList.toggle("is-visible", window.scrollY > 600);
    }

    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    $$("#siteNav a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    scrollTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
  }

  function initReveal() {
    const items = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
  }

  function initModals() {
    $$("[data-close-modal]").forEach((item) => item.addEventListener("click", closeTourModal));
    $$("[data-close-lightbox]").forEach((item) => item.addEventListener("click", closeLightbox));
    $("#lightbox").addEventListener("click", (event) => {
      if (event.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeTourModal();
        closeLightbox();
      }
    });
  }

  function initIdentityRedirect() {
    const needsIdentity = ["invite_token", "confirmation_token", "recovery_token"].some((token) =>
      window.location.hash.includes(token)
    );
    if (!needsIdentity) return;

    const script = document.createElement("script");
    script.src = "https://identity.netlify.com/v1/netlify-identity-widget.js";
    script.async = true;
    script.onload = () => {
      if (!window.netlifyIdentity) return;
      window.netlifyIdentity.on("init", (user) => {
        if (!user) window.netlifyIdentity.open("signup");
      });
      window.netlifyIdentity.on("login", () => {
        window.location.href = "/admin/";
      });
      window.netlifyIdentity.init();
    }
    document.body.appendChild(script);
  }

  function hideLoader() {
    setTimeout(() => $("#loadingScreen").classList.add("is-hidden"), 400);
  }

  async function init() {
    initIdentityRedirect();
    await loadAll();
    applySettings();
    applySeo();
    renderTours();
    renderDestinations();
    renderGallery();
    renderAbout();
    renderContact();
    initNavigation();
    initReveal();
    initModals();
    hideLoader();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
