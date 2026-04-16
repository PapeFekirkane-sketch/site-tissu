/* ================================================================
   MAISON DU TISSU — app.js v2
   Moteur de rendu, navigation, modal, WhatsApp
   ================================================================ */

let currentPage = "home";
let activeGenre = "femme";
let activeCatF  = "all";
let activeCatH  = "all";
let searchQuery = "";
let cart = [];

/* ---------------------------------------------------------------- */
/*  INIT                                                             */
/* ---------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", () => {
  console.log("DOM chargé, initialisation...");

  try {
    // Masquer le loader après un délai
    setTimeout(() => {
      const loader = document.getElementById("page-loader");
      if (loader) {
        loader.classList.add("out");
        console.log("Loader masqué");
      }
    }, 1600);

    // Initialiser les event listeners de base
    window.addEventListener("scroll", () => {
      const navbar = document.getElementById("navbar");
      const scrollTop = document.getElementById("scroll-top");

      if (scrollTop) {
        scrollTop.classList.toggle("visible", window.scrollY > 300);
      }
    });

    // Mettre à jour le compteur du panier
    updateCartCount();

    // Naviguer vers la page d'accueil
    console.log("Navigation vers home...");
    navigate("home");

    console.log("Initialisation terminée avec succès !");

  } catch(e) {
    console.error("Erreur lors de l'initialisation:", e);
  }
});

/* ---------------------------------------------------------------- */
/*  ROUTING                                                          */
/* ---------------------------------------------------------------- */
function navigate(page) {
  console.log("Navigation vers:", page);

  try {
    currentPage = page;

    // Mettre à jour les liens de navigation
    document.querySelectorAll(".nav-link").forEach(el =>
      el.classList.toggle("active", el.dataset.page === page)
    );

    const app = document.getElementById("app");
    if (!app) {
      console.error("Élément #app non trouvé !");
      return;
    }

    app.style.opacity = "0";

    setTimeout(() => {
      console.log("Rendu de la page:", page);

      let pageContent = "";
      try {
        switch (page) {
          case "home":       pageContent = pageHome();       break;
          case "boutique":   pageContent = pageBoutique();   break;
          case "boutique_h": activeGenre = "homme"; pageContent = pageBoutique(); break;
          case "promotions": pageContent = pagePromos();     break;
          case "nouveautes": pageContent = pageNouveautes(); break;
          case "avis":       pageContent = pageAvis();       break;
          case "apropos":    pageContent = pageApropos();    break;
          case "contact":    pageContent = pageContact();    break;
          case "panier":     pageContent = pagePanier();     break;
          default:           pageContent = pageHome();
        }

        app.innerHTML = pageContent;
        console.log("Contenu injecté dans #app");

      } catch(e) {
        console.error("Erreur lors du rendu de la page:", e);
        app.innerHTML = "<div style='color:red;padding:20px;'>Erreur lors du chargement de la page</div>";
      }

      app.style.transition = "opacity 0.4s ease";
      app.style.opacity = "1";

      window.scrollTo({ top: 0, behavior: "smooth" });

      setTimeout(() => {
        initScrollReveal();
        if (page === "avis") initTestimonialsSlider();
        console.log("Animations initialisées pour:", page);
      }, 100);

    }, 120);

  } catch(e) {
    console.error("Erreur dans navigate():", e);
  }
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("active"); observer.unobserve(e.target); }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function navigate_close() { toggleMenu(false); }

/* ---------------------------------------------------------------- */
/*  MOBILE MENU                                                      */
/* ---------------------------------------------------------------- */
function toggleMenu(forceClose) {
  const menu   = document.getElementById("mobile-menu");
  const burger = document.getElementById("nav-burger");
  const open   = forceClose === false ? false : !menu.classList.contains("open");
  menu.classList.toggle("open", open);
  burger.classList.toggle("open", open);
}

/* ---------------------------------------------------------------- */
/*  IMAGE FALLBACK                                                   */
/* ---------------------------------------------------------------- */
function getCatFab(cat) {
  const map = {
    wax:"fab-wax", bazin_f:"fab-bazin", bazin_h:"fab-bazin",
    brode:"fab-brode", dentelle:"fab-dentelle",
    ndop:"fab-ndop", ndop_h:"fab-ndop",
    lepi:"fab-kente", lepi_h:"fab-kente",
    kente:"fab-kente", gara:"fab-gara",
    mousseline:"fab-voile", voile:"fab-voile", satin_f:"fab-satin",
    getzner:"fab-getzner", damassh:"fab-bazin",
    oxford:"fab-satin", lin:"fab-lin", casimir:"fab-homme"
  };
  return map[cat] || "fab-wax";
}

function getCatEmoji(cat) {
  const map = {
    wax:"🎨", bazin_f:"✨", bazin_h:"✨", brode:"🪡", dentelle:"🌸",
    ndop:"🔵", ndop_h:"🔵", lepi:"🧶", lepi_h:"🧶", kente:"🧵",
    gara:"🌈", mousseline:"🦋", voile:"🌬️", satin_f:"💎",
    getzner:"👔", damassh:"🔷", oxford:"🎩", lin:"🌿", casimir:"🏅"
  };
  return map[cat] || "🎨";
}

