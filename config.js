/**
 * ============================================================================
 * CONFIGURACIÓN PERSONAL DE TU PÁGINA
 * ============================================================================
 * Edita aquí tu nombre, frase, enlaces, descripción "About Me", setup y música.
 */
window.PAGE_CONFIG = {
  // Título de la pestaña del navegador
  pageTitle: "@papiarca — Personal Page",

  // Datos principales del perfil
  profile: {
    handle: "@papiarca",
    verified: true,
    badgeEmoji: "✦", // Puedes cambiarlo por "🪐", "🎧", "🫧" o dejarlo ""
    statusActive: true, // Punto de estado junto al nombre
    statusTooltip: "Online",
    discordUserId: "777245085803741274", // Estado en vivo con Lanyard (discord.gg/lanyard)
    timezone: "Europe/Madrid",
    locationLabel: "Spain",
    quote: "Como tu ninguna y como yo no hay otro...",
    avatar: "assets/avatar.jpg",
    background: "",
    backgroundVideo: "assets/videoplayback.mp4", // Deja "" si prefieres solo imagen de fondo
  },

  // Lista de enlaces principales
  // Tipos: "link" | "copy" | "about" | "setup"
  links: [
    {
      type: "link",
      label: "GitHub",
      url: "https://github.com/PapiArca666",
      icon: "github",
    },
    {
      type: "link",
      label: "Discord",
      url: "https://discord.com/users/777245085803741274",
      icon: "discord",
    },
    {
      type: "setup",
      label: "Setup & Projects",
      icon: "cpu",
    },
    {
      type: "about",
      label: "About Me",
      icon: "user",
    },
  ],

  // Contenido del panel "About Me"
  about: {
    title: "About Me",
    location: "Spain",
    bio: "Hi! I’m Papi Arca, a student of microcomputer systems and networks from Spain, and a big fan of programming and ethical hacking. ^_^",
    whoIAm: [
      { label: "Name", value: "Arca" },
      { label: "Pronouns", value: "he" },
    ],
    hobbies: ["coding", "hacking", "pc building"],
    likes: [
      "Fortnite",
      "cs2",
      "Minecraft",
      "Day Z",
      "Rust",
      "Gta 5",
    ],
    extraInfo: "dms are always open, feel free to dm anywhere!",
  },

  // Panel "Setup & Projects"
  setup: {
    title: "Setup & Projects",
    badge: "PC Build",
    githubUser: "PapiArca666",
    specs: [
      { label: "CPU", value: "Ryzen 7 5800X (8C)" },
      { label: "GPU", value: "Radeon RX 9060 XT 16GB" },
      { label: "RAM", value: "32 GB · 3200 MHz" },
      { label: "Board", value: "MSI MS-7C96" },
      { label: "Storage", value: "2 TB SSD" },
      { label: "OS", value: "Windows 11" },
    ],
    fallbackProjects: [
      {
        name: "papiarca",
        description: "Personal glassmorphism link-in-bio page with custom audio & canvas effects.",
        language: "HTML / JS",
        url: "https://github.com/PapiArca666/papiarca",
      },
    ],
  },

  // Mini playlist del reproductor inferior
  // Si añades un archivo MP3 real en audioSrc, sonará ese archivo en lugar del piano sintetizado.
  playlist: [
    {
      title: "LNMLDM",
      artist: "HADES66",
      cover: "assets/lmnld.jpg",
      audioSrc: "assets/hades1.mp3",
      synthId: "gymnopedie",
      fallbackDurationSeconds: 212,
    },
    {
      title: "Manhattan 2",
      artist: "HADES66",
      cover: "assets/manhattan.jpg",
      audioSrc: "assets/hades2.m4a",
      synthId: "nocturne",
      fallbackDurationSeconds: 272,
    },
  ],

  // Efectos visuales sutiles
  effects: {
    particles: true, // Pequeñas motas/estrellas flotando en el fondo
    cardTilt: true,  // Brillo e inclinación sutil con el ratón
  },
};
