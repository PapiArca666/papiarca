/**
 * ============================================================================
 * CONFIGURACIÓN PERSONAL DE TU PÁGINA
 * ============================================================================
 * Edita aquí tu nombre, frase, enlaces, descripción "About Me" y canción.
 * No necesitas modificar index.html ni styles.css para cambiar tus datos.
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
    quote: "I don't want to be the hero...",
    avatar: "assets/avatar.jpg",
    background: "",
    backgroundVideo: "assets/bg-video.mp4", // Deja "" si prefieres solo imagen de fondo
  },

  // Lista de enlaces principales
  // Tipos soportados: "link" (abre URL) | "copy" (copia texto) | "about" (abre panel About Me)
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

  // Reproductor de música inferior
  // Si añades un archivo MP3 real (ej. "assets/none.mp3") en audioSrc, se reproducirá ese audio.
  // Si lo dejas vacío (""), al pulsar Play sonará un sintetizador ambiental lo-fi muy suave.
  music: {
    title: 'Piano Sonata No. 14 in C Sharp Minor Op. 27 No 2. "Moonlight Sonata"',
    artist: "Ludwig van Beethoven, Jaromír Klepáč",
    cover: "assets/cover-moonlight.svg", // Puedes cambiarlo por otra portada, ej. "assets/cover.jpg"
    audioSrc: "assets/Beethoven - Moonlight Sonata (1st Movement).mp3",
    fallbackDurationSeconds: 336, // 5:36 si no hay archivo MP3 cargado
  },

  // Efectos visuales sutiles
  effects: {
    particles: true, // Pequeñas motas/estrellas flotando en el fondo
    cardTilt: true,  // Brillo e inclinación sutil con el ratón
  },
};