function imgWithFallback(src, alt, cat) {
  const fab   = getCatFab(cat);
  const emoji = getCatEmoji(cat);
  return `<img src="${src}" alt="${alt}"
       onerror="this.style.display='none';this.parentElement.classList.add('${fab}','prod-img-fallback-bg');this.parentElement.innerHTML='<div class=\\'prod-img-fallback\\'><span class=\\'fab-emoji\\'>${emoji}</span><span class=\\'fab-label\\'>${alt}</span></div>'"
       loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
}

function modalImgWithFallback(src, alt, cat) {
  const fab   = getCatFab(cat);
  const emoji = getCatEmoji(cat);
  return `<img src="${src}" alt="${alt}" style="width:100%;height:100%;object-fit:cover"
       onerror="this.style.display='none';this.parentElement.classList.add('${fab}');this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px\\'><span style=\\'font-size:7rem\\'>${emoji}</span><span style=\\'font-size:1rem;color:var(--gold);font-weight:700\\'>${alt}</span></div>'"
       loading="lazy">`;
}

/* ---------------------------------------------------------------- */
/*  PRODUCT CARD                                                     */
/* ---------------------------------------------------------------- */
function cardProduct(p) {
  const promoPercent = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
    <div class="prod-card" onclick="openModal(${p.id})">
      <div class="prod-img">
        ${imgWithFallback(p.img, p.name, p.category)}
        <div class="prod-badges">
          ${p.isPromo ? `<span class="badge-tag b-promo">-${promoPercent}%</span>` : ""}
          ${p.isNew   ? `<span class="badge-tag b-new">NOUVEAU</span>`             : ""}
          ${!p.inStock? `<span class="badge-tag b-out">Rupture</span>`             : ""}
        </div>
        <div class="prod-overlay">
          <button class="btn-quick">👁 Voir détails</button>
        </div>
      </div>
      <div class="prod-info">
        <div class="prod-cat">${p.genre === "femme" ? "👗 " : "👔 "}${getCatName(p.category, p.genre)}</div>
        <h3 class="prod-name">${p.name}</h3>
        <div class="prod-price-row">
          <span class="prod-price">${p.priceDisplay}</span>
          ${p.oldPriceDisplay ? `<span class="prod-old">${p.oldPriceDisplay}</span>` : ""}
          <span class="prod-unit">/ ${p.unit}</span>
        </div>
        <div class="prod-footer">
          <div class="stock-row">
            <span class="stock-dot ${p.inStock ? "sd-in" : "sd-out"}"></span>
            <span class="stock-txt ${p.inStock ? "st-in" : "st-out"}">${p.inStock ? "En stock" : "Rupture"}</span>
          </div>
          ${p.inStock
            ? `<button class="btn-order" onclick="event.stopPropagation(); addToCart(${p.id})">Ajouter au pagne</button>`
            : `<span style="font-size:0.78rem;color:var(--txt3)">Bientôt dispo</span>`}
        </div>
      </div>
    </div>`;
}

function getCatName(catId, genre) {
  const list = genre === "femme" ? CAT_FEMME : CAT_HOMME;
  return list.find(c => c.id === catId)?.name || catId;
}

