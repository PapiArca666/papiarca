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
  const backdropImage = document.getElementById("backdropImage");
  const backdropVideo = document.getElementById("backdropVideo");
  const profileCard = document.getElementById("profileCard");
  const mainView = document.getElementById("mainView");
  const aboutView = document.getElementById("aboutView");
  const avatarImg = document.getElementById("avatarImg");
  const statusDot = document.getElementById("statusDot");
  const profileHandle = document.getElementById("profileHandle");
  const verifiedBadge = document.getElementById("verifiedBadge");
  const decoBadge = document.getElementById("decoBadge");
  const profileQuote = document.getElementById("profileQuote");
  const linksList = document.getElementById("linksList");

  const aboutTitle = document.getElementById("aboutTitle");
  const aboutBio = document.getElementById("aboutBio");
  const aboutSections = document.getElementById("aboutSections");
  const aboutLocation = document.getElementById("aboutLocation");
  const aboutMiniHandle = document.getElementById("aboutMiniHandle");
  const closeAboutBtn = document.getElementById("closeAboutBtn");

  const toastEl = document.getElementById("toast");

  // Reproductor
  const playerCard = document.querySelector(".player-card");
  const trackCover = document.getElementById("trackCover");
  const trackTitle = document.getElementById("trackTitle");
  const trackArtist = document.getElementById("trackArtist");
  const playBtn = document.getElementById("playBtn");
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
      avatarImg.alt = `Avatar de ${p.handle}`;
    }
    if (p.quote) profileQuote.textContent = p.quote;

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

    // Enlaces
    renderLinks(cfg.links || []);

    // Música
    const m = cfg.music || {};
    if (m.title) {
      trackTitle.textContent = m.title;
      trackTitle.title = m.title;
    }
    if (m.artist) {
      trackArtist.textContent = m.artist;
      trackArtist.title = m.artist;
    }
    if (m.cover) trackCover.src = m.cover;
  }

  function renderLinks(links) {
    linksList.innerHTML = "";
    links.forEach((item) => {
      const iconHtml = ICONS[item.icon] || ICONS.link;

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
        linksList.appendChild(a);
        return;
      }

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
        btn.addEventListener("click", () => toggleAbout(true));
      }

      linksList.appendChild(btn);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toggleAbout(open) {
    profileCard.classList.toggle("is-about", open);
    mainView.setAttribute("aria-hidden", String(open));
    aboutView.setAttribute("aria-hidden", String(!open));
    if (open) {
      closeAboutBtn.focus();
    }
  }

  closeAboutBtn.addEventListener("click", () => toggleAbout(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && profileCard.classList.contains("is-about")) {
      toggleAbout(false);
    }
  });

  /* ==========================================================================
     Reproductor musical (MP3 real o sintetizador ambiental suave si no hay MP3)
     ========================================================================== */
  const musicCfg = cfg.music || {};
  const hasRealAudio = Boolean(musicCfg.audioSrc);
  const fallbackDuration = Number(musicCfg.fallbackDurationSeconds) || 158;

  let isPlaying = false;
  let isMuted = false;
  let volume = 0.65;
  let lastNonZeroVolume = 0.65;
  let simTime = Math.round(fallbackDuration * 0.28);
  let simTimer = null;

  // Sintetizador felt-piano de Moonlight Sonata (Op. 27 No. 2) si no hay MP3 cargado
  let audioCtx = null;
  let ambientGain = null;
  let noteTimer = null;
  let stepIndex = 0;

  const NOTE_HZ = {
    F1: 43.65, Fs1: 46.25, Gs1: 51.91, A1: 55.0, B1: 61.74,
    C2: 65.41, Cs2: 69.3, Fs2: 92.5, Gs2: 103.83, A2: 110.0, B2: 123.47,
    C3: 130.81, Cs3: 138.59, E3: 164.81, Fs3: 185.0, Gs3: 207.65, A3: 220.0, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, Ds4: 311.13, E4: 329.63, Fs4: 369.99, Gs4: 415.3, A4: 440.0,
  };

  // Compases 1-8 del primer movimiento (tresillos de corchea + bajo + melodía)
  const MOONLIGHT_BARS = [
    { bass: ["Cs2", "Cs3"], arp: ["Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4"], mel: {} },
    { bass: ["B1", "B2"], arp: ["Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4"], mel: {} },
    { bass: ["A1", "A2"], bassMid: ["Fs1", "Fs2"], arp: ["A3", "Cs4", "E4", "A3", "Cs4", "E4", "A3", "D4", "Fs4", "A3", "D4", "Fs4"], mel: {} },
    { bass: ["Gs1", "Gs2"], arp: ["Gs3", "C4", "Fs4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "Ds4", "Fs3", "C4", "Ds4"], mel: {} },
    { bass: ["Cs2", "Cs3"], arp: ["E3", "Gs3", "Cs4", "E3", "Gs3", "Cs4", "Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4"], mel: { 9: ["Gs4", 1.1], 11: ["Gs4", 0.5] } },
    { bass: ["C2", "C3"], arp: ["Gs3", "Ds4", "Fs4", "Gs3", "Ds4", "Fs4", "Gs3", "Ds4", "Fs4", "Gs3", "Ds4", "Fs4"], mel: { 0: ["Gs4", 2.4], 9: ["Gs4", 1.1], 11: ["Gs4", 0.5] } },
    { bass: ["Cs2", "Cs3"], bassMid: ["Fs1", "Fs2"], arp: ["Gs3", "Cs4", "E4", "Gs3", "Cs4", "E4", "A3", "Cs4", "Fs4", "A3", "Cs4", "Fs4"], mel: { 0: ["A4", 2.2], 6: ["A4", 2.2] } },
    { bass: ["B1", "B2"], arp: ["Gs3", "B3", "E4", "Gs3", "B3", "E4", "Gs3", "B3", "Ds4", "Gs3", "B3", "Ds4"], mel: { 0: ["Gs4", 3.2], 9: ["Fs4", 1.3] } },
  ];

  function playPianoNote(freq, durationSec, peakGain) {
    if (!audioCtx || !ambientGain || !freq) return;
    const now = audioCtx.currentTime;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const env = audioCtx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmGain = audioCtx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(env);
    osc2.connect(harmGain);
    harmGain.connect(env);
    env.connect(ambientGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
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

    ambientGain = audioCtx.createGain();
    ambientGain.gain.setValueAtTime(
      isMuted || volume === 0 ? 0.0001 : Math.max(0.0001, volume * 0.65),
      audioCtx.currentTime
    );

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;

    ambientGain.connect(filter);
    filter.connect(audioCtx.destination);

    stepIndex = 0;
    const triggerStep = () => {
      const bar = MOONLIGHT_BARS[Math.floor(stepIndex / 12) % MOONLIGHT_BARS.length];
      const beatStep = stepIndex % 12;

      if (beatStep === 0 && bar.bass) {
        bar.bass.forEach((n, idx) => playPianoNote(NOTE_HZ[n], 4.2, idx === 0 ? 0.14 : 0.1));
      }
      if (beatStep === 6 && bar.bassMid) {
        bar.bassMid.forEach((n, idx) => playPianoNote(NOTE_HZ[n], 2.5, idx === 0 ? 0.13 : 0.09));
      }

      const arpNote = bar.arp[beatStep];
      playPianoNote(NOTE_HZ[arpNote], 1.45, 0.085);

      const melHit = bar.mel[beatStep];
      if (melHit) {
        playPianoNote(NOTE_HZ[melHit[0]], melHit[1], 0.15);
      }
      stepIndex += 1;
    };

    triggerStep();
    noteTimer = setInterval(triggerStep, 390);
  }

  function stopAmbientSynth() {
    clearInterval(noteTimer);
    noteTimer = null;
    if (ambientGain && audioCtx) {
      try {
        ambientGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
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

  if (hasRealAudio) {
    audioEl.src = musicCfg.audioSrc;
    audioEl.loop = true;
    audioEl.addEventListener("loadedmetadata", () => {
      updateSliderUI(0, audioEl.duration || fallbackDuration);
    });
    audioEl.addEventListener("timeupdate", () => {
      updateSliderUI(audioEl.currentTime, audioEl.duration || fallbackDuration);
    });
  } else {
    updateSliderUI(simTime, fallbackDuration);
  }

  playBtn.addEventListener("click", async () => {
    if (hasRealAudio) {
      if (audioEl.paused) {
        try {
          await audioEl.play();
          setPlayingState(true);
        } catch {
          showToast("No se pudo reproducir el audio");
        }
      } else {
        audioEl.pause();
        setPlayingState(false);
      }
      return;
    }

    // Modo ambiente integrado
    if (!isPlaying) {
      setPlayingState(true);
      startAmbientSynth();
      clearInterval(simTimer);
      simTimer = setInterval(() => {
        simTime = (simTime + 1) % fallbackDuration;
        updateSliderUI(simTime, fallbackDuration);
      }, 1000);
    } else {
      setPlayingState(false);
      clearInterval(simTimer);
      stopAmbientSynth();
    }
  });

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
      const targetGain = isMuted || volume === 0 ? 0.0001 : Math.max(0.0001, volume * 0.65);
      ambientGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.05);
    }
  }

  applyVolumeUI();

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
     Brillo e inclinación 3D sutil de la tarjeta
     ========================================================================== */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && cfg.effects?.cardTilt !== false) {
    profileCard.addEventListener("mousemove", (e) => {
      const rect = profileCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      profileCard.style.setProperty("--mx", `${x}px`);
      profileCard.style.setProperty("--my", `${y}px`);

      const rotateY = ((x / rect.width) - 0.5) * 4.5;
      const rotateX = ((y / rect.height) - 0.5) * -4.5;
      profileCard.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    profileCard.addEventListener("mouseleave", () => {
      profileCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ==========================================================================
     Partículas / motas estelares flotantes en el fondo
     ========================================================================== */
  function initParticles() {
    if (prefersReducedMotion || cfg.effects?.particles === false) return;
    const canvas = document.getElementById("particlesCanvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = 44;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.22,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) {
      particles.push(createParticle());
    }
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.018;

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
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  applyConfig();
  initParticles();
})();
