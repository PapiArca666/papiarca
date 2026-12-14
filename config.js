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
    quote: "I don't want to be the hero...",
    avatar: "assets/avatar.jpg",
    background: "",
    backgroundVideo: "assets/bg-video.mp4", // Deja "" si prefieres solo imagen de fondo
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
      title: 'Piano Sonata No. 14 in C Sharp Minor Op. 27 No 2. "Moonlight Sonata"',
      artist: "Ludwig van Beethoven",
      cover: "assets/cover-moonlight.svg",
      audioSrc: "assets/beethoven.mp3",
      synthId: "moonlight",
      fallbackDurationSeconds: 336,
    },
    {
      title: "Unravel [Piano]",
      artist: "Tokyo Ghoul OP",
      cover: "assets/cover-moonlight.svg",
      audioSrc: "assets/Unravel.mp3",
      synthId: "gymnopedie",
      fallbackDurationSeconds: 212,
    },
    {
      title: "in the pool",
      artist: "The Dreamer Piano",
      cover: "assets/cover-moonlight.svg",
      audioSrc: "assets/inthepool.mp3",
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