/* ---------------------------------------------------------------- */
/*  TESTIMONIAL CARD                                                 */
/* ---------------------------------------------------------------- */
function cardTesti(t) {
  const filled = "★".repeat(t.stars);
  const empty  = '<span style="opacity:.2">★</span>'.repeat(5 - t.stars);
  return `
    <div class="testi-card">
      <div class="testi-stars">${filled}${empty}</div>
      <p class="testi-txt">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-av">${t.avatar}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-loc"><i class="fas fa-map-marker-alt" style="color:var(--gold);font-size:.65rem"></i> ${t.location}</div>
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------------- */
/*  SECTION HEADER                                                   */
/* ---------------------------------------------------------------- */
function secHead(sub, title, desc = "") {
  return `
    <div class="sec-head">
      ${sub ? `<span class="sec-sub">${sub}</span>` : ""}
      <h2 class="sec-title">${title}</h2>
      ${desc ? `<p class="sec-desc">${desc}</p>` : ""}
      <div class="gold-line"></div>
    </div>`;
}

/* ================================================================ */
/*  HOME PAGE                                                        */
/* ================================================================ */
function pageHome() {
  const featured   = PRODUCTS.filter(p => p.inStock).slice(0, 6);
  const promoCount = PRODUCTS.filter(p => p.isPromo).length;

  return `
    <!-- HERO -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-pattern"></div>
      <div class="hero-wrap">
        <div class="hero-content">
          <div class="hero-badge">✦ Boutique Premium au Sénégal</div>
          <h1 class="hero-title">
            La Mode qui <span class="gold">Vous Habille avec Élégance</span>
          </h1>
          <p class="hero-desc">Découvrez notre collection exclusive de tissus Femme &amp; Homme : Wax, Bazin, Ndop, Lépi, Gara, Getzner, Kente… Tous les grands tissus du Sénégal. Livraison rapide dans tout le pays.</p>
          <div class="hero-btns">
            <button class="btn btn-gold btn-lg" onclick="navigate('boutique')">
              <i class="fas fa-shopping-bag"></i> Voir la Boutique
            </button>
            <a href="https://wa.me/${STORE.whatsapp}" target="_blank" class="btn btn-wa btn-lg">
              <i class="fab fa-whatsapp"></i> Commander Maintenant
            </a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><div class="n">500+</div><div class="l">Clients satisfaits</div></div>
            <div class="hero-stat"><div class="n">10+</div><div class="l">Ans d'expérience</div></div>
            <div class="hero-stat"><div class="n">${PRODUCTS.length}+</div><div class="l">Références en stock</div></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="fabric-mosaic">
            <div class="mosaic-cell fab-wax"></div>
            <div class="mosaic-cell fab-bazin"></div>
            <div class="mosaic-cell fab-brode"></div>
            <div class="mosaic-cell fab-dentelle"></div>
            <div class="mosaic-center">
              <span class="mc-icon">🪡</span>
              <span class="mc-label">Maison du Tissu</span>
            </div>
            <div class="mosaic-cell fab-voile"></div>
            <div class="mosaic-cell fab-homme"></div>
            <div class="mosaic-cell fab-wax"></div>
            <div class="mosaic-cell fab-bazin"></div>
          </div>
          <div class="hero-float f1">
            <span class="hf-icon">⭐</span>
            <div><div class="hf-label">Satisfaction</div><div class="hf-val">4.9 / 5 ★</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS BAR -->
    <div class="stats-bar">
      <div class="stats-grid">
        <div class="stat-item"><span class="stat-ico">👗</span><div><div class="stat-n">${PRODUCTS_FEMME.length}</div><div class="stat-l">Tissus Femme</div></div></div>
        <div class="stat-item"><span class="stat-ico">👔</span><div><div class="stat-n">${PRODUCTS_HOMME.length}</div><div class="stat-l">Tissus Homme</div></div></div>
        <div class="stat-item"><span class="stat-ico">🚚</span><div><div class="stat-n">48h</div><div class="stat-l">Livraison Max</div></div></div>
        <div class="stat-item"><span class="stat-ico">💎</span><div><div class="stat-n">100%</div><div class="stat-l">Qualité Garantie</div></div></div>
      </div>
    </div>

    <!-- CATEGORIES -->
    <section class="section reveal">
      <div class="container">
        ${secHead("Nos Collections", "Tissus Femme &amp; Homme")}
        <div style="margin-bottom:48px">
          <div class="genre-header">
            <span class="genre-badge femme">👗 Femme</span>
            <span class="genre-title">Collection Femme</span>
            <span class="genre-count">${CAT_FEMME.length} catégories · ${PRODUCTS_FEMME.length} tissus</span>
          </div>
          <div class="cat-grid">
            ${CAT_FEMME.map(c => `<div class="cat-card" onclick="goBoutique('femme','${c.id}')"><span class="cat-icon">${c.icon}</span><div class="cat-name">${c.name}</div></div>`).join("")}
          </div>
        </div>
        <div>
          <div class="genre-header">
            <span class="genre-badge homme">👔 Homme</span>
            <span class="genre-title">Collection Homme</span>
            <span class="genre-count">${CAT_HOMME.length} catégories · ${PRODUCTS_HOMME.length} tissus</span>
          </div>
          <div class="cat-grid">
            ${CAT_HOMME.map(c => `<div class="cat-card" onclick="goBoutique('homme','${c.id}')"><span class="cat-icon">${c.icon}</span><div class="cat-name">${c.name}</div></div>`).join("")}
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section class="section" style="background:var(--bg2);border-top:1px solid var(--gold-b);border-bottom:1px solid var(--gold-b)">
      <div class="container">
        ${secHead("Nos Coups de Cœur", "Les préférés de nos clients", "Une sélection de tissus Femme &amp; Homme en ce moment")}
        <div class="prod-grid">${featured.map(cardProduct).join("")}</div>
        <div style="text-align:center;margin-top:48px;display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-outline btn-lg" onclick="goBoutique('femme')">👗 Boutique Femme</button>
          <button class="btn btn-gold btn-lg"    onclick="goBoutique('homme')">👔 Boutique Homme</button>
        </div>
      </div>
    </section>

    <!-- PROMO BANNER -->
    ${promoCount > 0 ? `
    <section class="section reveal">
      <div class="container">
        <div class="promo-banner">
          <div class="promo-inner">
            <div class="promo-sub">🔥 Offres Limitées</div>
            <div class="promo-h">Promotions du Moment</div>
            <div class="promo-p">${promoCount} articles en promotion — Ne ratez pas ces offres !</div>
          </div>
          <div class="promo-cta">
            <div class="promo-disc">-30%</div>
            <button class="btn-dark" onclick="navigate('promotions')">Voir les Promos →</button>
          </div>
        </div>
      </div>
    </section>` : ""}

    <!-- WHY US -->
    <section class="section reveal">
      <div class="container">
        ${secHead("Pourquoi Nous Choisir", "Notre engagement envers vous")}
        <div class="why-grid">
          <div class="why-card"><span class="why-ico">💎</span><h3 class="why-h">Qualité Premium</h3><p class="why-p">Tissus soigneusement sélectionnés auprès des meilleurs fournisseurs mondiaux.</p></div>
          <div class="why-card"><span class="why-ico">💰</span><h3 class="why-h">Meilleurs Prix</h3><p class="why-p">Accès direct aux fabricants pour des prix imbattables, sans intermédiaire.</p></div>
          <div class="why-card"><span class="why-ico">🚚</span><h3 class="why-h">Livraison Rapide</h3><p class="why-p">Dakar le jour même, régions sous 48–72h. Emballage soigné.</p></div>
          <div class="why-card"><span class="why-ico">💬</span><h3 class="why-h">Service Client 7j/7</h3><p class="why-p">Notre équipe répond sur WhatsApp pour vous aider à choisir le meilleur tissu.</p></div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section" style="background:var(--bg2);border-top:1px solid var(--gold-b);border-bottom:1px solid var(--gold-b)">
      <div class="container">
        ${secHead("Avis Clients", "Ce que disent nos clients")}
        <div class="testi-grid">${TESTIMONIALS.slice(0, 3).map(cardTesti).join("")}</div>
        <div style="text-align:center;margin-top:40px">
          <button class="btn btn-outline" onclick="navigate('avis')">Voir tous les avis →</button>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section reveal">
      <div class="container">
        <div class="cta-box">
          <span class="cta-ico">📱</span>
          <h2 class="sec-title">Commander via WhatsApp</h2>
          <p class="sec-desc">Simple, rapide et sécurisé ! Envoyez-nous le tissu souhaité et nous vous répondons immédiatement.</p>
          <div class="cta-btns">
            <a href="https://wa.me/${STORE.whatsapp}" target="_blank" class="btn btn-wa btn-lg">
              <i class="fab fa-whatsapp"></i> ${STORE.phone}
            </a>
            <button class="btn btn-outline btn-lg" onclick="navigate('contact')">
              <i class="fas fa-map-marker-alt"></i> Nous trouver
            </button>
          </div>
        </div>
      </div>
    </section>`;
}

/* ================================================================ */
/*  BOUTIQUE PAGE                                                    */
/* ================================================================ */
function goBoutique(genre, cat) {
  activeGenre = genre || "femme";
  if (genre === "femme") activeCatF = cat || "all";
  if (genre === "homme") activeCatH = cat || "all";
  navigate("boutique");
}

function pageBoutique() {
  return `
    <div class="page-hero">
      <div class="container">
        ${secHead("Notre Boutique", "Tissus Femme &amp; Homme", "Découvrez notre large sélection de tissus de qualité premium")}
      </div>
    </div>
    <section class="section reveal">
      <div class="container">
        <div class="gender-tabs">
          <button class="g-tab ${activeGenre==="femme"?"active":""}" onclick="switchGenre('femme')">👗 Collection Femme</button>
          <button class="g-tab ${activeGenre==="homme"?"active":""}" onclick="switchGenre('homme')">👔 Collection Homme</button>
        </div>
        <div class="boutique-controls">
          <div class="search-wrap">
            <i class="fas fa-search"></i>
            <input type="text" id="srch" placeholder="Rechercher un tissu…" value="${searchQuery}" oninput="doSearch(this.value)">
          </div>
          <select class="sort-sel" onchange="doSort(this.value)">
            <option value="">Trier par défaut</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>
        <div id="sub-filter-wrap">${renderSubFilters()}</div>
        <div id="prod-grid-wrap">${renderBoutiqueGrid()}</div>
      </div>
    </section>`;
}

function renderSubFilters() {
  const cats   = activeGenre === "femme" ? CAT_FEMME : CAT_HOMME;
  const active = activeGenre === "femme" ? activeCatF : activeCatH;
  return `
    <div class="sub-filter">
      <button class="sub-tab${active==="all"?" active":""}" onclick="filterSub('all')">🛍️ Tout voir</button>
      ${cats.map(c => `<button class="sub-tab${active===c.id?" active":""}" onclick="filterSub('${c.id}')">${c.icon} ${c.name}</button>`).join("")}
    </div>`;
}

function renderBoutiqueGrid() {
  let list   = PRODUCTS.filter(p => p.genre === activeGenre);
  const active = activeGenre === "femme" ? activeCatF : activeCatH;
  if (active !== "all") list = list.filter(p => p.category === active);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (list.length === 0) return `
    <div class="empty-state">
      <div class="big-ico">🔍</div>
      <h3 style="color:var(--txt2);margin-bottom:8px">Aucun tissu trouvé</h3>
      <p style="color:var(--txt3)">Essayez d'autres filtres</p>
      <button class="btn btn-outline" style="margin-top:24px" onclick="doSearch('')">Voir tout</button>
    </div>`;
  return `<div class="prod-grid">${list.map(cardProduct).join("")}</div>`;
}

function switchGenre(genre) {
  activeGenre = genre; searchQuery = "";
  const wrap    = document.getElementById("prod-grid-wrap");
  const subWrap = document.getElementById("sub-filter-wrap");
  if (wrap)    wrap.innerHTML    = renderBoutiqueGrid();
  if (subWrap) subWrap.innerHTML = renderSubFilters();
  document.querySelectorAll(".g-tab").forEach((tab, i) => {
    tab.classList.toggle("active", (i === 0 && genre === "femme") || (i === 1 && genre === "homme"));
  });
}

function filterSub(catId) {
  if (activeGenre === "femme") activeCatF = catId;
  else activeCatH = catId;
  const wrap    = document.getElementById("prod-grid-wrap");
  const subWrap = document.getElementById("sub-filter-wrap");
  if (wrap)    wrap.innerHTML    = renderBoutiqueGrid();
  if (subWrap) subWrap.innerHTML = renderSubFilters();
}

function doSearch(val) {
  searchQuery = val;
  const wrap = document.getElementById("prod-grid-wrap");
  if (wrap) wrap.innerHTML = renderBoutiqueGrid();
}

function doSort() { navigate("boutique"); }

/* ================================================================ */
/*  PRODUCT MODAL                                                    */
/* ================================================================ */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const catName    = getCatName(p.category, p.genre);
  const msg        = encodeURIComponent(`Bonjour Maison du Tissu ! Je suis intéressé(e) par : ${p.name} — ${p.priceDisplay} / ${p.unit}. Pouvez-vous m'aider ?`);
  const stockColor = p.inStock ? "var(--success)" : "var(--txt3)";

  document.getElementById("modal-body").innerHTML = `
    <div class="modal-grid">
      <div class="modal-img-side">${modalImgWithFallback(p.img, p.name, p.category)}</div>
      <div class="modal-info-side">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <span class="genre-badge ${p.genre}">${p.genre === "femme" ? "👗 Femme" : "👔 Homme"}</span>
          <span class="modal-cat-tag">${catName}</span>
        </div>
        <h2 class="modal-prod-name">${p.name}</h2>
        <div class="modal-price-row">
          <span class="modal-price">${p.priceDisplay}</span>
          <span class="modal-unit">/ ${p.unit}</span>
          ${p.oldPriceDisplay ? `<span class="modal-old">${p.oldPriceDisplay}</span>` : ""}
        </div>
        <div class="modal-specs">
          <div class="spec-box"><div class="spec-lbl">Origine</div><div class="spec-val">${p.origin}</div></div>
          <div class="spec-box"><div class="spec-lbl">Grammage</div><div class="spec-val">${p.grammage}</div></div>
          <div class="spec-box"><div class="spec-lbl">Unité de vente</div><div class="spec-val">${p.unit}</div></div>
          <div class="spec-box"><div class="spec-lbl">Disponibilité</div><div class="spec-val" style="color:${stockColor}">${p.inStock ? "✓ En stock" : "✗ Rupture"}</div></div>
        </div>
        <p class="modal-desc">${p.description}</p>
        <div class="modal-actions">
          ${p.inStock
            ? `<a href="https://wa.me/${STORE.whatsapp}?text=${msg}" target="_blank" class="btn btn-wa btn-lg"><i class="fab fa-whatsapp"></i> Commander via WhatsApp</a>`
            : `<a href="https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Bonjour ! Je suis intéressé(e) par ${p.name}. Quand sera-t-il disponible ?`)}" target="_blank" class="btn btn-outline"><i class="fab fa-whatsapp"></i> Me prévenir</a>`}
          <button class="btn btn-outline btn-sm" onclick="closeProductModal()"><i class="fas fa-times"></i> Fermer</button>
        </div>
      </div>
    </div>`;

  document.getElementById("product-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  document.getElementById("product-modal").classList.remove("open");
  document.body.style.overflow = "";
}

function closeModal(e) {
  if (e.target === document.getElementById("product-modal")) closeProductModal();
}

function orderWA(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const msg = encodeURIComponent(`Bonjour Maison du Tissu ! Je veux commander : ${p.name} — ${p.priceDisplay} / ${p.unit}.`);
  window.open(`https://wa.me/${STORE.whatsapp}?text=${msg}`, "_blank");
}

/* ---------------------------------------------------------------- */
/*  CART FUNCTIONS                                                  */
/* ---------------------------------------------------------------- */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p || !p.inStock) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...p, quantity: 1 });
  }
  updateCartCount();
  showToast("Produit ajouté au panier !");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartCount();
  if (currentPage === "panier") navigate("panier");
}

