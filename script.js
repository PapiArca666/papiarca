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
        a.className = "link-btn";
        a.href = item.url || "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `
          <span class="link-btn__content">${iconHtml}<span>${escapeHtml(item.label)}</span></span>
          <span class="link-btn__trail">${ICONS.arrow}</span>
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
     Reproductor musical con mini playlist (MP3 real o piano realista)
     ========================================================================== */
  const playlist =
    Array.isArray(cfg.playlist) && cfg.playlist.length > 0
      ? cfg.playlist
      : [cfg.music || {}];
  let currentTrackIndex = 0;
  let hasRealAudio = false;
  let fallbackDuration = 158;

  let isPlaying = false;
  let isMuted = false;
  let volume = 0.65;
  let lastNonZeroVolume = 0.65;
  let simTime = 0;
  let simTimer = null;

  // Sintetizador acústico de piano si la pista no tiene MP3
  let audioCtx = null;
  let ambientGain = null;
  let convolverNode = null;
  let noiseBuffer = null;
  let noteTimer = null;
  let stepIndex = 0;

  const NOTE_HZ = {
    F1: 43.65, Fs1: 46.25, Gs1: 51.91, A1: 55.0, B1: 61.74,
    C2: 65.41, Cs2: 69.3, D2: 73.42, Eb2: 77.78, Fs2: 92.5, G2: 98.0, Gs2: 103.83, A2: 110.0, Bb2: 116.54, B2: 123.47,
    C3: 130.81, Cs3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, Gs3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Ds4: 311.13, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Gs4: 415.3, A4: 440.0, Bb4: 466.16,
  };

  // Compases 1-8 de Moonlight Sonata
  const MOONLIGHT_BARS = [
    { bass: ["Cs2", "Cs3"], arp: ["Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4"], mel: {} },
    { bass: ["B1", "B2"], arp: ["Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4"], mel: {} },
    { bass: ["A1", "A2"], bassMid: ["Fs1", "Fs2"], arp: ["A3", "Cs4", "E4", "A3", "Cs4", "E4", "A3", "D4", "Fs4", "A3", "D4", "Fs4"], mel: {} },
    { bass: ["Gs1", "Gs2"], arp: ["Gs3", "C4", "Fs4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "Ds4", "Fs3", "C4", "Ds4"], mel: {} },
    { bass: ["Cs2", "Cs3"], arp: ["E3", "Gs3", "Cs4", "E3", "Gs3", "Cs4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4"], mel: { 9: ["Gs4", 1.25], 11: ["Gs4", 0.65] } },
    { bass: ["C2", "C3"], arp: ["Gs3", "Ds4", "Fs4", "Gs3", "Ds4", "Fs4", "Gs3", "Ds4", "Fs4", "Gs3", "Ds4", "Fs4"], mel: { 0: ["Gs4", 2.6], 9: ["Gs4", 1.25], 11: ["Gs4", 0.65] } },
    { bass: ["Cs2", "Cs3"], bassMid: ["Fs1", "Fs2"], arp: ["Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "A3", "Cs4", "Fs4", "A3", "Cs4", "Fs4"], mel: { 0: ["A4", 2.4], 6: ["A4", 2.4] } },
    { bass: ["B1", "B2"], arp: ["Gs3", "B3", "E4", "Gs3", "B3", "E4", "Gs3", "B3", "Ds4", "Gs3", "B3", "Ds4"], mel: { 0: ["Gs4", 3.4], 9: ["Fs4", 1.5] } },
  ];

  // Gymnopédie No. 1 (3/4, pasos de 680ms)
  const GYMNOPEDIE_BARS = [
    { bass: ["G2"], chord: ["B3", "D4", "Fs4"], mel: null },
    { bass: ["D2"], chord: ["A3", "Cs4", "Fs4"], mel: null },
    { bass: ["G2"], chord: ["B3", "D4", "Fs4"], mel: null },
    { bass: ["D2"], chord: ["A3", "Cs4", "Fs4"], mel: null },
    { bass: ["G2"], chord: ["B3", "D4", "Fs4"], mel: { 1: ["Fs4", 1.8], 2: ["A4", 1.8] } },
    { bass: ["D2"], chord: ["A3", "Cs4", "Fs4"], mel: { 0: ["G4", 1.8], 1: ["Fs4", 1.8], 2: ["Cs4", 1.8] } },
    { bass: ["G2"], chord: ["B3", "D4", "Fs4"], mel: { 0: ["B3", 1.8], 1: ["Cs4", 1.8], 2: ["D4", 2.2] } },
    { bass: ["D2"], chord: ["A3", "Cs4", "Fs4"], mel: { 0: ["A3", 3.4] } },
  ];

  // Nocturne Op. 9 No. 2 (12/8 suave, pasos de 430ms)
  const NOCTURNE_BARS = [
    { bass: ["Eb2"], arp: ["G3", "Bb3", "Eb4", "G3", "Bb3", "Eb4", "Bb2", "G3", "Bb3", "Eb4", "G3", "Bb3"], mel: { 0: ["Bb3", 1.4], 2: ["G4", 3.2], 11: ["F4", 0.9] } },
    { bass: ["Bb2"], arp: ["G3", "Bb3", "Eb4", "G3", "Bb3", "Eb4", "F3", "Bb3", "D4", "F3", "Bb3", "D4"], mel: { 0: ["G4", 1.8], 3: ["F4", 1.5], 6: ["Eb4", 2.8] } },
    { bass: ["G2"], arp: ["Eb3", "Bb3", "Eb4", "Eb3", "Bb3", "Eb4", "C3", "G3", "C4", "Eb4", "G3", "C4"], mel: { 0: ["C4", 2.4], 6: ["G4", 2.4], 11: ["F4", 0.9] } },
    { bass: ["F2"], arp: ["C3", "A3", "Eb4", "Bb2", "F3", "D4", "Eb3", "G3", "Bb3", "Eb4", "G3", "Bb3"], mel: { 0: ["Eb4", 2.2], 3: ["D4", 2.2], 6: ["Eb4", 3.2] } },
  ];

  const SYNTH_TRACKS = {
    moonlight: { type: "arp12", bars: MOONLIGHT_BARS, stepMs: 395 },
    gymnopedie: { type: "waltz3", bars: GYMNOPEDIE_BARS, stepMs: 680 },
    nocturne: { type: "arp12", bars: NOCTURNE_BARS, stepMs: 430 },
  };

  // Impulso de sala de madera cálida (reverb estéreo real sin ecos metálicos)
  function createPianoImpulse(ctx, seconds) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buffer = ctx.createBuffer(2, len, rate);

    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i += 1) {
        const t = i / len;
        const env = Math.pow(1 - t, 2.9);
        const white = Math.random() * 2 - 1;
        // Filtro pasa-bajos progresivo para simular absorción natural de sala
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env;
      }
    }
    return buffer;
  }

  function createNoiseBuffer(ctx) {
    const len = Math.floor(ctx.sampleRate * 0.03);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    }
    return buf;
  }

  function playPianoNote(freq, durationSec, peakGain, isAccent) {
    if (!audioCtx || !ambientGain || !freq) return;
    const now = audioCtx.currentTime;
    const velocity = peakGain * (0.95 + Math.random() * 0.1);

    const noteBus = audioCtx.createGain();

    // Filtro dinámico tipo macillo de fieltro: abre brevemente al golpear y se vuelve cálido enseguida
    const feltFilter = audioCtx.createBiquadFilter();
    feltFilter.type = "lowpass";
    const openCutoff = isAccent
      ? Math.min(3200, freq * 5.2)
      : Math.min(1850, freq * 3.1);
    const warmCutoff = isAccent
      ? Math.min(1550, Math.max(420, freq * 2.4))
      : Math.min(980, Math.max(320, freq * 1.7));

    feltFilter.frequency.setValueAtTime(openCutoff, now);
    feltFilter.frequency.exponentialRampToValueAtTime(warmCutoff, now + Math.min(0.45, durationSec * 0.35));
    feltFilter.Q.value = 0.55;

    noteBus.connect(feltFilter);
    feltFilter.connect(ambientGain);

    // Envolvente de cuerda real: ataque suave en notas flojas, caída natural en dos tiempos
    const attack = isAccent ? 0.008 : 0.014;
    const inharmonicity = freq < 140 ? 0.00022 : 0.00009;
    const partials = isAccent
      ? [
          { mult: 1, gain: 1.0, decayRatio: 1.0 },
          { mult: 2, gain: 0.36, decayRatio: 0.52 },
          { mult: 3, gain: 0.14, decayRatio: 0.3 },
          { mult: 4, gain: 0.055, decayRatio: 0.18 },
        ]
      : [
          { mult: 1, gain: 1.0, decayRatio: 1.0 },
          { mult: 2, gain: 0.28, decayRatio: 0.46 },
          { mult: 3, gain: 0.08, decayRatio: 0.24 },
        ];

    partials.forEach(({ mult, gain: pGain, decayRatio }) => {
      const pFreq = freq * mult * Math.sqrt(1 + inharmonicity * mult * mult);
      if (pFreq > 4500) return;

      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      const pDecay = Math.max(0.28, durationSec * decayRatio);
      const pPeak = Math.max(0.0002, velocity * pGain);

      osc.type = "sine";
      osc.frequency.setValueAtTime(pFreq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(pPeak, now + attack);
      env.gain.exponentialRampToValueAtTime(pPeak * 0.4, now + Math.min(0.28, pDecay * 0.28));
      env.gain.exponentialRampToValueAtTime(0.0001, now + pDecay);

      osc.connect(env);
      env.connect(noteBus);
      osc.start(now);
      osc.stop(now + pDecay + 0.05);

      // Cuerdas unísono en TODAS las notas (como un piano real de 2-3 cuerdas por tecla)
      if (mult <= 2) {
        const oscU = audioCtx.createOscillator();
        const envU = audioCtx.createGain();
        const detuneHz = isAccent ? (mult === 1 ? 0.5 : -0.6) : (mult === 1 ? 0.32 : -0.38);
        oscU.type = "sine";
        oscU.frequency.setValueAtTime(pFreq + detuneHz, now);
        envU.gain.setValueAtTime(0.0001, now);
        envU.gain.linearRampToValueAtTime(pPeak * 0.45, now + attack + 0.002);
        envU.gain.exponentialRampToValueAtTime(0.0001, now + pDecay);
        oscU.connect(envU);
        envU.connect(noteBus);
        oscU.start(now);
        oscU.stop(now + pDecay + 0.05);
      }
    });

    // Golpe de macillo solo muy sutil en notas acentuadas (evita ruido seco en arpegios suaves)
    if (noiseBuffer && isAccent) {
      const hammer = audioCtx.createBufferSource();
      const bp = audioCtx.createBiquadFilter();
      const hGain = audioCtx.createGain();
      hammer.buffer = noiseBuffer;
      bp.type = "bandpass";
      bp.frequency.value = Math.min(950, Math.max(180, freq * 1.9));
      bp.Q.value = 1.6;
      hGain.gain.setValueAtTime(velocity * 0.08, now);
      hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
      hammer.connect(bp);
      bp.connect(hGain);
      hGain.connect(noteBus);
      hammer.start(now);
    }
  }

  function startAmbientSynth() {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    stopAmbientSynth();

    if (!noiseBuffer) {
      noiseBuffer = createNoiseBuffer(audioCtx);
    }
    if (!convolverNode) {
      convolverNode = audioCtx.createConvolver();
      convolverNode.buffer = createPianoImpulse(audioCtx, 1.15);
    }

    ambientGain = audioCtx.createGain();
    ambientGain.gain.setValueAtTime(
      isMuted || volume === 0 ? 0.0001 : Math.max(0.0001, volume * 0.85),
      audioCtx.currentTime
    );

    const warmth = audioCtx.createBiquadFilter();
    warmth.type = "lowshelf";
    warmth.frequency.value = 260;
    warmth.gain.value = 3.8;

    const airCut = audioCtx.createBiquadFilter();
    airCut.type = "lowpass";
    airCut.frequency.value = 3000;
    airCut.Q.value = 0.45;

    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 12;
    comp.ratio.value = 3.0;
    comp.attack.value = 0.015;
    comp.release.value = 0.3;

    const dryGain = audioCtx.createGain();
    dryGain.gain.value = 0.78;

    const wetGain = audioCtx.createGain();
    wetGain.gain.value = 0.38;

    ambientGain.connect(warmth);
    warmth.connect(airCut);
    airCut.connect(dryGain);
    dryGain.connect(comp);
    airCut.connect(convolverNode);
    convolverNode.connect(wetGain);
    wetGain.connect(comp);
    comp.connect(audioCtx.destination);

    const track = playlist[currentTrackIndex] || {};
    const trackDef = SYNTH_TRACKS[track.synthId] || SYNTH_TRACKS.moonlight;

    stepIndex = 0;
    const triggerStep = () => {
      if (trackDef.type === "waltz3") {
        const bar = trackDef.bars[Math.floor(stepIndex / 3) % trackDef.bars.length];
        const beat = stepIndex % 3;
        if (beat === 0 && bar.bass) {
          bar.bass.forEach((n) => playPianoNote(NOTE_HZ[n], 3.4, 0.145, true));
        }
        if (beat === 1 && bar.chord) {
          bar.chord.forEach((n) => playPianoNote(NOTE_HZ[n], 2.2, 0.068, false));
        }
        if (bar.mel && bar.mel[beat]) {
          const m = bar.mel[beat];
          playPianoNote(NOTE_HZ[m[0]], m[1], 0.15, true);
        }
        stepIndex += 1;
        return;
      }

      const bar = trackDef.bars[Math.floor(stepIndex / 12) % trackDef.bars.length];
      const beatStep = stepIndex % 12;

      if (beatStep === 0 && bar.bass) {
        bar.bass.forEach((n, idx) => playPianoNote(NOTE_HZ[n], 4.8, idx === 0 ? 0.155 : 0.11, true));
      }
      if (beatStep === 6 && bar.bassMid) {
        bar.bassMid.forEach((n, idx) => playPianoNote(NOTE_HZ[n], 3.1, idx === 0 ? 0.135 : 0.095, true));
      }

      const arpNote = bar.arp[beatStep];
      const arpAmp = beatStep % 3 === 0 ? 0.092 : 0.076;
      playPianoNote(NOTE_HZ[arpNote], 2.35, arpAmp, false);

      const melHit = bar.mel[beatStep];
      if (melHit) {
        playPianoNote(NOTE_HZ[melHit[0]], melHit[1] * 1.45, 0.16, true);
      }
      stepIndex += 1;
    };

    triggerStep();
    noteTimer = setInterval(triggerStep, trackDef.stepMs);
  }

  function stopAmbientSynth() {
    clearInterval(noteTimer);
    noteTimer = null;
    if (ambientGain && audioCtx) {
      try {
        ambientGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.12);
      } catch {
        // Ignorar si ya fue cerrado
      }
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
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
    if (hasRealAudio) updateSliderUI(0, audioEl.duration || fallbackDuration);
  });
  audioEl.addEventListener("timeupdate", () => {
    if (hasRealAudio) updateSliderUI(audioEl.currentTime, audioEl.duration || fallbackDuration);
  });
  audioEl.addEventListener("ended", () => {
    if (playlist.length > 1) {
      loadTrack(currentTrackIndex + 1, true);
    }
  });

  function loadTrack(index, autoplay) {
    currentTrackIndex = ((index % playlist.length) + playlist.length) % playlist.length;
    const track = playlist[currentTrackIndex] || {};

    hasRealAudio = Boolean(track.audioSrc);
    fallbackDuration = Number(track.fallbackDurationSeconds) || 180;
    simTime = 0;

    if (track.title) {
      trackTitle.textContent = track.title;
      trackTitle.title = track.title;
    }
    if (track.artist) {
      trackArtist.textContent = track.artist;
      trackArtist.title = track.artist;
    }
    if (track.cover) trackCover.src = track.cover;

    clearInterval(simTimer);
    stopAmbientSynth();
    audioEl.pause();

    if (hasRealAudio) {
      audioEl.src = track.audioSrc;
      audioEl.loop = playlist.length === 1;
      audioEl.muted = isMuted || volume === 0;
      audioEl.volume = volume;
    } else {
      audioEl.removeAttribute("src");
    }

    updateSliderUI(0, fallbackDuration);
    setPlayingState(false);

    if (autoplay) {
      startMusic();
    }
  }

  async function startMusic() {
    if (hasRealAudio) {
      if (audioEl.paused) {
        try {
          await audioEl.play();
          setPlayingState(true);
        } catch {
          showToast("No se pudo reproducir el audio");
        }
      }
      return;
    }

    if (!isPlaying) {
      setPlayingState(true);
      startAmbientSynth();
      clearInterval(simTimer);
      simTimer = setInterval(() => {
        simTime = (simTime + 1) % fallbackDuration;
        updateSliderUI(simTime, fallbackDuration);
      }, 1000);
    }
  }

  function pauseMusic() {
    if (hasRealAudio) {
      audioEl.pause();
      setPlayingState(false);
      return;
    }
    setPlayingState(false);
    clearInterval(simTimer);
    stopAmbientSynth();
  }

  playBtn.addEventListener("click", async () => {
    if (hasRealAudio) {
      if (audioEl.paused) {
        await startMusic();
      } else {
        pauseMusic();
      }
      return;
    }

    if (!isPlaying) {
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

    if (hasRealAudio) {
      audioEl.muted = isMuted || volume === 0;
      audioEl.volume = volume;
    } else if (ambientGain && audioCtx) {
      const targetGain = isMuted || volume === 0 ? 0.0001 : Math.max(0.0001, volume * 0.85);
      ambientGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.05);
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
    if (hasRealAudio && audioEl.duration) {
      audioEl.currentTime = pct * audioEl.duration;
      updateSliderUI(audioEl.currentTime, audioEl.duration);
    } else {
      simTime = Math.round(pct * fallbackDuration);
      updateSliderUI(simTime, fallbackDuration);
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
          const rGlow = Math.round(238 - posFactor * 50);
          const gGlow = Math.round(145 + posFactor * 45);

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
          ctx.strokeStyle = `rgba(${rGlow}, ${gGlow}, 255, ${(alpha * 0.26).toFixed(3)})`;
          ctx.lineWidth = 1.6 + posFactor * 4.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
          ctx.strokeStyle = `rgba(248, 244, 255, ${(alpha * 0.88).toFixed(3)})`;
          ctx.lineWidth = 0.5 + posFactor * 2.1;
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
        ctx.fillStyle = `rgba(244, 215, 255, ${((1 - age) * 0.68).toFixed(3)})`;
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

  /* ==========================================================================
     Partículas / motas estelares flotantes en el fondo (30fps ligeros)
     ========================================================================== */
  function initParticles() {
    if (prefersReducedMotion || cfg.effects?.particles === false) return;
    const canvas = document.getElementById("particlesCanvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = 20;
    let lastDraw = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.14 - Math.random() * 0.36,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) {
      particles.push(createParticle());
    }
    window.addEventListener("resize", resize, { passive: true });

    function draw(now) {
      requestAnimationFrame(draw);
      if (document.hidden || now - lastDraw < 32) return;
      lastDraw = now;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.032;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 240, 255, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }
    }

    requestAnimationFrame(draw);
  }

  applyConfig();
  updateSpainClock();
  setInterval(updateSpainClock, 15000);
  refreshLanyardStatus();
  setInterval(refreshLanyardStatus, 45000);
  initParticles();
  initStarCursor();
})();
