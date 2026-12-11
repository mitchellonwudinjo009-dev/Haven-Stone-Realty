(function () {
  const STORAGE_KEY = "haven_stone_realty_v1";
  const SHARED_CATALOG_KEY = "haven_stone_public_catalog_v1";
  const REGISTERED_USERS_KEY = "haven_stone_registered_users_v1";
  const CURRENCY_STORAGE_KEY = "haven_stone_selected_currency_v1";
  const PUBLIC_BROADCAST_CHANNEL = "haven_stone_public_listings_channel";

  const CURRENCIES = {
    USD: { code: "USD", symbol: "$", rate: 1, decimals: 0 },
    EUR: { code: "EUR", symbol: "€", rate: 0.92, decimals: 0 },
    GBP: { code: "GBP", symbol: "£", rate: 0.79, decimals: 0 },
    NGN: { code: "NGN", symbol: "₦", rate: 1550, decimals: 0 },
    CAD: { code: "CAD", symbol: "CA$", rate: 1.38, decimals: 0 },
    AUD: { code: "AUD", symbol: "A$", rate: 1.52, decimals: 0 },
    AED: { code: "AED", symbol: "AED ", rate: 3.67, decimals: 0 },
    JPY: { code: "JPY", symbol: "¥", rate: 152, decimals: 0 }
  };

  const ROOM_PHOTOS_PRESETS = {
    exterior: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
    ],
    bedroom: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80"
    ],
    kitchen: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=80"
    ],
    livingRoom: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
    ],
    bathroom: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80"
    ]
  };

  const UPLOAD_CATEGORIES = [
    { key: "exterior", label: "Section A: The Exterior (Front View, Compound & Gate)" },
    { key: "bedroom", label: "Section B: The Bedrooms (Master & Guest Suites)" },
    { key: "kitchen", label: "Section C: The Kitchen & Dining Area" },
    { key: "livingRoom", label: "Section D: Living Room & Lounge" },
    { key: "bathroom", label: "Section E: Bathrooms & Spa Suites" }
  ];

  const DEFAULT_PROPERTIES = [
    {
      id: "prop-london-townhouse",
      title: "The Kensington Courtyard Residence",
      listingType: "sale",
      city: "London, UK",
      location: "South Kensington, London, United Kingdom",
      beds: 5,
      baths: 6,
      sqft: 5400,
      buyMonthly: 3200,
      rentMonthly: 4600,
      isPublic: true,
      ownerEmail: "admin@havenandstone.example",
      ownerName: "Elena Vance (Admin)",
      description:
        "Architectural residence featuring double-volume living spaces, a chef's marble kitchen, landscaped courtyard, and private bedroom suites.",
      photos: {
        exterior: [ROOM_PHOTOS_PRESETS.exterior[0]],
        bedroom: [ROOM_PHOTOS_PRESETS.bedroom[0]],
        kitchen: [ROOM_PHOTOS_PRESETS.kitchen[0]],
        livingRoom: [ROOM_PHOTOS_PRESETS.livingRoom[0]],
        bathroom: [ROOM_PHOTOS_PRESETS.bathroom[0]]
      }
    },
    {
      id: "prop-global-penthouse",
      title: "Skyline Harbor Penthouse",
      listingType: "rent",
      city: "New York, USA",
      location: "Tribeca, New York, United States",
      beds: 4,
      baths: 4,
      sqft: 3900,
      buyMonthly: 2900,
      rentMonthly: 4100,
      isPublic: true,
      ownerEmail: "admin@havenandstone.example",
      ownerName: "Elena Vance (Admin)",
      description:
        "Sunlit corner penthouse with panoramic waterfront views, spacious en-suite bedrooms, and a modern island kitchen.",
      photos: {
        exterior: [ROOM_PHOTOS_PRESETS.exterior[1]],
        bedroom: [ROOM_PHOTOS_PRESETS.bedroom[1]],
        kitchen: [ROOM_PHOTOS_PRESETS.kitchen[1]],
        livingRoom: [ROOM_PHOTOS_PRESETS.livingRoom[1]],
        bathroom: [ROOM_PHOTOS_PRESETS.bathroom[1]]
      }
    },
    {
      id: "prop-abuja-villa",
      title: "The Royal Courtyard Villa",
      listingType: "sale",
      city: "Abuja, Nigeria",
      location: "Maitama District, Abuja, Nigeria",
      beds: 5,
      baths: 6,
      sqft: 5200,
      buyMonthly: 2400,
      rentMonthly: 3500,
      isPublic: true,
      ownerEmail: "admin@havenandstone.example",
      ownerName: "Elena Vance (Admin)",
      description:
        "Contemporary gated estate with private garden terraces, bespoke marble kitchen, and tranquil bedroom suites.",
      photos: {
        exterior: [ROOM_PHOTOS_PRESETS.exterior[2]],
        bedroom: [ROOM_PHOTOS_PRESETS.bedroom[2]],
        kitchen: [ROOM_PHOTOS_PRESETS.kitchen[2]],
        livingRoom: [ROOM_PHOTOS_PRESETS.livingRoom[2]],
        bathroom: [ROOM_PHOTOS_PRESETS.bathroom[2]]
      }
    }
  ];

  const DEFAULT_MESSAGES = [
    {
      id: "msg-welcome-1",
      propertyId: "prop-london-townhouse",
      propertyTitle: "The Kensington Courtyard Residence",
      senderName: "Elena Vance (Admin)",
      senderEmail: "admin@havenandstone.example",
      ownerEmail: "admin@havenandstone.example",
      text: "Welcome to Haven & Stone Realty. Reach out anytime from anywhere in the world to discuss a suitable viewing time for any home.",
      timestamp: "Today"
    }
  ];

  let selectedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY) || "USD";
  if (!CURRENCIES[selectedCurrency]) selectedCurrency = "USD";

  function formatMoney(usdAmount) {
    const cfg = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
    const converted = Number(usdAmount || 0) * cfg.rate;
    return (
      cfg.symbol +
      converted.toLocaleString(undefined, {
        minimumFractionDigits: cfg.decimals,
        maximumFractionDigits: cfg.decimals
      })
    );
  }

  function toUsdFromSelected(localAmount) {
    const cfg = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
    return Number(localAmount || 0) / (cfg.rate || 1);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toastBanner");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3400);
  }

  function loadRegisteredUsers() {
    try {
      const raw = localStorage.getItem(REGISTERED_USERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveRegisteredUsers(users) {
    try {
      localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage quota error
    }
  }

  function mergePublicProperties(primaryList, secondaryList) {
    const map = new Map();
    [...primaryList, ...secondaryList].forEach((p) => {
      if (p && p.id) {
        map.set(p.id, { ...p, isPublic: true });
      }
    });
    return Array.from(map.values());
  }

  function loadInitialState() {
    let saved = null;
    let sharedCatalog = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch {
      saved = null;
    }
    try {
      const sharedRaw = localStorage.getItem(SHARED_CATALOG_KEY);
      if (sharedRaw) {
        const parsed = JSON.parse(sharedRaw);
        if (Array.isArray(parsed)) sharedCatalog = parsed;
      }
    } catch {
      sharedCatalog = [];
    }

    const baseProps =
      saved && Array.isArray(saved.properties) && saved.properties.length
        ? saved.properties
        : DEFAULT_PROPERTIES;

    const mergedProps = mergePublicProperties(baseProps, sharedCatalog);

    return {
      currentUser: saved?.currentUser || null,
      properties: mergedProps,
      messages:
        saved && Array.isArray(saved.messages) ? saved.messages : DEFAULT_MESSAGES
    };
  }

  const appState = loadInitialState();
  let activeView = "home";
  let activeCategory = "all";
  let detailPropertyId = null;
  let detailActiveRoom = "exterior";
  let detailActivePhotoUrl = "";
  let activeChatPropertyId = null;
  let pendingPostAuthAction = null;
  let authModalMode = "login";

  let uploadSlotsState = {
    exterior: [ROOM_PHOTOS_PRESETS.exterior[0]],
    bedroom: [ROOM_PHOTOS_PRESETS.bedroom[0]],
    kitchen: [ROOM_PHOTOS_PRESETS.kitchen[0]],
    livingRoom: [ROOM_PHOTOS_PRESETS.livingRoom[0]],
    bathroom: [ROOM_PHOTOS_PRESETS.bathroom[0]]
  };

  const broadcastChannel =
    typeof BroadcastChannel !== "undefined"
      ? new BroadcastChannel(PUBLIC_BROADCAST_CHANNEL)
      : null;

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentUser: appState.currentUser,
          properties: appState.properties,
          messages: appState.messages
        })
      );
      localStorage.setItem(
        SHARED_CATALOG_KEY,
        JSON.stringify(appState.properties)
      );
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: "CATALOG_UPDATED",
          properties: appState.properties
        });
      }
    } catch {
      // Ignore storage quota limits
    }
  }

  if (broadcastChannel) {
    broadcastChannel.onmessage = (event) => {
      if (event.data?.type === "CATALOG_UPDATED" && Array.isArray(event.data.properties)) {
        appState.properties = mergePublicProperties(
          event.data.properties,
          appState.properties
        );
        renderHome();
        renderMessagesView();
      }
    };
  }

  window.addEventListener("storage", (e) => {
    if (e.key === SHARED_CATALOG_KEY && e.newValue) {
      try {
        const incoming = JSON.parse(e.newValue);
        if (Array.isArray(incoming)) {
          appState.properties = mergePublicProperties(incoming, appState.properties);
          renderHome();
          renderMessagesView();
        }
      } catch {
        // Ignore malformed JSON
      }
    }
  });

  // ==================== AUTHENTICATION ====================
  function renderAuthControls() {
    const container = document.getElementById("authControls");
    if (!container) return;

    if (appState.currentUser) {
      const initial = (appState.currentUser.name || appState.currentUser.email || "U").charAt(0);
      container.innerHTML = `
        <div class="user-pill">
          <span class="user-avatar">${escapeHtml(initial)}</span>
          <span>${escapeHtml(appState.currentUser.name || appState.currentUser.email)}</span>
        </div>
        <button type="button" class="btn btn-ghost-light btn-sm" id="logoutBtn">Log Out</button>
      `;
      document.getElementById("logoutBtn")?.addEventListener("click", () => {
        appState.currentUser = null;
        persistState();
        renderAuthControls();
        updateUnreadBadge();
        renderMessagesView();
        if (activeView === "uploads") switchView("home");
        showToast("Signed out safely.");
      });
    } else {
      container.innerHTML = `
        <button type="button" class="btn btn-gold btn-sm" id="openLoginModalBtn">Log In</button>
      `;
      document.getElementById("openLoginModalBtn")?.addEventListener("click", () => {
        openAuthModal("login", "");
      });
    }
  }

  function openAuthModal(mode = "login", noticeText = "", afterAuthCallback = null) {
    authModalMode = mode;
    pendingPostAuthAction = afterAuthCallback;

    const modal = document.getElementById("authModal");
    const notice = document.getElementById("authNoticeBanner");
    if (notice) {
      if (noticeText) {
        notice.textContent = noticeText;
        notice.style.display = "block";
      } else {
        notice.style.display = "none";
      }
    }

    updateAuthModalModeUI();
    modal?.classList.add("open");
  }

  function closeAuthModal() {
    document.getElementById("authModal")?.classList.remove("open");
  }

  function updateAuthModalModeUI() {
    const isSignup = authModalMode === "signup";
    const titleEl = document.getElementById("authModalTitle");
    const subEl = document.getElementById("authModalSubtitle");
    const nameGroup = document.getElementById("authNameGroup");
    const nameInput = document.getElementById("authNameInput");
    const submitBtn = document.getElementById("authSubmitBtn");
    const loginTab = document.getElementById("switchToLoginTabBtn");
    const signupTab = document.getElementById("switchToSignupTabBtn");

    if (titleEl) titleEl.textContent = isSignup ? "Create an Account" : "Log In to Your Account";
    if (subEl) {
      subEl.textContent = isSignup
        ? "Register once so your uploads, messages, and profile stay stored."
        : "Only registered accounts can log in. New here? Switch to Sign Up.";
    }
    if (nameGroup) nameGroup.style.display = isSignup ? "flex" : "none";
    if (nameInput) nameInput.required = isSignup;
    if (submitBtn) submitBtn.textContent = isSignup ? "Create Account & Continue" : "Log In";

    if (loginTab && signupTab) {
      loginTab.className = isSignup ? "btn btn-sm btn-outline" : "btn btn-sm btn-primary";
      signupTab.className = isSignup ? "btn btn-sm btn-primary" : "btn btn-sm btn-outline";
    }
  }

  document.getElementById("switchToLoginTabBtn")?.addEventListener("click", () => {
    authModalMode = "login";
    updateAuthModalModeUI();
  });

  document.getElementById("switchToSignupTabBtn")?.addEventListener("click", () => {
    authModalMode = "signup";
    updateAuthModalModeUI();
  });

  document.getElementById("closeAuthModalBtn")?.addEventListener("click", closeAuthModal);

  document.getElementById("authForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = (document.getElementById("authEmailInput")?.value || "").trim().toLowerCase();
    const password = document.getElementById("authPasswordInput")?.value || "";
    const fullName = (document.getElementById("authNameInput")?.value || "").trim();

    if (!email || !password) {
      showToast("Please enter your email and password.");
      return;
    }

    const users = loadRegisteredUsers();

    if (authModalMode === "signup") {
      if (!fullName) {
        showToast("Please enter your full name to sign up.");
        return;
      }
      if (users.some((u) => u.email === email)) {
        showToast("This email is already registered. Please log in.");
        authModalMode = "login";
        updateAuthModalModeUI();
        return;
      }
      const newUser = {
        id: "usr-" + Date.now(),
        name: fullName,
        email,
        password
      };
      users.push(newUser);
      saveRegisteredUsers(users);
      appState.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email };
      persistState();
      renderAuthControls();
      updateUnreadBadge();
      closeAuthModal();
      showToast(`Account created! Welcome, ${newUser.name}.`);
      if (typeof pendingPostAuthAction === "function") {
        const cb = pendingPostAuthAction;
        pendingPostAuthAction = null;
        cb();
      }
    } else {
      const existing = users.find((u) => u.email === email);
      if (!existing) {
        showToast("No account found for this email. Please Sign Up first.");
        authModalMode = "signup";
        updateAuthModalModeUI();
        return;
      }
      if (existing.password !== password) {
        showToast("Incorrect password. Please try again.");
        return;
      }
      appState.currentUser = {
        id: existing.id,
        name: existing.name,
        email: existing.email
      };
      persistState();
      renderAuthControls();
      updateUnreadBadge();
      closeAuthModal();
      showToast(`Welcome back, ${existing.name}!`);
      if (typeof pendingPostAuthAction === "function") {
        const cb = pendingPostAuthAction;
        pendingPostAuthAction = null;
        cb();
      }
    }
  });

  // ==================== NAVIGATION ====================
  function switchView(viewName) {
    if (viewName === "uploads" && !appState.currentUser) {
      openAuthModal(
        "signup",
        "Please sign up or log in before uploading a property.",
        () => switchView("uploads")
      );
      return;
    }

    activeView = viewName;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "home") renderHome();
    if (viewName === "uploads") renderUploadsView();
    if (viewName === "messages") renderMessagesView();
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("brandHomeBtn")?.addEventListener("click", () => switchView("home"));

  // ==================== HOME VIEW & FILTERING ====================
  function updateCityFilterOptions() {
    const select = document.getElementById("filterCity");
    if (!select) return;
    const current = select.value || "all";
    const cities = Array.from(
      new Set(appState.properties.map((p) => (p.city || "").trim()).filter(Boolean))
    );
    select.innerHTML =
      `<option value="all">All Locations (${cities.length})</option>` +
      cities
        .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
        .join("");
    if (cities.includes(current)) select.value = current;
  }

  function getFilteredProperties() {
    const search = (document.getElementById("filterSearch")?.value || "").trim().toLowerCase();
    const city = document.getElementById("filterCity")?.value || "all";
    const minBeds = Number(document.getElementById("filterBeds")?.value || 0);

    return appState.properties.filter((prop) => {
      const matchesCat = activeCategory === "all" || prop.listingType === activeCategory;
      const matchesCity = city === "all" || (prop.city || "") === city;
      const matchesBeds = Number(prop.beds || 0) >= minBeds;
      const hay = `${prop.title} ${prop.location} ${prop.city} ${prop.description}`.toLowerCase();
      const matchesSearch = !search || hay.includes(search);
      return matchesCat && matchesCity && matchesBeds && matchesSearch;
    });
  }

  function renderHome() {
    updateCityFilterOptions();
    const grid = document.getElementById("propertyGrid");
    const countChip = document.getElementById("publicCatalogCountChip");
    const summaryText = document.getElementById("resultsSummaryText");
    if (!grid) return;

    const filtered = getFilteredProperties();
    if (countChip) {
      countChip.textContent = `${appState.properties.length} Public Properties Live`;
    }
    if (summaryText) {
      summaryText.textContent = `Showing ${filtered.length} of ${appState.properties.length} properties (${selectedCurrency})`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state-box" style="grid-column:1/-1;">
          <h3 style="margin:0 0 8px; font-size:24px;">No matching properties found</h3>
          <p style="margin:0; font-size:13.5px; color:var(--ink-secondary);">Try resetting your search filters or switching between Home for Sale and For Rent.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((prop) => {
        const buyMonthly = Number(prop.buyMonthly || 2000);
        const buyYearly = buyMonthly * 12;
        const rentMonthly = Math.max(Number(prop.rentMonthly || 0), Math.round(buyMonthly * 1.25));
        const rentYearly = rentMonthly * 12;
        const coverImg =
          prop.photos?.exterior?.[0] || ROOM_PHOTOS_PRESETS.exterior[0];
        const isRent = prop.listingType === "rent";

        return `
          <article class="property-card">
            <div class="card-media" data-open-details="${escapeHtml(prop.id)}">
              <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(prop.title)}" />
              <div class="card-badges">
                <span class="badge ${isRent ? "badge-rent" : "badge-sale"}">
                  ${isRent ? "For Rent" : "Home for Sale"}
                </span>
                <span class="badge badge-public">Public</span>
              </div>
            </div>
            <div class="card-body">
              <div>
                <h3 class="card-title" data-open-details="${escapeHtml(prop.id)}">${escapeHtml(prop.title)}</h3>
                <div class="card-location">${escapeHtml(prop.location)}</div>
              </div>

              <div class="specs-row">
                <span>${Number(prop.beds || 0)} Beds</span>
                <span>•</span>
                <span>${Number(prop.baths || 0)} Baths</span>
                <span>•</span>
                <span>${Number(prop.sqft || 0).toLocaleString()} sq ft</span>
              </div>

              <div class="pay-comparison">
                <div class="pay-box">
                  <div class="pay-box-label">Buy Pay</div>
                  <div class="pay-line">${formatMoney(buyMonthly)}/mo</div>
                  <div class="pay-line-sub">${formatMoney(buyYearly)}/yr</div>
                </div>
                <div class="pay-box rent-box">
                  <div class="pay-box-label">Rent Pay</div>
                  <div class="pay-line">${formatMoney(rentMonthly)}/mo</div>
                  <div class="pay-line-sub">${formatMoney(rentYearly)}/yr</div>
                </div>
                <div class="pay-rule-note">Rent pay &gt; Buy pay • Viewing in ${escapeHtml(selectedCurrency)}</div>
              </div>

              <div class="glimpse-bar">
                <span class="glimpse-label">Interior Glimpse:</span>
                <button type="button" class="glimpse-chip" data-open-room="bedroom" data-prop-id="${escapeHtml(prop.id)}">Bedrooms</button>
                <button type="button" class="glimpse-chip" data-open-room="kitchen" data-prop-id="${escapeHtml(prop.id)}">Kitchen</button>
              </div>

              <div class="card-actions">
                <button type="button" class="btn btn-outline btn-sm" data-open-details="${escapeHtml(prop.id)}">View Details</button>
                <button type="button" class="btn btn-gold btn-sm" data-discuss-meet="${escapeHtml(prop.id)}">Discuss Time</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  document.getElementById("filterSearch")?.addEventListener("input", renderHome);
  document.getElementById("filterCity")?.addEventListener("change", renderHome);
  document.getElementById("filterBeds")?.addEventListener("change", renderHome);
  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    const s = document.getElementById("filterSearch");
    const c = document.getElementById("filterCity");
    const b = document.getElementById("filterBeds");
    if (s) s.value = "";
    if (c) c.value = "all";
    if (b) b.value = "0";
    activeCategory = "all";
    document.querySelectorAll(".cat-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.cat === "all");
    });
    renderHome();
  });

  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.cat || "all";
      document.querySelectorAll(".cat-pill").forEach((p) => {
        p.classList.toggle("active", p === pill);
      });
      renderHome();
    });
  });

  document.getElementById("propertyGrid")?.addEventListener("click", (e) => {
    const roomBtn = e.target.closest("[data-open-room]");
    if (roomBtn) {
      openPropertyDetailModal(roomBtn.dataset.propId, roomBtn.dataset.openRoom);
      return;
    }
    const detailsEl = e.target.closest("[data-open-details]");
    if (detailsEl) {
      openPropertyDetailModal(detailsEl.dataset.openDetails, "exterior");
      return;
    }
    const discussEl = e.target.closest("[data-discuss-meet]");
    if (discussEl) {
      openPropertyDetailModal(discussEl.dataset.discussMeet, "exterior", true);
    }
  });

  // ==================== PROPERTY DETAILS MODAL & ALL PICTURES GALLERY ====================
  function openPropertyDetailModal(propId, roomKey = "exterior", focusInput = false) {
    const prop = appState.properties.find((p) => p.id === propId);
    if (!prop) return;
    detailPropertyId = prop.id;
    detailActiveRoom = roomKey;
    const roomPhotos = prop.photos?.[roomKey] || prop.photos?.exterior || [];
    detailActivePhotoUrl = roomPhotos[0] || ROOM_PHOTOS_PRESETS.exterior[0];
    renderDetailModal();
    document.getElementById("detailModal")?.classList.add("open");
    if (focusInput) {
      setTimeout(() => document.getElementById("detailViewingInput")?.focus(), 80);
    }
  }

  function renderDetailModal() {
    const prop = appState.properties.find((p) => p.id === detailPropertyId);
    if (!prop) return;

    const isRent = prop.listingType === "rent";
    const badge = document.getElementById("detailCategoryBadge");
    if (badge) {
      badge.textContent = isRent ? "For Rent" : "Home for Sale";
      badge.className = `badge ${isRent ? "badge-rent" : "badge-sale"}`;
    }

    const titleEl = document.getElementById("detailTitle");
    const locEl = document.getElementById("detailLocation");
    if (titleEl) titleEl.textContent = prop.title;
    if (locEl) locEl.textContent = `${prop.location} • Listed by ${prop.ownerName || "Owner"}`;

    const rooms = [
      { key: "exterior", label: "Exterior" },
      { key: "bedroom", label: "Bedrooms" },
      { key: "kitchen", label: "Kitchen" },
      { key: "livingRoom", label: "Living Room" },
      { key: "bathroom", label: "Bathrooms" }
    ];

    const tabsContainer = document.getElementById("detailRoomTabs");
    if (tabsContainer) {
      tabsContainer.innerHTML = rooms
        .map((r) => {
          const count = (prop.photos?.[r.key] || []).length;
          return `
            <button type="button" class="room-tab-btn ${detailActiveRoom === r.key ? "active" : ""}" data-detail-room="${r.key}">
              ${r.label} (${count})
            </button>
          `;
        })
        .join("");
    }

    // Collect all photos across all sections so viewers can see every picture
    const allPhotos = [];
    rooms.forEach((r) => {
      (prop.photos?.[r.key] || []).forEach((url, idx) => {
        if (url) {
          allPhotos.push({
            roomKey: r.key,
            label: `${r.label} #${idx + 1}`,
            url
          });
        }
      });
    });

    if (!detailActivePhotoUrl && allPhotos.length) {
      detailActivePhotoUrl = allPhotos[0].url;
    }

    const mainImg = document.getElementById("detailMainImage");
    if (mainImg) {
      mainImg.src = detailActivePhotoUrl || ROOM_PHOTOS_PRESETS.exterior[0];
    }

    const galleryGrid = document.getElementById("detailAllPhotosGrid");
    if (galleryGrid) {
      galleryGrid.innerHTML = allPhotos
        .map(
          (item) => `
            <button
              type="button"
              class="detail-thumb-card ${item.url === detailActivePhotoUrl ? "active" : ""}"
              data-select-photo-url="${escapeHtml(item.url)}"
              data-select-photo-room="${escapeHtml(item.roomKey)}"
            >
              <img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.label)}" />
              <div class="detail-thumb-caption">${escapeHtml(item.label)}</div>
            </button>
          `
        )
        .join("");
    }

    const buyMonthly = Number(prop.buyMonthly || 2000);
    const buyYearly = buyMonthly * 12;
    const rentMonthly = Math.max(Number(prop.rentMonthly || 0), Math.round(buyMonthly * 1.25));
    const rentYearly = rentMonthly * 12;

    const metaEl = document.getElementById("detailMetaContent");
    if (metaEl) {
      metaEl.innerHTML = `
        <div class="pay-comparison" style="margin-bottom:14px;">
          <div class="pay-box">
            <div class="pay-box-label">Buy Payment Schedule</div>
            <div class="pay-line">${formatMoney(buyMonthly)}/mo</div>
            <div class="pay-line-sub">${formatMoney(buyYearly)}/yr</div>
          </div>
          <div class="pay-box rent-box">
            <div class="pay-box-label">Rent Payment Schedule</div>
            <div class="pay-line">${formatMoney(rentMonthly)}/mo</div>
            <div class="pay-line-sub">${formatMoney(rentYearly)}/yr</div>
          </div>
        </div>
        <p style="margin:0; font-size:13.5px; color:var(--ink-secondary);">${escapeHtml(prop.description || "")}</p>
      `;
    }
  }

  document.getElementById("detailRoomTabs")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-detail-room]");
    if (!btn) return;
    const prop = appState.properties.find((p) => p.id === detailPropertyId);
    if (!prop) return;
    detailActiveRoom = btn.dataset.detailRoom;
    const list = prop.photos?.[detailActiveRoom] || [];
    if (list[0]) detailActivePhotoUrl = list[0];
    renderDetailModal();
  });

  document.getElementById("detailAllPhotosGrid")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-select-photo-url]");
    if (!card) return;
    detailActivePhotoUrl = card.dataset.selectPhotoUrl;
    detailActiveRoom = card.dataset.selectPhotoRoom || detailActiveRoom;
    renderDetailModal();
  });

  document.getElementById("closeDetailModalBtn")?.addEventListener("click", () => {
    document.getElementById("detailModal")?.classList.remove("open");
  });

  document.getElementById("sendViewingRequestBtn")?.addEventListener("click", () => {
    const prop = appState.properties.find((p) => p.id === detailPropertyId);
    if (!prop) return;

    const note =
      (document.getElementById("detailViewingInput")?.value || "").trim() ||
      `Hello Admin, I would like to discuss a suitable time to inspect "${prop.title}".`;

    const dispatchViewingMessage = () => {
      const sender = appState.currentUser;
      appState.messages.push({
        id: "msg-" + Date.now(),
        propertyId: prop.id,
        propertyTitle: prop.title,
        senderName: sender.name,
        senderEmail: sender.email,
        ownerEmail: prop.ownerEmail || "admin@havenandstone.example",
        text: note,
        read: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
      persistState();
      updateUnreadBadge();
      const input = document.getElementById("detailViewingInput");
      if (input) input.value = "";
      document.getElementById("detailModal")?.classList.remove("open");
      activeChatPropertyId = prop.id;
      showToast("Message sent to Admin! Opening your conversation...");
      switchView("messages");
    };

    if (!appState.currentUser) {
      openAuthModal(
        "signup",
        "Please sign up or log in before contacting the Admin to discuss viewing times.",
        dispatchViewingMessage
      );
      return;
    }

    dispatchViewingMessage();
  });

  // ==================== UPLOADS VIEW & PHOTO SLOTS ====================
  function renderUploadsView() {
    const banner = document.getElementById("uploaderIdentityBanner");
    if (banner && appState.currentUser) {
      banner.textContent = `Signed in as ${appState.currentUser.name} (${appState.currentUser.email})`;
    }

    const chipsContainer = document.getElementById("uploadPresetChips");
    if (chipsContainer) {
      chipsContainer.innerHTML = UPLOAD_CATEGORIES.map(
        (cat) => `
          <button type="button" class="preset-chip" data-add-preset="${cat.key}">
            + Sample ${cat.key.replace(/([A-Z])/g, " $1")} Photo
          </button>
        `
      ).join("");
    }

    renderUploadCategorizedSections();
  }

  function renderUploadCategorizedSections() {
    const container = document.getElementById("uploadCategorizedSections");
    if (!container) return;

    container.innerHTML = UPLOAD_CATEGORIES.map((cat) => {
      const slots = uploadSlotsState[cat.key] || [];
      return `
        <div class="cat-section-block">
          <h4 class="cat-section-heading">${escapeHtml(cat.label)}</h4>
          <div class="pic-slots-grid">
            ${slots
              .map((url, idx) => {
                const isPaidSlot = idx >= 3;
                return `
                  <div class="pic-slot-card">
                    <div class="pic-slot-head">
                      <span class="pic-slot-num">Photo #${idx + 1}</span>
                      <span class="pic-slot-tag ${isPaidSlot ? "paid" : ""}">${
                        isPaidSlot ? `+${formatMoney(10)} Slot` : "Included"
                      }</span>
                    </div>
                    <div class="pic-thumb-box">
                      <img src="${escapeHtml(url || ROOM_PHOTOS_PRESETS.exterior[0])}" alt="Photo #${idx + 1}" />
                    </div>
                    <label class="choose-file-dark-btn">
                      <span>Choose Image File</span>
                      <input type="file" accept="image/*" style="display:none;" data-file-cat="${cat.key}" data-file-idx="${idx}" />
                    </label>
                    <input type="url" class="pic-url-input" value="${escapeHtml(url || "")}" placeholder="https://..." data-url-cat="${cat.key}" data-url-idx="${idx}" />
                    ${
                      slots.length > 1
                        ? `<button type="button" class="btn btn-danger btn-sm" data-remove-cat="${cat.key}" data-remove-idx="${idx}">Remove</button>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
            <button type="button" class="add-photo-dashed-card" data-add-slot-cat="${cat.key}">
              <span class="add-photo-plus">+</span>
              <span class="add-photo-label">Add Photo #${slots.length + 1}</span>
              <span class="add-photo-sub">${
                slots.length >= 3
                  ? `${formatMoney(10)} extra slot`
                  : `${3 - slots.length} slot(s) remaining`
              }</span>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("uploadPresetChips")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-preset]");
    if (!btn) return;
    const key = btn.dataset.addPreset;
    const presets = ROOM_PHOTOS_PRESETS[key] || ROOM_PHOTOS_PRESETS.exterior;
    const list = uploadSlotsState[key] || [];
    list.push(presets[list.length % presets.length]);
    uploadSlotsState[key] = list;
    renderUploadCategorizedSections();
  });

  document.getElementById("uploadCategorizedSections")?.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-slot-cat]");
    if (addBtn) {
      const key = addBtn.dataset.addSlotCat;
      const presets = ROOM_PHOTOS_PRESETS[key] || ROOM_PHOTOS_PRESETS.exterior;
      const list = uploadSlotsState[key] || [];
      list.push(presets[list.length % presets.length]);
      uploadSlotsState[key] = list;
      renderUploadCategorizedSections();
      return;
    }
    const remBtn = e.target.closest("[data-remove-cat]");
    if (remBtn) {
      const key = remBtn.dataset.removeCat;
      const idx = Number(remBtn.dataset.removeIdx);
      uploadSlotsState[key] = (uploadSlotsState[key] || []).filter((_, i) => i !== idx);
      renderUploadCategorizedSections();
    }
  });

  document.getElementById("uploadCategorizedSections")?.addEventListener("input", (e) => {
    const urlInput = e.target.closest("[data-url-cat]");
    if (!urlInput) return;
    const key = urlInput.dataset.urlCat;
    const idx = Number(urlInput.dataset.urlIdx);
    if (uploadSlotsState[key]) {
      uploadSlotsState[key][idx] = urlInput.value.trim();
      const img = urlInput.closest(".pic-slot-card")?.querySelector("img");
      if (img && urlInput.value.trim()) img.src = urlInput.value.trim();
    }
  });

  document.getElementById("uploadCategorizedSections")?.addEventListener("change", (e) => {
    const fileInput = e.target.closest("[data-file-cat]");
    if (!fileInput || !fileInput.files?.[0]) return;
    const key = fileInput.dataset.fileCat;
    const idx = Number(fileInput.dataset.fileIdx);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string" && uploadSlotsState[key]) {
        uploadSlotsState[key][idx] = reader.result;
        renderUploadCategorizedSections();
      }
    };
    reader.readAsDataURL(fileInput.files[0]);
  });

  document.getElementById("propertyUploadForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!appState.currentUser) {
      openAuthModal("signup", "Please sign up or log in before uploading.");
      return;
    }

    const editingId = document.getElementById("editingPropertyId")?.value || "";
    const listingType =
      document.getElementById("uploadListingType")?.value === "rent" ? "rent" : "sale";
    const title = document.getElementById("uploadTitle")?.value.trim() || "";
    const location = document.getElementById("uploadLocation")?.value.trim() || "";
    const city = document.getElementById("uploadCity")?.value.trim() || location || "Global";
    const enteredBuy = Number(document.getElementById("uploadBuyMonthly")?.value || 2000);
    const enteredRent = Number(document.getElementById("uploadRentMonthly")?.value || 0);
    const buyMonthly = Math.max(100, Math.round(toUsdFromSelected(enteredBuy)));
    const rawRentUsd = Math.round(toUsdFromSelected(enteredRent));
    const rentMonthly = Math.max(rawRentUsd, Math.round(buyMonthly * 1.25));
    const beds = Math.max(1, Number(document.getElementById("uploadBeds")?.value || 3));
    const baths = Math.max(1, Number(document.getElementById("uploadBaths")?.value || 3));
    const sqft = Math.max(200, Number(document.getElementById("uploadSqft")?.value || 3000));
    const description = document.getElementById("uploadDescription")?.value.trim() || "";

    const cleanPhotos = {};
    UPLOAD_CATEGORIES.forEach((cat) => {
      const valid = (uploadSlotsState[cat.key] || []).filter((u) => Boolean(u && u.trim()));
      cleanPhotos[cat.key] = valid.length ? valid : [ROOM_PHOTOS_PRESETS[cat.key][0]];
    });

    if (editingId) {
      appState.properties = appState.properties.map((p) =>
        p.id === editingId
          ? {
              ...p,
              listingType,
              title,
              location,
              city,
              buyMonthly,
              rentMonthly,
              beds,
              baths,
              sqft,
              description,
              photos: cleanPhotos,
              isPublic: true
            }
          : p
      );
      document.getElementById("editingPropertyId").value = "";
      document.getElementById("uploadFormHeading").textContent = "1. PROPERTY DETAILS & CATEGORY";
      document.getElementById("submitUploadBtn").textContent = "Publish Property Publicly";
      document.getElementById("cancelEditUploadBtn").style.display = "none";
      showToast("Property updated and synced publicly!");
    } else {
      const newId = "prop-" + Date.now();
      appState.properties.unshift({
        id: newId,
        title,
        listingType,
        city,
        location,
        beds,
        baths,
        sqft,
        buyMonthly,
        rentMonthly,
        isPublic: true,
        ownerEmail: appState.currentUser.email,
        ownerName: appState.currentUser.name,
        description,
        photos: cleanPhotos
      });
      activeChatPropertyId = newId;
      showToast(
        `Published "${title}" publicly under ${listingType === "rent" ? "For Rent" : "Home for Sale"}!`
      );
    }

    persistState();
    updateUnreadBadge();
    switchView("home");
  });

  document.getElementById("cancelEditUploadBtn")?.addEventListener("click", () => {
    document.getElementById("editingPropertyId").value = "";
    document.getElementById("uploadFormHeading").textContent = "1. PROPERTY DETAILS & CATEGORY";
    document.getElementById("submitUploadBtn").textContent = "Publish Property Publicly";
    document.getElementById("cancelEditUploadBtn").style.display = "none";
    switchView("messages");
  });

  // ==================== MESSAGES & STORED UPLOADS VIEW ====================
  function getUnreadMessagesForCurrentUser() {
    const user = appState.currentUser;
    if (!user) return [];
    const ownedPropIds = new Set(
      appState.properties
        .filter((p) => p.ownerEmail === user.email)
        .map((p) => p.id)
    );
    if (ownedPropIds.size === 0) return [];

    return appState.messages.filter(
      (m) =>
        ownedPropIds.has(m.propertyId) &&
        m.senderEmail !== user.email &&
        m.read === false
    );
  }

  function updateUnreadBadge() {
    const badge = document.getElementById("unreadCountBadge");
    if (!badge) return;
    const unreadCount = getUnreadMessagesForCurrentUser().length;
    badge.textContent = String(unreadCount);
    badge.classList.toggle("visible", unreadCount > 0);
  }

  function renderMessagesView() {
    const container = document.getElementById("messagesContentContainer");
    if (!container) return;

    const user = appState.currentUser;
    const userUploads = user
      ? appState.properties.filter((p) => p.ownerEmail === user.email)
      : [];

    if (!user || userUploads.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          <h2 style="margin:0 0 8px; font-size:30px; color:var(--bg-forest);">No uploads yet</h2>
          <p style="margin:0 0 20px; font-size:14px; color:var(--ink-secondary);">
            Log in and upload your property first to store your listings for editing and chat with interested clients.
          </p>
          <button type="button" class="btn btn-primary" id="goToUploadsFromEmptyBtn">
            Go to Uploads
          </button>
        </div>
      `;
      document.getElementById("goToUploadsFromEmptyBtn")?.addEventListener("click", () => {
        switchView("uploads");
      });
      return;
    }

    if (!activeChatPropertyId || !userUploads.some((p) => p.id === activeChatPropertyId)) {
      activeChatPropertyId = userUploads[0].id;
    }

    const activeProp = userUploads.find((p) => p.id === activeChatPropertyId) || userUploads[0];
    const threadMessages = appState.messages.filter((m) => m.propertyId === activeProp.id);

    // Mark incoming messages on the currently viewed property thread as read
    let markedAnyRead = false;
    appState.messages.forEach((m) => {
      if (
        m.propertyId === activeProp.id &&
        m.senderEmail !== user.email &&
        m.read === false
      ) {
        m.read = true;
        markedAnyRead = true;
      }
    });
    if (markedAnyRead) {
      persistState();
    }
    updateUnreadBadge();

    container.innerHTML = `
      <div class="messages-layout">
        <div class="panel-card" style="padding:18px;">
          <h3 style="margin:0 0 12px; font-size:22px; color:var(--bg-forest);">
            My Stored Uploads (${userUploads.length})
          </h3>
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${userUploads
              .map((item) => {
                const isSelected = item.id === activeProp.id;
                const thumb = item.photos?.exterior?.[0] || ROOM_PHOTOS_PRESETS.exterior[0];
                return `
                  <div style="border:2px solid ${
                    isSelected ? "var(--bg-forest)" : "var(--border-light)"
                  }; border-radius:14px; padding:12px; background:${
                    isSelected ? "var(--gold-tint)" : "#ffffff"
                  };">
                    <div style="display:flex; gap:10px; align-items:center;">
                      <img src="${escapeHtml(thumb)}" alt="" style="width:62px; height:62px; border-radius:10px; object-fit:cover;" />
                      <div style="min-width:0; flex:1;">
                        <div style="font-weight:800; font-size:14px; color:var(--bg-forest); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                          ${escapeHtml(item.title)}
                        </div>
                        <div style="font-size:12px; color:var(--ink-secondary);">
                          ${item.listingType === "rent" ? "For Rent" : "Home for Sale"} • ${escapeHtml(item.city || "")}
                        </div>
                        <div style="font-size:11.5px; font-weight:700; color:var(--emerald-accent); margin-top:2px;">
                          Buy: ${formatMoney(item.buyMonthly)}/mo • Rent: ${formatMoney(item.rentMonthly)}/mo
                        </div>
                      </div>
                    </div>
                    <div style="display:flex; gap:8px; margin-top:10px;">
                      <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-select-chat-prop="${escapeHtml(item.id)}">
                        Open Chat
                      </button>
                      <button type="button" class="btn btn-outline btn-sm" data-edit-upload-prop="${escapeHtml(item.id)}">
                        Edit Property
                      </button>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="chat-window">
          <div class="chat-header">
            <div>
              <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em; color:var(--gold-primary); font-weight:700;">
                Property Inquiry Space
              </div>
              <div style="font-size:17px; font-weight:700;">${escapeHtml(activeProp.title)}</div>
            </div>
            <span class="badge badge-public">${threadMessages.length} Message(s)</span>
          </div>

          <div class="chat-bubbles" id="chatBubblesList">
            ${
              threadMessages.length
                ? threadMessages
                    .map((msg) => {
                      const isOutgoing = msg.senderEmail === user.email;
                      return `
                        <div class="bubble-row ${isOutgoing ? "outgoing" : "incoming"}">
                          <div class="bubble-meta">
                            ${escapeHtml(isOutgoing ? "You" : msg.senderName)} • ${escapeHtml(msg.timestamp || "")}
                          </div>
                          <div class="bubble">${escapeHtml(msg.text)}</div>
                        </div>
                      `;
                    })
                    .join("")
                : `<div style="text-align:center; color:var(--ink-muted); font-size:13px; margin:auto;">No client inquiries on this listing yet. Send a note below or wait for buyers to message you.</div>`
            }
          </div>

          <form class="chat-composer" id="chatReplyForm">
            <input type="text" id="chatReplyInput" class="input" placeholder="Reply to interested buyers or renters..." required />
            <button type="submit" class="btn btn-gold">Send</button>
          </form>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-select-chat-prop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChatPropertyId = btn.dataset.selectChatProp;
        renderMessagesView();
      });
    });

    container.querySelectorAll("[data-edit-upload-prop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prop = appState.properties.find((p) => p.id === btn.dataset.editUploadProp);
        if (!prop) return;
        document.getElementById("editingPropertyId").value = prop.id;
        document.getElementById("uploadListingType").value = prop.listingType || "sale";
        document.getElementById("uploadTitle").value = prop.title || "";
        document.getElementById("uploadLocation").value = prop.location || "";
        document.getElementById("uploadCity").value = prop.city || "";
        const cfg = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
        document.getElementById("uploadBuyMonthly").value = Math.round((prop.buyMonthly || 2000) * cfg.rate);
        document.getElementById("uploadRentMonthly").value = Math.round((prop.rentMonthly || 2800) * cfg.rate);
        document.getElementById("uploadBeds").value = prop.beds || 3;
        document.getElementById("uploadBaths").value = prop.baths || 3;
        document.getElementById("uploadSqft").value = prop.sqft || 3000;
        document.getElementById("uploadDescription").value = prop.description || "";
        uploadSlotsState = {
          exterior: [...(prop.photos?.exterior || [ROOM_PHOTOS_PRESETS.exterior[0]])],
          bedroom: [...(prop.photos?.bedroom || [ROOM_PHOTOS_PRESETS.bedroom[0]])],
          kitchen: [...(prop.photos?.kitchen || [ROOM_PHOTOS_PRESETS.kitchen[0]])],
          livingRoom: [...(prop.photos?.livingRoom || [ROOM_PHOTOS_PRESETS.livingRoom[0]])],
          bathroom: [...(prop.photos?.bathroom || [ROOM_PHOTOS_PRESETS.bathroom[0]])]
        };
        document.getElementById("uploadFormHeading").textContent = "EDITING PROPERTY LISTING";
        document.getElementById("submitUploadBtn").textContent = "Save Updated Listing";
        document.getElementById("cancelEditUploadBtn").style.display = "inline-flex";
        switchView("uploads");
      });
    });

    document.getElementById("chatReplyForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chatReplyInput");
      const text = (input?.value || "").trim();
      if (!text) return;
      appState.messages.push({
        id: "msg-" + Date.now(),
        propertyId: activeProp.id,
        propertyTitle: activeProp.title,
        senderName: user.name,
        senderEmail: user.email,
        ownerEmail: activeProp.ownerEmail,
        text,
        read: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
      persistState();
      updateUnreadBadge();
      renderMessagesView();
    });
  }

  // ==================== MULTI-CURRENCY SELECTOR ====================
  function updateCurrencyLabels() {
    const cfg = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
    const buyLabel = document.getElementById("labelBuyMonthly");
    const rentLabel = document.getElementById("labelRentMonthly");
    const slotNotice = document.getElementById("uploadSlotFeeNotice");
    if (buyLabel) {
      buyLabel.textContent = `Monthly Buy Pay (${cfg.code} ${cfg.symbol.trim()}) *`;
    }
    if (rentLabel) {
      rentLabel.textContent = `Monthly Rent Pay (${cfg.code} ${cfg.symbol.trim()}) — Must Exceed Buy Pay *`;
    }
    if (slotNotice) {
      slotNotice.textContent = `Each category allows up to 3 photos/details. Pay ${formatMoney(10)} per extra slot beyond 3.`;
    }
  }

  const currencySelectorEl = document.getElementById("currencySelector");
  if (currencySelectorEl) {
    currencySelectorEl.value = selectedCurrency;
    currencySelectorEl.addEventListener("change", (e) => {
      const nextCode = e.target.value;
      if (CURRENCIES[nextCode]) {
        selectedCurrency = nextCode;
        localStorage.setItem(CURRENCY_STORAGE_KEY, selectedCurrency);
        updateCurrencyLabels();
        renderHome();
        renderMessagesView();
        renderUploadCategorizedSections();
        if (document.getElementById("detailModal")?.classList.contains("open")) {
          renderDetailModal();
        }
        showToast(`Currency updated to ${selectedCurrency}`);
      }
    });
  }

  // Initial Startup
  updateCurrencyLabels();
  renderAuthControls();
  updateUnreadBadge();
  renderHome();
})();