function updateQuantity(id, qty) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity = Math.max(1, qty);
    if (currentPage === "panier") navigate("panier");
  }
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartIcon = document.getElementById("cart-count");
  const floatCount = document.getElementById("float-cart-count");
  if (cartIcon) cartIcon.textContent = count > 0 ? count : "";
  if (floatCount) floatCount.textContent = count > 0 ? count : "";
}

function orderCartWA() {
  if (cart.length === 0) return;
  let msg = `Bonjour ${STORE.name} ! Je veux commander :\n\n`;
  cart.forEach(item => {
    msg += `• ${item.name} x${item.quantity} — ${item.priceDisplay} / ${item.unit}\n`;
  });
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  msg += `\nTotal estimé : ${total.toLocaleString()} FCFA\n\nMerci !`;
  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/${STORE.whatsapp}?text=${encoded}`, "_blank");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

/* ================================================================ */
/*  ARTICLE MODAL                                                    */
/* ================================================================ */
function openArticleModal(articleId) {
  const article = BLOG_ARTICLES.find(a => a.id === articleId);
  if (!article) return;
  const modal = document.getElementById("article-modal");
  const modalBody = document.getElementById("article-modal-body");
  modalBody.innerHTML = `
    <button class="modal-close-btn" onclick="closeArticleModal()" aria-label="Fermer">
      <i class="fas fa-times"></i>
    </button>
    <div class="article-content">
      <div class="article-icon" style="font-size:4rem;margin-bottom:24px">${article.icon}</div>
      <h2 style="font-family:var(--f-head);font-size:2rem;margin-bottom:24px;color:var(--white)">${article.title}</h2>
      <div style="color:var(--txt3);line-height:1.8">${article.content}</div>
    </div>
  `;
  modal.classList.add("show");
}

function closeArticleModal() {
  const modal = document.getElementById("article-modal");
  modal.classList.remove("show");
}

// Close modal on backdrop click
document.addEventListener("click", (e) => {
  const modal = document.getElementById("article-modal");
  if (modal && e.target === modal) closeArticleModal();
});

document.addEventListener("keydown", e => { if (e.key === "Escape") closeProductModal(); });

/* ================================================================ */
/*  PROMOTIONS PAGE                                                  */
/* ================================================================ */
function pagePromos() {
  const promos = PRODUCTS.filter(p => p.isPromo);
  const promoF = promos.filter(p => p.genre === "femme");
  const promoH = promos.filter(p => p.genre === "homme");
  return `
    <div class="page-hero">
      <div class="container">
        <div class="promo-badge">🔥 Offres en cours</div>
        ${secHead("", "Promotions du Moment", "Profitez de nos meilleures offres — stocks limités !")}
      </div>
    </div>
    <section class="section reveal">
      <div class="container">
        ${promoF.length > 0 ? `
          <div class="genre-header" style="margin-bottom:32px">
            <span class="genre-badge femme">👗 Femme</span>
            <span class="genre-title">Promos Femme</span>
            <span class="genre-count">${promoF.length} article${promoF.length > 1 ? "s" : ""}</span>
          </div>
          <div class="prod-grid" style="margin-bottom:60px">${promoF.map(cardProduct).join("")}</div>` : ""}
        ${promoH.length > 0 ? `
          <div class="genre-header" style="margin-bottom:32px">
            <span class="genre-badge homme">👔 Homme</span>
            <span class="genre-title">Promos Homme</span>
            <span class="genre-count">${promoH.length} article${promoH.length > 1 ? "s" : ""}</span>
          </div>
          <div class="prod-grid">${promoH.map(cardProduct).join("")}</div>` : ""}
        <div class="wa-promo" style="margin-top:60px">
          <span class="big-ico">🔔</span>
          <h3 style="font-family:var(--f-head);font-size:1.5rem;margin-bottom:8px;color:var(--white)">Ne ratez plus aucune promo !</h3>
          <p style="color:var(--txt3);margin-bottom:24px">Rejoignez notre groupe WhatsApp pour les offres en avant-première</p>
          <a href="https://wa.me/${STORE.whatsapp}" target="_blank" class="btn btn-wa btn-lg"><i class="fab fa-whatsapp"></i> Rejoindre le groupe</a>
        </div>
      </div>
    </section>`;
}

/* ================================================================ */
/*  NOUVEAUTÉS PAGE                                                  */
/* ================================================================ */
function pageNouveautes() {
  const newsF = PRODUCTS_FEMME.filter(p => p.isNew);
  const newsH = PRODUCTS_HOMME.filter(p => p.isNew);
  return `
    <div class="page-hero">
      <div class="container">
        <span class="new-badge">✨ Nouvelles Arrivées</span>
        ${secHead("", "Nos Nouveautés", "Les derniers tissus viennent d'arriver en boutique !")}
      </div>
    </div>
    <section class="section reveal">
      <div class="container">
        ${newsF.length > 0 ? `
          <div class="genre-header" style="margin-bottom:32px">
            <span class="genre-badge femme">👗 Femme</span>
            <span class="genre-title">Nouveautés Femme</span>
            <span class="genre-count">${newsF.length} articles</span>
          </div>
          <div class="prod-grid" style="margin-bottom:60px">${newsF.map(cardProduct).join("")}</div>` : ""}
        ${newsH.length > 0 ? `
          <div class="genre-header" style="margin-bottom:32px">
            <span class="genre-badge homme">👔 Homme</span>
            <span class="genre-title">Nouveautés Homme</span>
            <span class="genre-count">${newsH.length} articles</span>
          </div>
          <div class="prod-grid">${newsH.map(cardProduct).join("")}</div>` : ""}
      </div>
    </section>`;
}

/* ================================================================ */
/*  AVIS PAGE                                                        */
/* ================================================================ */
function pageAvis() {
  return `
    <div class="page-hero">
      <div class="container">
        ${secHead("Avis Clients", "Ce que nos clients disent")}
        <div class="rating-hero">
          <div class="rating-overall">
            <div class="rating-big">4.9</div>
            <div>
              <div class="rating-stars">★★★★★</div>
              <div class="rating-cnt">Basé sur 120+ avis vérifiés</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <section class="section reveal">
      <div class="container">
        <div class="testimonials-slider">
          <div class="slider-container">
            <div class="slider-track" id="testimonials-track">
              ${TESTIMONIALS.map(cardTesti).join("")}
            </div>
          </div>
          <div class="slider-nav">
            <button class="slider-btn prev" onclick="prevTestimonial()"><i class="fas fa-chevron-left"></i></button>
            <div class="slider-dots" id="slider-dots"></div>
            <button class="slider-btn next" onclick="nextTestimonial()"><i class="fas fa-chevron-right"></i></button>
          </div>
        </div>
        <div class="review-cta">
          <span class="big-ico">⭐</span>
          <h3 style="font-family:var(--f-head);font-size:1.4rem;margin-bottom:8px;color:var(--white)">Vous avez acheté chez nous ?</h3>
          <p style="color:var(--txt3);margin-bottom:24px">Partagez votre expérience et aidez nos futurs clients !</p>
          <a href="https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Bonjour ! Je souhaite laisser un avis sur mon achat chez Maison du Tissu.")}" target="_blank" class="btn btn-wa btn-lg">
            <i class="fab fa-whatsapp"></i> Laisser un avis
          </a>
        </div>
      </div>
    </section>`;
}

/* ================================================================ */
/*  À PROPOS PAGE                                                    */
/* ================================================================ */
function pageApropos() {
  return `
    <div class="page-hero">
      <div class="container">${secHead("Notre Histoire", "À Propos de Maison du Tissu")}</div>
    </div>

    <!-- HISTORIQUE -->
    <section class="section reveal">
      <div class="container">
        <div class="about-grid">
          <div class="about-img-box">🧵</div>
          <div>
            <div class="about-sub">Depuis 2014</div>
            <h2 class="about-h">Une décennie de passion pour les tissus</h2>
            <p class="about-p">Maison du Tissu est née de la passion d'une femme entrepreneur pour les beaux tissus africains et internationaux. En 2014, avec un rêve simple : offrir aux Sénégalais les plus beaux tissus au meilleur prix.</p>
            <p class="about-p">Depuis plus de 10 ans, nous sélectionnons avec soin les plus beaux tissus pour les proposer à un prix juste. Notre boutique au Marché Central de Thiès est devenue une référence incontournable.</p>
            <div class="about-vals">
              <div class="val-item"><span class="val-ico">2014</span><div><div class="val-h">Création</div><p class="val-p">Naissance de la passion</p></div></div>
              <div class="val-item"><span class="val-ico">2018</span><div><div class="val-h">Expansion</div><p class="val-p">500+ clients fidèles</p></div></div>
              <div class="val-item"><span class="val-ico">2022</span><div><div class="val-h">Digital</div><p class="val-p">Commandes en ligne</p></div></div>
              <div class="val-item"><span class="val-ico">2024</span><div><div class="val-h">Aujourd'hui</div><p class="val-p">Toujours au service</p></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- EXPERIENCE -->
    <div style="background:var(--bg2);border-top:1px solid var(--gold-b);border-bottom:1px solid var(--gold-b)">
      <div class="container">
        <div style="text-align:center;margin-bottom:48px">
          <div class="sec-sub">Notre Expérience</div>
          <h2 class="sec-title">Chiffres qui parlent d'eux-mêmes</h2>
        </div>
        <div class="about-stats">
          <div><div class="ast-num">10+</div><div class="ast-lbl">Années d'Expérience</div></div>
          <div><div class="ast-num">500+</div><div class="ast-lbl">Clients Satisfaits</div></div>
          <div><div class="ast-num">28+</div><div class="ast-lbl">Références en Stock</div></div>
          <div><div class="ast-num">4.9★</div><div class="ast-lbl">Note Moyenne</div></div>
        </div>
      </div>
    </div>

    <!-- BLOG -->
    <!-- BLOG -->
    <section class="section reveal">
      <div class="container">
        ${secHead("Blog & Conseils", "Découvrez nos articles", "Tendances, conseils d'entretien et inspirations mode")}
        <div class="blog-grid">
          ${BLOG_ARTICLES.map(a => `
            <div class="blog-card">
              <div class="blog-ico">${a.icon}</div>
              <h3>${a.title}</h3>
              <p>${a.excerpt}</p>
              <a href="#" onclick="openArticleModal(${a.id}); return false;">Lire l'article →</a>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section reveal">
      <div class="container">
        ${secHead("Questions Fréquentes", "FAQ", "Toutes les réponses à vos questions")}
        <div class="faq-wrap">
          ${FAQS.map((f, i) => `
            <div class="faq-item" id="faq-${i}">
              <div class="faq-q" onclick="toggleFAQ(${i})">
                <h3>${f.q}</h3>
                <i class="fas fa-chevron-down faq-chevron"></i>
              </div>
              <div class="faq-a"><p>${f.a}</p></div>
            </div>`).join("")}
        </div>
        <div class="faq-help">
          <span class="big-ico">💬</span>
          <h3 style="font-family:var(--f-head);font-size:1.4rem;margin-bottom:8px;color:var(--white)">Vous n'avez pas trouvé votre réponse ?</h3>
          <p style="color:var(--txt3);margin-bottom:24px">Notre équipe est sur WhatsApp pour toutes vos questions !</p>
          <a href="https://wa.me/${STORE.whatsapp}" target="_blank" class="btn btn-wa btn-lg">
            <i class="fab fa-whatsapp"></i> Nous poser une question
          </a>
        </div>
      </div>
    </section>`;
}

/* ================================================================ */
/*  CONTACT PAGE                                                     */
/* ================================================================ */
function pageContact() {
  return `
    <div class="page-hero">
      <div class="container">${secHead("Nous Contacter", "Contactez-nous", "Disponibles 7j/7 pour toutes vos questions")}</div>
    </div>
    <section class="section reveal">
      <div class="container">
        <div class="contact-grid">
          <div>
            <div class="contact-cards">
              <div class="c-card"><span class="c-ico">📱</span><div class="c-lbl">WhatsApp</div><div class="c-val"><a href="https://wa.me/${STORE.whatsapp}" target="_blank">${STORE.phone}</a></div></div>
              <div class="c-card"><span class="c-ico">📞</span><div class="c-lbl">Téléphone</div><div class="c-val">${STORE.phone}</div></div>
              <div class="c-card"><span class="c-ico">📍</span><div class="c-lbl">Adresse</div><div class="c-val">${STORE.address}</div></div>
              <div class="c-card"><span class="c-ico">🕐</span><div class="c-lbl">Horaires</div><div class="c-val">${STORE.hours}</div></div>
            </div>
            <div class="footer-map contact-map">
              <iframe src="https://www.google.com/maps?q=March%C3%A9+Central+Thi%C3%A8s&output=embed" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <div class="cta-box" style="padding:32px;text-align:center">
              <span class="cta-ico" style="font-size:2.5rem">💬</span>
              <h3 style="font-family:var(--f-head);font-size:1.2rem;margin-bottom:8px;color:var(--white)">La façon la plus rapide</h3>
              <p style="color:var(--txt3);font-size:0.86rem;margin-bottom:20px">Réponse instantanée sur WhatsApp</p>
              <a href="https://wa.me/${STORE.whatsapp}" target="_blank" class="btn btn-wa btn-full"><i class="fab fa-whatsapp"></i> Écrire sur WhatsApp</a>
            </div>
          </div>
          <div class="form-box">
            <div class="form-title">Envoyer un message</div>
            <div class="form-group"><label class="form-lbl">Votre nom</label><input class="form-inp" id="fn" type="text" placeholder="Prénom Nom"></div>
            <div class="form-group"><label class="form-lbl">Téléphone / WhatsApp</label><input class="form-inp" id="fp" type="tel" placeholder="+221 77 000 00 00"></div>
            <div class="form-group">
              <label class="form-lbl">Sujet</label>
              <select class="form-sel" id="fs">
                <option value="">Choisir un sujet</option>
                <option>Passer une commande</option>
                <option>Informations produit</option>
                <option>Question livraison</option>
                <option>Retour / Échange</option>
                <option>Commande en gros</option>
                <option>Autre</option>
              </select>
            </div>
            <div class="form-group"><label class="form-lbl">Votre message</label><textarea class="form-ta" id="fm" placeholder="Décrivez votre demande…"></textarea></div>
            <button class="btn btn-gold btn-full" onclick="sendMsg()"><i class="fab fa-whatsapp"></i> Envoyer via WhatsApp</button>
          </div>
        </div>
      </div>
    </section>`;
}

function sendMsg() {
  const name    = document.getElementById("fn")?.value.trim();
  const phone   = document.getElementById("fp")?.value.trim();
  const subject = document.getElementById("fs")?.value;
  const msg     = document.getElementById("fm")?.value.trim();
  if (!name || !msg) { showToast("⚠️ Veuillez remplir votre nom et votre message"); return; }
  const text = `Bonjour Maison du Tissu !\n\nNom : ${name}\nTél : ${phone||"Non renseigné"}\nSujet : ${subject||"Général"}\n\n${msg}`;
  window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
}

/* ================================================================ */
/*  FAQ TOGGLE                                                       */
/* ================================================================ */
function toggleFAQ(i) {
  const item   = document.getElementById(`faq-${i}`);
  const isOpen = item.classList.contains("open");
  document.querySelectorAll(".faq-item").forEach(el => el.classList.remove("open"));
  if (!isOpen) item.classList.add("open");
}

/* ================================================================ */
/*  TOAST                                                            */
/* ================================================================ */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3200);
}

