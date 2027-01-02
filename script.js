(function () {
  "use strict";

  const cfg = window.PAGE_CONFIG || {};

  // Iconos SVG limpios para los enlaces
  const ICONS = {
    github:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>',
    instagram:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>',
    twitter:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    tiktok:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
    discord:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.01.06.02.09.01c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12z"/></svg>',
    user:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
    cpu:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3v2H7a2 2 0 0 0-2 2v2H3v2h2v2H3v2h2v2a2 2 0 0 0 2 2h2v2h2v-2h2v2h2v-2h2a2 2 0 0 0 2-2v-2h2v-2h-2v-2h2V9h-2V7a2 2 0 0 0-2-2h-2V3h-2v2h-2V3H9m-2 4h10v10H7V7m2 2v6h6V9H9z"/></svg>',
    code:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.7 15.9L4.8 12l3.9-3.9a.996.996 0 1 0-1.41-1.41L2.7 11.29a.996.996 0 0 0 0 1.41l4.59 4.59c.39.39 1.02.39 1.41 0c.39-.38.39-1.02 0-1.4zm6.6 0l3.9-3.9l-3.9-3.9a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41l-4.59 4.59a.996.996 0 1 1-1.41-1.41z"/></svg>',
    link:
      '<svg class="link-btn__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
    chevron:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>',
  };

  // Referencias DOM
  const entryGate = document.getElementById("entryGate");
  const mainStage = document.getElementById("mainStage");
  const backdropImage = document.getElementById("backdropImage");
  const backdropVideo = document.getElementById("backdropVideo");
  const profileCard = document.getElementById("profileCard");
  const cardGlow = document.getElementById("cardGlow");
  const mainView = document.getElementById("mainView");
  const aboutView = document.getElementById("aboutView");
  const setupView = document.getElementById("setupView");
  const avatarImg = document.getElementById("avatarImg");
  const statusDot = document.getElementById("statusDot");
  const profileHandle = document.getElementById("profileHandle");
  const verifiedBadge = document.getElementById("verifiedBadge");
  const decoBadge = document.getElementById("decoBadge");
  const profileQuote = document.getElementById("profileQuote");
  const spainClock = document.getElementById("spainClock");
  const discordActivity = document.getElementById("discordActivity");
  const linksList = document.getElementById("linksList");

  const aboutTitle = document.getElementById("aboutTitle");
  const aboutBio = document.getElementById("aboutBio");
  const aboutSections = document.getElementById("aboutSections");
  const aboutLocation = document.getElementById("aboutLocation");
  const aboutMiniHandle = document.getElementById("aboutMiniHandle");
  const closeAboutBtn = document.getElementById("closeAboutBtn");

  const setupTitle = document.getElementById("setupTitle");
  const setupBadge = document.getElementById("setupBadge");
  const specsGrid = document.getElementById("specsGrid");
  const projectsList = document.getElementById("projectsList");
  const setupMiniHandle = document.getElementById("setupMiniHandle");
  const closeSetupBtn = document.getElementById("closeSetupBtn");

  const toastEl = document.getElementById("toast");

  // Reproductor
  const playerCard = document.querySelector(".player-card");
  const trackCover = document.getElementById("trackCover");
  const trackTitle = document.getElementById("trackTitle");
  const trackArtist = document.getElementById("trackArtist");
  const prevTrackBtn = document.getElementById("prevTrackBtn");
  const playBtn = document.getElementById("playBtn");
  const nextTrackBtn = document.getElementById("nextTrackBtn");
  const muteBtn = document.getElementById("muteBtn");
  const volumeSlider = document.getElementById("volumeSlider");
  const progressSlider = document.getElementById("progressSlider");
  const currentTimeEl = document.getElementById("currentTime");
  const totalTimeEl = document.getElementById("totalTime");
  const audioEl = document.getElementById("audioEl");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function applyConfig() {
    if (cfg.pageTitle) document.title = cfg.pageTitle;

    const p = cfg.profile || {};
    if (p.background) {
      backdropImage.style.backgroundImage = `url("${p.background}")`;
      if (backdropVideo) backdropVideo.poster = p.background;
    }
    if (p.backgroundVideo && backdropVideo) {
      backdropVideo.src = p.backgroundVideo;
      backdropVideo.muted = true;
      backdropVideo.addEventListener("canplay", () => {
        backdropVideo.classList.add("is-ready");
        backdropImage.style.display = "none";
        backdropVideo.play().catch(() => {});
      });
      backdropVideo.load();
    } else if (backdropVideo) {
      backdropVideo.style.display = "none";
    }
    if (p.avatar) avatarImg.src = p.avatar;
    if (p.handle) {
      profileHandle.textContent = p.handle;
      aboutMiniHandle.textContent = p.handle;
      if (setupMiniHandle) setupMiniHandle.textContent = p.handle;
      avatarImg.alt = `Avatar de ${p.handle}`;
    }
    if (p.quote) {
      if (prefersReducedMotion || !entryGate) {
        profileQuote.textContent = p.quote;
      } else {
        profileQuote.textContent = "";
        profileQuote.setAttribute("aria-label", p.quote);
      }
    }

    if (!p.statusActive) {
      statusDot.classList.add("is-hidden");
    } else if (p.statusTooltip) {
      statusDot.title = p.statusTooltip;
    }

    verifiedBadge.style.display = p.verified === false ? "none" : "inline-flex";
    if (p.badgeEmoji) {
      decoBadge.textContent = p.badgeEmoji;
      decoBadge.style.display = "inline";
    } else {
      decoBadge.style.display = "none";
    }

    // About Me
    const a = cfg.about || {};
    if (a.title) aboutTitle.textContent = a.title;
    if (a.bio) aboutBio.textContent = a.bio;
    if (a.location) aboutLocation.textContent = a.location;

    aboutSections.innerHTML = "";

    if (Array.isArray(a.whoIAm) && a.whoIAm.length) {
      const sec = document.createElement("div");
      sec.innerHTML = `
        <div class="about-block-label">Who I Am</div>
        <div class="who-grid">
          ${a.whoIAm
            .map(
              (item) => `
            <div class="who-item">
              <span class="who-item__label">${escapeHtml(item.label)}</span>
              <span class="who-item__value">${escapeHtml(item.value)}</span>
            </div>`
            )
            .join("")}
        </div>
      `;
      aboutSections.appendChild(sec);
    }

    if (Array.isArray(a.hobbies) && a.hobbies.length) {
      const sec = document.createElement("div");
      sec.innerHTML = `
        <div class="about-block-label">Hobbies</div>
        <div class="about-tags">
          ${a.hobbies.map((h) => `<span class="about-tag about-tag--accent">${escapeHtml(h)}</span>`).join("")}
        </div>
      `;
      aboutSections.appendChild(sec);
    }

    if (Array.isArray(a.likes) && a.likes.length) {
      const sec = document.createElement("div");
      sec.innerHTML = `
        <div class="about-block-label">Likes</div>
        <div class="about-tags">
          ${a.likes.map((l) => `<span class="about-tag">${escapeHtml(l)}</span>`).join("")}
        </div>
      `;
      aboutSections.appendChild(sec);
    }

    if (a.dislikes) {
      const sec = document.createElement("div");
      sec.innerHTML = `
        <div class="about-block-label">Dislikes</div>
        <div class="about-note">${escapeHtml(a.dislikes)}</div>
      `;
      aboutSections.appendChild(sec);
    }

    if (a.extraInfo) {
      const sec = document.createElement("div");
      sec.innerHTML = `
        <div class="about-block-label">Extra Info</div>
        <div class="about-note about-note--extra">${escapeHtml(a.extraInfo)}</div>
      `;
      aboutSections.appendChild(sec);
    }

    // Setup & Projects
    const s = cfg.setup || {};
    if (setupTitle && s.title) setupTitle.textContent = s.title;
    if (setupBadge && s.badge) setupBadge.textContent = s.badge;
    if (specsGrid) {
      specsGrid.innerHTML = (s.specs || [])
        .map(
          (item) => `
          <div class="who-item">
            <span class="who-item__label">${escapeHtml(item.label)}</span>
            <span class="who-item__value">${escapeHtml(item.value)}</span>
          </div>`
        )
        .join("");
    }
    renderProjects(s.fallbackProjects || []);

    // Enlaces
    renderLinks(cfg.links || []);

    // Música (playlist o track único)
    loadTrack(currentTrackIndex, false);
  }

  function renderProjects(items) {
    if (!projectsList) return;
    projectsList.innerHTML = items
      .map(
        (repo) => `
        <a class="project-card" href="${escapeHtml(repo.url || "#")}" target="_blank" rel="noopener noreferrer">
          <div class="project-card__top">
            <span class="project-card__name">${escapeHtml(repo.name)}</span>
            ${repo.language ? `<span class="project-card__lang">${escapeHtml(repo.language)}</span>` : ""}
          </div>
          ${repo.description ? `<p class="project-card__desc">${escapeHtml(repo.description)}</p>` : ""}
        </a>`
      )
      .join("");
  }

  let githubLoaded = false;
  async function loadGithubRepos() {
    if (githubLoaded) return;
    const user = cfg.setup?.githubUser;
    if (!user) return;
    githubLoaded = true;
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=4`);
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos) || repos.length === 0) return;
      const mapped = repos
        .filter((r) => !r.fork)
        .slice(0, 3)
        .map((r) => ({
          name: r.name,
          description: r.description || "Repository on GitHub",
          language: r.language || "Repo",
          url: r.html_url,
        }));
      if (mapped.length > 0) renderProjects(mapped);
    } catch {
      // Mantiene fallbackProjects si falla la red
    }
  }

  function updateSpainClock() {
    const tz = cfg.profile?.timezone || "Europe/Madrid";
    const loc = cfg.profile?.locationLabel || "Spain";
    try {
      const timeStr = new Intl.DateTimeFormat("es-ES", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      if (spainClock) spainClock.textContent = `${loc} · ${timeStr}`;
      if (aboutLocation) aboutLocation.textContent = `${loc} · ${timeStr}`;
    } catch {
      if (spainClock) spainClock.textContent = loc;
    }
  }

  async function refreshLanyardStatus() {
    const uid = cfg.profile?.discordUserId;
    if (!uid || document.hidden) return;
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(uid)}`);
      if (!res.ok) return;
      const json = await res.json();
      const data = json?.data;
      if (!data) return;

      const status = data.discord_status || "offline";
      statusDot.classList.remove("is-online", "is-idle", "is-dnd", "is-offline");
      statusDot.classList.add(`is-${status}`);
      const labels = {
        online: "Discord: Online",
        idle: "Discord: Idle",
        dnd: "Discord: Do Not Disturb",
        offline: "Discord: Offline",
      };
      statusDot.title = labels[status] || "Discord";

      const game = Array.isArray(data.activities)
        ? data.activities.find((a) => a.type === 0 && a.name)
        : null;
      if (discordActivity) {
        if (game) {
          discordActivity.textContent = `Playing ${game.name}`;
          discordActivity.classList.remove("is-hidden");
        } else if (data.listening_to_spotify && data.spotify?.song) {
          discordActivity.textContent = `Spotify: ${data.spotify.song}`;
          discordActivity.classList.remove("is-hidden");
        } else {
          discordActivity.classList.add("is-hidden");
        }
      }
    } catch {
      // Silencioso si aún no está conectado a Lanyard
    }
  }

  function renderLinks(links) {
    linksList.innerHTML = "";
    links.forEach((item) => {
      const iconHtml = ICONS[item.icon] || ICONS.link;
      let el = null;

      if (item.type === "link") {
        const a = document.createElement("a");
        const href = item.url || "#";
        const isExternal = /^https?:\/\//i.test(href);
        a.className = "link-btn";
        a.href = href;
        if (isExternal) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = `
          <span class="link-btn__content">${iconHtml}<span>${escapeHtml(item.label)}</span></span>
          <span class="link-btn__trail">${isExternal ? ICONS.arrow : ICONS.chevron}</span>
        `;
        el = a;
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "link-btn";

        if (item.type === "copy") {
          btn.innerHTML = `
            <span class="link-btn__content">${iconHtml}<span>${escapeHtml(item.label)}</span></span>
            <span class="link-btn__trail">${ICONS.copy}</span>
          `;
          btn.addEventListener("click", async () => {
            const textToCopy = item.copyValue || item.label;
            try {
              await navigator.clipboard.writeText(textToCopy);
            } catch {
              const tmp = document.createElement("textarea");
              tmp.value = textToCopy;
              document.body.appendChild(tmp);
              tmp.select();
              document.execCommand("copy");
              document.body.removeChild(tmp);
            }
            const trail = btn.querySelector(".link-btn__trail");
            btn.classList.add("is-copied");
            trail.innerHTML = ICONS.check;
            showToast(item.toastMessage || `Copiado: ${textToCopy}`);
            setTimeout(() => {
              btn.classList.remove("is-copied");
              trail.innerHTML = ICONS.copy;
            }, 1800);
          });
        } else if (item.type === "about") {
          btn.innerHTML = `
            <span class="link-btn__content">${iconHtml}<span>${escapeHtml(item.label)}</span></span>
            <span class="link-btn__trail">${ICONS.chevron}</span>
          `;
          btn.addEventListener("click", () => togglePanel("about", true));
        } else if (item.type === "setup") {
          btn.innerHTML = `
            <span class="link-btn__content">${iconHtml}<span>${escapeHtml(item.label)}</span></span>
            <span class="link-btn__trail">${ICONS.chevron}</span>
          `;
          btn.addEventListener("click", () => togglePanel("setup", true));
        }

        el = btn;
      }

      if (el) {
        linksList.appendChild(el);
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function togglePanel(panel, open) {
    const showAbout = panel === "about" && open;
    const showSetup = panel === "setup" && open;
    profileCard.classList.toggle("is-about", showAbout);
    profileCard.classList.toggle("is-setup", showSetup);
    mainView.setAttribute("aria-hidden", String(showAbout || showSetup));
    aboutView.setAttribute("aria-hidden", String(!showAbout));
    if (setupView) setupView.setAttribute("aria-hidden", String(!showSetup));
    if (showAbout) closeAboutBtn.focus();
    if (showSetup) {
      loadGithubRepos();
      if (closeSetupBtn) closeSetupBtn.focus();
    }
  }

  closeAboutBtn.addEventListener("click", () => togglePanel("about", false));
  if (closeSetupBtn) {
    closeSetupBtn.addEventListener("click", () => togglePanel("setup", false));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (profileCard.classList.contains("is-about")) togglePanel("about", false);
      if (profileCard.classList.contains("is-setup")) togglePanel("setup", false);
    }
  });

  /* ==========================================================================
     Reproductor musical con mini playlist (<audio> nativo, ligero)
     ========================================================================== */
  const playlist =
    Array.isArray(cfg.playlist) && cfg.playlist.length > 0
      ? cfg.playlist
      : [cfg.music || {}];
  let currentTrackIndex = 0;

  let isPlaying = false;
  let isMuted = false;
  let volume = 0.65;
  let lastNonZeroVolume = 0.65;

  const AUDIO_PREFS_KEY = "papiarca_audio_prefs";
  try {
    const savedPrefs = JSON.parse(localStorage.getItem(AUDIO_PREFS_KEY) || "null");
    if (savedPrefs && typeof savedPrefs === "object") {
      if (typeof savedPrefs.volume === "number" && savedPrefs.volume >= 0 && savedPrefs.volume <= 1) {
        volume = savedPrefs.volume;
        if (volume > 0) lastNonZeroVolume = volume;
      }
      if (typeof savedPrefs.isMuted === "boolean") {
        isMuted = savedPrefs.isMuted;
      }
    }
  } catch {
    // Ignorar si localStorage no está disponible
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function updateSliderUI(current, total) {
    const pct = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
    progressSlider.value = pct;
    progressSlider.style.setProperty("--progress", `${pct}%`);
    currentTimeEl.textContent = formatTime(current);
    totalTimeEl.textContent = formatTime(total);
  }

  function setPlayingState(playing) {
    isPlaying = playing;
    playerCard.classList.toggle("is-playing", playing);
  }

  audioEl.addEventListener("loadedmetadata", () => {
    updateSliderUI(0, audioEl.duration || 0);
  });
  audioEl.addEventListener("timeupdate", () => {
    updateSliderUI(audioEl.currentTime, audioEl.duration || 0);
  });
  audioEl.addEventListener("play", () => {
    setPlayingState(true);
  });
  audioEl.addEventListener("pause", () => {
    setPlayingState(false);
  });
  window.addEventListener("pageshow", () => {
    setPlayingState(!audioEl.paused && !audioEl.ended);
    updateSliderUI(audioEl.currentTime || 0, audioEl.duration || 0);
  });
  audioEl.addEventListener("ended", () => {
    if (playlist.length > 1) {
      loadTrack(currentTrackIndex + 1, true);
    } else {
      setPlayingState(false);
    }
  });

  function loadTrack(index, autoplay) {
    currentTrackIndex = ((index % playlist.length) + playlist.length) % playlist.length;
    const track = playlist[currentTrackIndex] || {};

    if (track.title) {
      trackTitle.textContent = track.title;
      trackTitle.title = track.title;
    }
    if (track.artist) {
      trackArtist.textContent = track.artist;
      trackArtist.title = track.artist;
    }
    if (track.cover) trackCover.src = track.cover;

    audioEl.pause();

    if (track.audioSrc) {
      audioEl.src = track.audioSrc;
      audioEl.loop = playlist.length === 1;
      audioEl.muted = isMuted || volume === 0;
      audioEl.volume = volume;
    } else {
      audioEl.removeAttribute("src");
    }

    updateSliderUI(0, 0);
    setPlayingState(false);

    if (autoplay) {
      startMusic();
    }
  }

  async function startMusic() {
    if (!audioEl.src) return;
    if (audioEl.paused) {
      try {
        await audioEl.play();
        setPlayingState(true);
      } catch {
        showToast("No se pudo reproducir el audio");
      }
    }
  }

  function pauseMusic() {
    audioEl.pause();
    setPlayingState(false);
  }

  playBtn.addEventListener("click", async () => {
    if (audioEl.paused) {
      await startMusic();
    } else {
      pauseMusic();
    }
  });

  if (prevTrackBtn) {
    prevTrackBtn.addEventListener("click", () => {
      loadTrack(currentTrackIndex - 1, isPlaying);
    });
  }
  if (nextTrackBtn) {
    nextTrackBtn.addEventListener("click", () => {
      loadTrack(currentTrackIndex + 1, isPlaying);
    });
  }

  function applyVolumeUI() {
    const effective = isMuted ? 0 : volume;
    const pct = Math.round(effective * 100);
    volumeSlider.value = pct;
    volumeSlider.style.setProperty("--vol", `${pct}%`);
    volumeSlider.title = `Volumen: ${pct}%`;
    muteBtn.classList.toggle("is-muted", isMuted || volume === 0);

    audioEl.muted = isMuted || volume === 0;
    audioEl.volume = volume;

    try {
      localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify({ volume, isMuted }));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  applyVolumeUI();

  function typeQuote(text) {
    if (!profileQuote || !text) return;
    if (prefersReducedMotion) {
      profileQuote.textContent = text;
      return;
    }

    profileQuote.innerHTML = "";
    const caret = document.createElement("span");
    caret.className = "quote-caret";
    caret.setAttribute("aria-hidden", "true");
    profileQuote.appendChild(caret);

    const chars = Array.from(text);
    let idx = 0;

    function nextChar() {
      if (idx >= chars.length) {
        setTimeout(() => {
          caret.classList.add("is-done");
        }, 1600);
        return;
      }

      const ch = chars[idx];
      const span = document.createElement("span");
      span.className = "quote-char";
      span.textContent = ch;
      profileQuote.insertBefore(span, caret);
      idx += 1;

      let delay = 48 + Math.random() * 28;
      if (ch === " ") delay = 36 + Math.random() * 20;
      else if (ch === ".") delay = 210;
      else if (ch === "," || ch === "'") delay = 95;

      setTimeout(nextChar, delay);
    }

    setTimeout(nextChar, 380);
  }

  // Pantalla de entrada ([ click here ]) -> entra al menú e inicia la música automáticamente
  let hasEntered = false;
  function enterSite() {
    if (hasEntered) return;
    hasEntered = true;
    if (entryGate) {
      entryGate.classList.add("is-leaving");
    }
    if (mainStage) {
      mainStage.classList.add("is-entered");
    }
    startMusic();
    typeQuote((cfg.profile && cfg.profile.quote) || "");
  }

  if (entryGate) {
    entryGate.addEventListener("click", enterSite);
    entryGate.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite();
      }
    });
  } else if (mainStage) {
    mainStage.classList.add("is-entered");
  }

  muteBtn.addEventListener("click", () => {
    if (isMuted || volume === 0) {
      isMuted = false;
      if (volume === 0) volume = lastNonZeroVolume || 0.65;
    } else {
      isMuted = true;
    }
    applyVolumeUI();
  });

  volumeSlider.addEventListener("input", () => {
    const val = Number(volumeSlider.value) / 100;
    volume = val;
    if (val > 0) {
      lastNonZeroVolume = val;
      isMuted = false;
    } else {
      isMuted = true;
    }
    applyVolumeUI();
  });

  progressSlider.addEventListener("input", () => {
    const pct = Number(progressSlider.value) / 100;
    if (audioEl.duration) {
      audioEl.currentTime = pct * audioEl.duration;
      updateSliderUI(audioEl.currentTime, audioEl.duration);
    }
  });

  /* ==========================================================================
     Movimiento 3D fluido y ligero con el ratón (0 escrituras DOM en mousemove)
     ========================================================================== */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && cfg.effects?.cardTilt !== false) {
    const motion = {
      rx: 0,
      ry: 0,
      targetRx: 0,
      targetRy: 0,
      glowX: 0,
      glowY: 0,
      glowDirty: false,
      rafId: null,
    };

    let cardRect = profileCard.getBoundingClientRect();
    const updateCardRect = () => {
      cardRect = profileCard.getBoundingClientRect();
    };
    window.addEventListener("resize", updateCardRect, { passive: true });
    profileCard.addEventListener("mouseenter", updateCardRect, { passive: true });

    function scheduleMotion() {
      if (!motion.rafId) {
        motion.rafId = requestAnimationFrame(animateMotion);
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        const insideCard =
          e.clientX >= cardRect.left &&
          e.clientX <= cardRect.right &&
          e.clientY >= cardRect.top &&
          e.clientY <= cardRect.bottom;

        const aboutDamp =
          profileCard.classList.contains("is-about") || profileCard.classList.contains("is-setup")
            ? 0.35
            : 1;

        if (insideCard) {
          const lx = e.clientX - cardRect.left;
          const ly = e.clientY - cardRect.top;
          motion.glowX = lx;
          motion.glowY = ly;
          motion.glowDirty = true;

          const cx = (lx / cardRect.width - 0.5) * 2;
          const cy = (ly / cardRect.height - 0.5) * 2;
          motion.targetRy = cx * 4.2 * aboutDamp;
          motion.targetRx = -cy * 3.8 * aboutDamp;
        } else {
          const nx = (e.clientX / vw - 0.5) * 2;
          const ny = (e.clientY / vh - 0.5) * 2;
          motion.targetRy = nx * 2.0 * aboutDamp;
          motion.targetRx = -ny * 1.6 * aboutDamp;
        }

        scheduleMotion();
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      motion.targetRx = 0;
      motion.targetRy = 0;
      scheduleMotion();
    });

    function animateMotion() {
      if (motion.glowDirty && cardGlow) {
        cardGlow.style.transform = `translate3d(${motion.glowX.toFixed(1)}px, ${motion.glowY.toFixed(1)}px, 0)`;
        motion.glowDirty = false;
      }

      const ease = 0.16;
      const dRx = motion.targetRx - motion.rx;
      const dRy = motion.targetRy - motion.ry;

      if (Math.abs(dRx) < 0.02 && Math.abs(dRy) < 0.02) {
        motion.rx = motion.targetRx;
        motion.ry = motion.targetRy;
        profileCard.style.transform = `perspective(1100px) rotateX(${motion.rx.toFixed(2)}deg) rotateY(${motion.ry.toFixed(2)}deg)`;
        motion.rafId = null;
        return;
      }

      motion.rx += dRx * ease;
      motion.ry += dRy * ease;
      profileCard.style.transform = `perspective(1100px) rotateX(${motion.rx.toFixed(2)}deg) rotateY(${motion.ry.toFixed(2)}deg)`;
      motion.rafId = requestAnimationFrame(animateMotion);
    }
  }

  /* ==========================================================================
     Cursor círculo nativo + estela luminosa con dirty-rect (máxima fluidez)
     ========================================================================== */
  function initStarCursor() {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion) return;

    const canvas = document.getElementById("cursorCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    document.body.classList.add("has-star-cursor");

    let w = 0;
    let h = 0;
    let dirtyBox = null;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      dirtyBox = null;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let prevX = -1;
    let prevY = -1;
    let rafId = null;
    const MAX_AGE_MS = 320;
    const MAX_POINTS = 26;
    const trail = [];
    const sparks = [];

    function ensureTick() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function pushPoint(x, y, ts) {
      if (prevX >= 0) {
        const dx = x - prevX;
        const dy = y - prevY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 9) return;
        if (distSq > 64 && sparks.length < 10 && Math.random() < 0.28) {
          sparks.push({
            x: x + (Math.random() - 0.5) * 3,
            y: y + (Math.random() - 0.5) * 3,
            vx: -dx * 0.02 + (Math.random() - 0.5) * 0.3,
            vy: -dy * 0.02 + (Math.random() - 0.5) * 0.3,
            r: 0.65 + Math.random() * 0.85,
            t: ts,
          });
        }
      }
      trail.push({ x, y, t: ts });
      if (trail.length > MAX_POINTS) trail.shift();
      prevX = x;
      prevY = y;
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        const now = performance.now();
        const samples = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : null;
        if (samples && samples.length > 0) {
          const step = samples.length > 4 ? Math.ceil(samples.length / 4) : 1;
          for (let i = 0; i < samples.length; i += step) {
            pushPoint(samples[i].clientX, samples[i].clientY, now);
          }
          const last = samples[samples.length - 1];
          pushPoint(last.clientX, last.clientY, now);
        } else {
          pushPoint(e.clientX, e.clientY, now);
        }
        ensureTick();
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      prevX = -1;
      prevY = -1;
    });

    function tick(now) {
      if (dirtyBox) {
        ctx.clearRect(dirtyBox.x, dirtyBox.y, dirtyBox.w, dirtyBox.h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }

      while (trail.length > 0 && now - trail[0].t > MAX_AGE_MS) {
        trail.shift();
      }

      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;

      if (trail.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < trail.length; i += 1) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const pNext = trail[i + 1] || p1;
          const midX = (p1.x + pNext.x) * 0.5;
          const midY = (p1.y + pNext.y) * 0.5;
          const prevMidX = i === 1 ? p0.x : (p0.x + p1.x) * 0.5;
          const prevMidY = i === 1 ? p0.y : (p0.y + p1.y) * 0.5;

          if (p0.x < minX) minX = p0.x;
          if (p0.y < minY) minY = p0.y;
          if (p0.x > maxX) maxX = p0.x;
          if (p0.y > maxY) maxY = p0.y;
          if (p1.x < minX) minX = p1.x;
          if (p1.y < minY) minY = p1.y;
          if (p1.x > maxX) maxX = p1.x;
          if (p1.y > maxY) maxY = p1.y;

          const ageFactor = Math.max(0, 1 - (now - p1.t) / MAX_AGE_MS);
          const posFactor = i / trail.length;
          const alpha = ageFactor * posFactor;

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
          ctx.strokeStyle = `rgba(220, 220, 232, ${(alpha * 0.24).toFixed(3)})`;
          ctx.lineWidth = 1.6 + posFactor * 4.4;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.88).toFixed(3)})`;
          ctx.lineWidth = 0.5 + posFactor * 2.0;
          ctx.stroke();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const sp = sparks[i];
        const age = (now - sp.t) / 220;
        if (age >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx;
        sp.y += sp.vy;
        if (sp.x < minX) minX = sp.x;
        if (sp.y < minY) minY = sp.y;
        if (sp.x > maxX) maxX = sp.x;
        if (sp.y > maxY) maxY = sp.y;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${((1 - age) * 0.65).toFixed(3)})`;
        ctx.fill();
      }

      if (minX <= maxX) {
        const pad = 16;
        dirtyBox = {
          x: Math.max(0, Math.floor(minX - pad)),
          y: Math.max(0, Math.floor(minY - pad)),
          w: Math.min(w, Math.ceil(maxX - minX + pad * 2)),
          h: Math.min(h, Math.ceil(maxY - minY + pad * 2)),
        };
      } else {
        dirtyBox = null;
      }

      if (trail.length > 0 || sparks.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }
  }

  applyConfig();
  updateSpainClock();
  setInterval(updateSpainClock, 15000);
  refreshLanyardStatus();
  setInterval(refreshLanyardStatus, 45000);
  initStarCursor();
})();
