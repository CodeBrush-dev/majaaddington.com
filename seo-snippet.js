// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.majaaddington.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.majaaddington.com/","title_tag":"Mental Health Therapy & Anxiety Relief | Maja Addington","meta_description":"Compassionate mental health therapy and anxiety relief in the Columbia Gorge. Telehealth and in-person counseling to support healing, growth, and lasting change."},{"page_url":"https://www.majaaddington.com/about","title_tag":"Trauma Counseling & Healing Philosophy | Maja Addington","meta_description":"Trauma counseling philosophy focused on inner wisdom, resilience, and holistic healing for anxiety, depression, eating disorders, and negative body image."},{"page_url":"https://www.majaaddington.com/services","title_tag":"EMDR Therapy & Hood River Counseling | Maja Addington","meta_description":"EMDR therapy, CBT, mindfulness practices, and TRE. Telehealth services and limited in-person Hood River counseling for trauma, anxiety, and eating disorders."},{"page_url":"https://www.majaaddington.com/contact","title_tag":"Hood River Counseling & Telehealth Services | Maja","meta_description":"Contact Maja Addington for Hood River counseling and telehealth services in Oregon and Washington. Schedule supportive, trauma-informed therapy today."},{"page_url":"https://www.majaaddington.com/blog","title_tag":"Mindfulness & Anxiety Relief Blog | Maja Addington","meta_description":"Explore articles on mindfulness practices, anxiety relief, eating disorder treatment support, and TRE to complement your mental health therapy journey."},{"page_url":"https://www.majaaddington.com/post/three-effective-strategies-to-reduce-food-related-thoughts","title_tag":"Eating Disorder Treatment & Anxiety Relief Tips | Maja","meta_description":"Learn strategies to ease food-related thoughts, support eating disorder treatment, and reduce anxiety using mindfulness and cognitive techniques."},{"page_url":"https://www.majaaddington.com/post/understanding-tre-how-tension-and-trauma-release-exercises-can-alleviate-chronic-stress-and-anxiety","title_tag":"Tension Release Exercises & Trauma Counseling | Maja","meta_description":"Understand TRE tension release exercises for trauma counseling and anxiety relief. Discover how body-based practices can calm your nervous system."}],"keywords":["mental health therapy","trauma counseling","eating disorder treatment","anxiety relief","cognitive behavioral therapy","telehealth services","hood river counseling","emdr therapy","tension release exercises","mindfulness practices"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.majaaddington.com/#localbusiness",
  "name": "Maja Addington, PLLC",
  "url": "https://www.majaaddington.com/",
  "image": "https://static.wixstatic.com/media/fc0629_bed53874eea04fb8be1487e87d60f5de%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/fc0629_bed53874eea04fb8be1487e87d60f5de%7Emv2.jpg",
  "description": "Counseling service in the Columbia Gorge providing holistic, compassionate therapy for individuals and couples in Washington and Oregon, including EMDR, TRE, CBT, mindfulness, and EFT.",
  "telephone": "+1-541-357-9543",
  "email": "maja@majaaddington.com",
  "priceRange": "$$",
  "founder": {
    "@type": "Person",
    "name": "Maja Addington",
    "jobTitle": "Licensed Professional Counselor",
    "email": "maja@majaaddington.com"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Oregon"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Washington"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1029 May Street",
    "addressLocality": "Hood River",
    "addressRegion": "Oregon",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 45.705,
    "longitude": -121.521
  },
  "sameAs": [],
  "knowsAbout": [
    "trauma therapy",
    "eating disorders",
    "negative body image",
    "depression",
    "anxiety",
    "EMDR",
    "Tension and Trauma Release Exercises (TRE)",
    "Cognitive Behavioral Therapy (CBT)",
    "mindfulness practices",
    "Emotion Freedom Technique (tapping)",
    "telehealth counseling",
    "in-person counseling in Hood River, Oregon",
    "individual therapy",
    "couples therapy"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "16:00"
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Individual therapy session",
      "price": "120",
      "priceCurrency": "USD",
      "description": "Individual therapy for clients aged 11 and above, available via tele-health or in-person sessions in Hood River, Oregon.",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Couples therapy session",
      "price": "140",
      "priceCurrency": "USD",
      "description": "Couples therapy sessions available via tele-health or in-person in Hood River, Oregon.",
      "availability": "https://schema.org/InStock"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Therapy Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Eye Movement Desensitization and Reprocessing (EMDR)",
        "itemListElement": [
          {
            "@type": "Service",
            "name": "EMDR Therapy",
            "description": "Eye Movement Desensitization and Reprocessing (EMDR) for trauma and stress-related conditions."
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Tension Releasing Exercises (TRE)",
        "itemListElement": [
          {
            "@type": "Service",
            "name": "TRE Sessions",
            "description": "Tension and Trauma Release Exercises (TRE) to ease deep muscle tension and calm the nervous system."
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Cognitive Behavioral Therapy (CBT)",
        "itemListElement": [
          {
            "@type": "Service",
            "name": "CBT Counseling",
            "description": "Cognitive Behavioral Therapy for depression, anxiety, and related mental health concerns."
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Mindfulness Practices",
        "itemListElement": [
          {
            "@type": "Service",
            "name": "Mindfulness-Based Therapy",
            "description": "Mindfulness practices integrated into therapy to support emotional regulation and stress reduction."
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Tapping (Emotion Freedom Technique)",
        "itemListElement": [
          {
            "@type": "Service",
            "name": "EFT Tapping",
            "description": "Emotion Freedom Technique (tapping) to support emotional healing and anxiety reduction."
          }
        ]
      }
    ]
  },
  "healthPlanNetworkId": [
    "Cigna",
    "Molina",
    "First Choice Health (Adventist Health)"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