/* ================================================================ */
/*  PANIER PAGE                                                     */
/* ================================================================ */
function pagePanier() {
  if (cart.length === 0) {
    return `
      <div class="page-hero">
        <div class="container">
          ${secHead("Votre Panier", "Panier vide", "Ajoutez des produits à votre panier pour commencer")}
        </div>
      </div>
      <section class="section reveal">
        <div class="container">
          <div class="empty-state">
            <div class="big-ico">🛒</div>
            <h3 style="color:var(--txt2);margin-bottom:8px">Votre panier est vide</h3>
            <p style="color:var(--txt3)">Parcourez notre boutique et ajoutez des tissus</p>
            <button class="btn btn-gold" style="margin-top:24px" onclick="navigate('boutique')">Voir la Boutique</button>
          </div>
        </div>
      </section>`;
  }
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return `
    <div class="page-hero">
      <div class="container">
        ${secHead("Votre Panier", "Récapitulatif de commande", `${cart.length} article${cart.length > 1 ? 's' : ''} dans votre panier`)}
      </div>
    </div>
    <section class="section reveal">
      <div class="container">
        <div class="cart-grid">
          <div class="cart-items">
            ${cart.map(item => `
              <div class="cart-item">
                <div class="cart-img">
                  ${imgWithFallback(item.img, item.name, item.category)}
                </div>
                <div class="cart-info">
                  <h4>${item.name}</h4>
                  <p>${item.priceDisplay} / ${item.unit}</p>
                  <div class="cart-qty">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                  </div>
                </div>
                <div class="cart-price">${(item.price * item.quantity).toLocaleString()} FCFA</div>
                <button class="cart-remove" onclick="removeFromCart(${item.id})">🗑️</button>
              </div>
            `).join("")}
          </div>
          <div class="cart-summary">
            <h3>Récapitulatif</h3>
            <div class="summary-row">
              <span>Total estimé :</span>
              <span class="summary-total">${total.toLocaleString()} FCFA</span>
            </div>
            <p style="font-size:0.8rem;color:var(--txt3);margin:16px 0">Prix indicatif, confirmation sur devis</p>
            <button class="btn btn-wa btn-full" onclick="orderCartWA()">
              <i class="fab fa-whatsapp"></i> Commander
            </button>
            <button class="btn btn-outline btn-full" style="margin-top:12px" onclick="navigate('boutique')">Continuer les achats</button>
          </div>
        </div>
      </div>
    </section>`;
}

/* ================================================================ */
/*  LOTTIE ANIMATION                                                */
/* ================================================================ */

/* ================================================================ */
/*  TESTIMONIALS SLIDER                                             */
/* ================================================================ */
let currentTestimonial = 0;
let testimonialInterval;

function initTestimonialsSlider() {
  const track = document.getElementById('testimonials-track');
  const dots = document.getElementById('slider-dots');
  if (!track || !dots) return;

  const total = track.children.length;

  // Cr�er les dots
  dots.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToTestimonial(i);
    dots.appendChild(dot);
  }

  // Auto-play
  autoplayTestimonials();
}

function autoplayTestimonials() {
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(() => {
    nextTestimonial();
  }, 6000);
}

function nextTestimonial() {
  const track = document.getElementById('testimonials-track');
  if (!track) return;
  const total = track.children.length;
  currentTestimonial = (currentTestimonial + 1) % total;
  updateTestimonialSlider();
  autoplayTestimonials();
}

function prevTestimonial() {
  const track = document.getElementById('testimonials-track');
  if (!track) return;
  const total = track.children.length;
  currentTestimonial = (currentTestimonial - 1 + total) % total;
  updateTestimonialSlider();
  autoplayTestimonials();
}

function goToTestimonial(index) {
  currentTestimonial = index;
  updateTestimonialSlider();
  autoplayTestimonials();
}

function updateTestimonialSlider() {
  const track = document.getElementById('testimonials-track');
  const dots = document.querySelectorAll('.slider-dot');
  if (!track || !dots.length) return;

  track.style.transform = 'translateX(-' + (currentTestimonial * 100) + '%)';
  
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentTestimonial);
  });
}
