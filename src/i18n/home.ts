// Single source of truth for homepage copy across locales.
// Structure is defined once in src/components/home/HomePage.astro; only the
// strings below differ per language. Edit copy here to update all locales at once.

export type Lang = 'en' | 'es' | 'zh' | 'de' | 'pt';

export interface FaqItem {
  title: string;
  description: string;
}

export interface SubSection {
  heading: string;
  desc: string;
}

export interface FeatureStat {
  value: string;
  label: string;
}

export interface ShowcaseCard {
  route: string;
  title: string;
  desc: string;
}

export interface FeaturedBlock {
  heading: string;
  desc: string;
}

export interface SeoList {
  h3: string;
  p: string;
  list: string[];
}

export interface HomeCopy {
  metadata: { title: string; description: string };
  hero: { badge: string; titleLead: string; count: string; titleTrail: string; subtext: string };
  nav: { route: string; label: string }[];
  newBanner: { badge: string; title: string; text: string; cta: string };
  newGrid: { eyebrow: string; title: string; subtitle: string; viewAll: string };
  // 2.0 batch 4: Continue Playing 行 + Browse by Category 直达区
  continuePlaying: { eyebrow: string; title: string; subtitle: string; viewAll: string };
  browseCategories: { heading: string; subtitle: string };
  mini: { label: string; title: string; subtitle: string; viewAll: string; subs: SubSection[] };
  small: { label: string; title: string; subtitle: string; viewAll: string; subs: SubSection[] };
  relax: { label: string; title: string; subtitle: string; viewAll: string; subs: SubSection[] };
  bored: {
    label: string;
    title: string;
    subtitle: string;
    viewAll: string;
    cards: { title: string; note: string }[];
  };
  more: { heading: string; subtitle: string; cards: ShowcaseCard[]; featured: FeaturedBlock[] };
  features: FeatureStat[];
  seo: {
    hero: { h2: string; p: string };
    why: SeoList;
    football: SeoList;
  };
  faq: { title: string; subtitle: string; tagline: string; items: FaqItem[] };
}

export const home: Record<Lang, HomeCopy> = {
  en: {
    metadata: {
      title: 'Play 7,300+ Free Games',
      description:
        'Play 7,300+ free online games instantly in your browser — arcade, puzzle, racing, sports and more. No downloads, no sign-ups.',
    },
    hero: {
      badge: '🆕 New Games',
      titleLead: 'Play ',
      count: '7,300+',
      titleTrail: ' Free Games Instantly',
      subtext:
        'Arcade classics, brain-teasing puzzles, relaxing escapes — all playable in your browser. <span class="font-semibold text-gray-800 dark:text-gray-200">No downloads, no sign-ups, just fun.</span>',
    },
    nav: [
      { route: 'mini-games', label: 'Mini Games' },
      { route: 'category/casual', label: 'Small Games' },
      { route: 'relax-games', label: 'Relax Games' },
      { route: 'bored-games', label: 'Bored Games' },
      { route: 'category/arcade', label: 'Arcade' },
      { route: 'browser-games', label: 'Browser' },
      { route: 'html5-games', label: 'HTML5' },
      { route: 'new-games', label: '🆕 New Games' },
    ],
    newBanner: {
      badge: 'Freshly Added',
      title: '🆕 New Games',
      text: 'Our collection now has <strong>7,300+ free games</strong> — with the newest titles at the top. Dive into the latest drops, all free and playable instantly in your browser.',
      cta: 'Browse New Games',
    },
    newGrid: {
      eyebrow: 'Newly Added',
      title: 'Latest Game Drops',
      subtitle: 'The newest games in our collection — free and ready to play.',
      viewAll: 'View All New',
    },
    continuePlaying: {
      eyebrow: 'Pick Up Where You Left Off',
      title: 'Continue Playing',
      subtitle: 'Jump back into the games you started — right where you left off.',
      viewAll: 'View all in My Games',
    },
    browseCategories: {
      heading: 'Browse by Category',
      subtitle: 'Jump straight into your favourite kind of game.',
    },
    mini: {
      label: 'Mini Games',
      title: 'Quick Fun, Anytime',
      subtitle: 'Short, addictive games perfect for coffee breaks and quick sessions.',
      viewAll: 'View All',
      subs: [
        { heading: 'Arcade', desc: 'Classic arcade fun in mini format.' },
        { heading: 'Puzzle', desc: 'Brain-teasing challenges to keep your mind sharp.' },
        { heading: 'Action', desc: 'Fast-paced excitement for adrenaline seekers.' },
      ],
    },
    small: {
      label: 'Small Games',
      title: 'Big Fun in Small Packages',
      subtitle: 'Lightweight HTML5 games that run smoothly on any device.',
      viewAll: 'View All',
      subs: [
        { heading: 'Casual', desc: 'Relaxing small games for unwinding.' },
        { heading: 'Quick', desc: 'Games under 5 minutes for busy schedules.' },
        { heading: 'Short', desc: 'Instant gratification in every session.' },
      ],
    },
    relax: {
      label: 'Relax Games',
      title: 'Unwind and De-stress',
      subtitle: 'Calm, therapeutic games to melt your stress away.',
      viewAll: 'View All',
      subs: [
        { heading: 'Calming', desc: 'Soothing games to reduce anxiety.' },
        { heading: 'Stress Relief', desc: 'Games designed to melt away worries.' },
        { heading: 'Casual', desc: 'Low-pressure games for peaceful sessions.' },
      ],
    },
    bored: {
      label: 'Bored Games',
      title: 'Beat Boredom, Anytime',
      subtitle: 'Curated collections for every situation — work, school, or home.',
      viewAll: 'View All',
      cards: [
        { title: 'Bored at Work', note: 'Boss key included' },
        { title: 'Bored at School', note: 'Unblocked & Chromebook-ready' },
        { title: 'Waiting in Line', note: 'Quick, mobile-friendly fun' },
      ],
    },
    more: {
      heading: 'Explore More Categories',
      subtitle: 'Thousands of games organized just for you.',
      cards: [
        { route: 'category/arcade', title: 'Arcade Games', desc: 'Classic & modern arcade action' },
        { route: 'browser-games', title: 'Browser Games', desc: 'Play in Chrome, Firefox, Safari' },
        { route: 'astra-games', title: 'Astra Games', desc: '24 games made with GPT-6.3 Astra' },
        { route: 'html5-games', title: 'HTML5 Games', desc: 'Modern tech, smooth gameplay' },
      ],
      featured: [
        { heading: 'HTML5 Browser Games', desc: 'Modern games for any device.' },
        { heading: 'Mobile Friendly', desc: 'Optimized for touch screens.' },
      ],
    },
    features: [
      { value: '7,300+', label: 'Free Games' },
      { value: '100+', label: 'Categories' },
      { value: 'No Download', label: 'Instant Play' },
      { value: 'All Devices', label: 'Desktop & Mobile' },
    ],
    seo: {
      hero: {
        h2: 'Discover the Best Free Mini Games Online',
        p: 'Welcome to <strong>MiniGamesHub</strong>, your premier destination for <strong>free online mini games</strong> and small games that deliver big fun in small packages. With over 7,300 <strong>HTML5 games</strong> in our collection, you’ll never run out of exciting games to play directly in your browser — no downloads, no installations, and no sign-ups required!',
      },
      why: {
        h3: 'Why Choose Mini Games?',
        p: '<strong>Mini games</strong> and <strong>small games</strong> are designed for short bursts of 5–15 minutes, making them ideal for:',
        list: [
          'Quick work breaks to recharge your brain',
          'Free time at school between classes',
          'Waiting in lines or during commutes',
          'Unwinding after a long, stressful day',
        ],
      },
      football: {
        h3: '🎮 Football & Soccer Games Collection',
        p: 'Looking for the perfect <strong>football game online</strong>? Our sports category features:',
        list: [
          'International tournament soccer games',
          'Penalty shootout challenges',
          'Football manager simulations',
          'Arcade-style soccer matches',
        ],
      },
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'About mini games, browser games, and how the platform works',
      tagline: 'FAQs',
      items: [
        {
          title: 'What are mini games?',
          description:
            'Mini games are short, casual games designed for quick play sessions, typically 5-10 minutes. They are perfect for busy people who want quick entertainment without commitment.',
        },
        {
          title: 'What is the difference between mini games and small games?',
          description:
            'Mini games emphasize short play time, while small games refer to lightweight games with small file sizes. At MiniGamesHub, we offer both — quick to play and light on storage!',
        },
        {
          title: 'What are HTML5 games?',
          description:
            'HTML5 games are browser-based games built with modern web technology. They run on any device with a browser — no apps, no downloads, instant play!',
        },
        {
          title: 'Can I play arcade games for free?',
          description:
            'Yes! All arcade games on MiniGamesHub are 100% free. Play classic and modern arcade games instantly in your browser.',
        },
        {
          title: 'What are relax games?',
          description:
            'Relax games are designed to reduce stress and provide a calming experience. They are peaceful, pressure-free games perfect for unwinding after a long day.',
        },
        {
          title: 'What are the best games to play when bored?',
          description:
            'The best games to play when bored depend on your situation! For work: quick mini games with boss key. For home: immersive arcade games. For stress: calming relax games. Browse our categories to find your perfect match!',
        },
        {
          title: 'Can I play soccer games for free?',
          description:
            'Absolutely! All soccer and football games on MiniGamesHub are 100% free. No downloads, no sign-ups, just instant football fun right in your browser!',
        },
      ],
    },
  },

  es: {
    metadata: {
      title: 'Juega +7.300 Juegos Gratis en Línea',
      description:
        'Juega +7.300 juegos gratis en línea, al instante en tu navegador: arcade, puzles, carreras, deportes y más. Sin descargas, sin registros.',
    },
    hero: {
      badge: '🆕 Juegos Nuevos',
      titleLead: 'Juega ',
      count: '+7.300',
      titleTrail: ' Juegos Gratis al Instante',
      subtext:
        'Clásicos arcade, puzzles para el cerebro, escapes relajantes: todo jugable en tu navegador. <strong>Sin descargas, sin registros, solo diversión.</strong>',
    },
    nav: [
      { route: 'mini-games', label: 'Minijuegos' },
      { route: 'category/casual', label: 'Juegos Pequeños' },
      { route: 'relax-games', label: 'Juegos de Relax' },
      { route: 'bored-games', label: 'Juegos para Aburridos' },
      { route: 'category/arcade', label: 'Arcade' },
      { route: 'browser-games', label: 'Navegador' },
      { route: 'html5-games', label: 'HTML5' },
      { route: 'new-games', label: '🆕 Juegos Nuevos' },
    ],
    newBanner: {
      badge: 'Recién Añadido',
      title: '🆕 Juegos Nuevos',
      text: '¡Nuestra colección ya cuenta con <strong>+7.300 juegos gratis</strong>, con los títulos más nuevos arriba! Sumérgete en los últimos lanzamientos, todos gratis y jugables al instante en tu navegador.',
      cta: 'Ver Juegos Nuevos',
    },
    newGrid: {
      eyebrow: 'Recién Añadido',
      title: 'Últimos Lanzamientos',
      subtitle: 'Los juegos más nuevos de nuestra colección, gratis y listos para jugar.',
      viewAll: 'Ver Todos los Nuevos',
    },
    continuePlaying: {
      eyebrow: 'Continúa donde lo dejaste',
      title: 'Seguir jugando',
      subtitle: 'Vuelve a los juegos que empezaste, justo donde los dejaste.',
      viewAll: 'Ver todos en Mis Juegos',
    },
    browseCategories: {
      heading: 'Explorar por categoría',
      subtitle: 'Salta directamente a tu tipo de juego favorito.',
    },
    mini: {
      label: 'Minijuegos',
      title: 'Diversión Rápida en Cualquier Momento',
      subtitle: 'Juegos cortos y adictivos, perfectos para descansos y sesiones rápidas.',
      viewAll: 'Ver Todos',
      subs: [
        { heading: 'Arcade', desc: 'Diversión arcade clásica en formato mini.' },
        { heading: 'Puzzle', desc: 'Desafíos mentales para mantener tu mente aguda.' },
        { heading: 'Acción', desc: 'Emoción de ritmo rápido para buscadores de adrenalina.' },
      ],
    },
    small: {
      label: 'Juegos Pequeños',
      title: 'Diversión Grande en Paquetes Pequeños',
      subtitle: 'Juegos HTML5 ligeros que funcionan sin problemas en cualquier dispositivo.',
      viewAll: 'Ver Todos',
      subs: [
        { heading: 'Casual', desc: 'Juegos pequeños relajantes para desconectar.' },
        { heading: 'Rápido', desc: 'Juegos de menos de 5 minutos para agendas ocupadas.' },
        { heading: 'Corto', desc: 'Gratificación instantánea en cada sesión.' },
      ],
    },
    relax: {
      label: 'Juegos de Relax',
      title: 'Relájate y Desestrésate',
      subtitle: 'Juegos calmados y terapéuticos para derretir tu estrés.',
      viewAll: 'Ver Todos',
      subs: [
        { heading: 'Calmantes', desc: 'Juegos relajantes para reducir la ansiedad.' },
        { heading: 'Alivio del Estrés', desc: 'Juegos diseñados para derretir las preocupaciones.' },
        { heading: 'Casual', desc: 'Juegos de baja presión para sesiones pacíficas.' },
      ],
    },
    bored: {
      label: 'Juegos para Aburridos',
      title: 'Vence el Aburrimiento en Cualquier Momento',
      subtitle: 'Colecciones curadas para cada situación: trabajo, escuela o casa.',
      viewAll: 'Ver Todos',
      cards: [
        { title: 'Aburrido en el Trabajo', note: 'Tecla de jefe incluida' },
        { title: 'Aburrido en la Escuela', note: 'Desbloqueado y listo para Chromebook' },
        { title: 'Esperando en Fila', note: 'Diversión rápida y para móviles' },
      ],
    },
    more: {
      heading: 'Explora Más Categorías',
      subtitle: 'Miles de juegos organizados solo para ti.',
      cards: [
        { route: 'category/arcade', title: 'Juegos Arcade', desc: 'Acción arcade clásica y moderna' },
        { route: 'browser-games', title: 'Juegos de Navegador', desc: 'Juega en Chrome, Firefox, Safari' },
        { route: 'astra-games', title: 'Astra Games', desc: '24 juegos creados con GPT-6.3 Astra' },
        { route: 'html5-games', title: 'Juegos HTML5', desc: 'Tecnología moderna, jugabilidad fluida' },
      ],
      featured: [
        { heading: 'Juegos HTML5 de Navegador', desc: 'Juegos modernos para cualquier dispositivo.' },
        { heading: 'Amigable con Móviles', desc: 'Optimizado para pantallas táctiles.' },
      ],
    },
    features: [
      { value: '+7.300', label: 'Juegos Gratis' },
      { value: '+140', label: 'Categorías' },
      { value: 'Sin Descarga', label: 'Juego Instantáneo' },
      { value: 'Todos los Dispositivos', label: 'Escritorio y Móvil' },
    ],
    seo: {
      hero: {
        h2: 'Descubre los Mejores Minijuegos Gratis en Línea',
        p: 'Bienvenido a <strong>MiniGamesHub</strong>, tu destino principal para <strong>minijuegos gratis en línea</strong> y juegos pequeños que ofrecen gran diversión en paquetes pequeños. Con más de +7.300 <strong>juegos HTML5</strong> en nuestra colección, nunca te faltarán juegos emocionantes para jugar directamente en tu navegador: ¡sin descargas, sin instalaciones y sin registros!',
      },
      why: {
        h3: '¿Por qué Elegir Minijuegos?',
        p: 'Los <strong>minijuegos</strong> y <strong>juegos pequeños</strong> están diseñados para rachas cortas de 5 a 15 minutos, lo que los hace ideales para:',
        list: [
          'Descansos rápidos en el trabajo para recargar tu mente',
          'Tiempo libre en la escuela entre clases',
          'Esperando en filas o durante el trayecto',
          'Desconectar después de un largo y estresante día',
        ],
      },
      football: {
        h3: '🎮 Colección de Juegos de Fútbol y Soccer',
        p: '¿Buscas el <strong>juego de fútbol en línea</strong> perfecto? Nuestra categoría de deportes incluye:',
        list: [
          'Juegos de soccer de torneos internacionales',
          'Desafíos de penales',
          'Simulaciones de manager de fútbol',
          'Partidos de fútbol estilo arcade',
        ],
      },
    },
    faq: {
      title: 'Preguntas Frecuentes',
      subtitle: 'Sobre minijuegos, juegos de navegador y cómo funciona la plataforma',
      tagline: 'FAQs',
      items: [
        {
          title: '¿Qué son los minijuegos?',
          description:
            'Los minijuegos son juegos cortos y casuales diseñados para sesiones rápidas, típicamente 5-10 minutos. Son perfectos para personas ocupadas que quieren entretenimiento rápido sin compromiso.',
        },
        {
          title: '¿Cuál es la diferencia entre minijuegos y juegos pequeños?',
          description:
            'Los minijuegos enfatizan el tiempo de juego corto, mientras que los juegos pequeños se refieren a juegos ligeros con archivos pequeños. ¡En MiniGamesHub ofrecemos ambos: rápidos de jugar y ligeros en almacenamiento!',
        },
        {
          title: '¿Qué son los juegos HTML5?',
          description:
            'Los juegos HTML5 son juegos basados en navegador construidos con tecnología web moderna. Funcionan en cualquier dispositivo con navegador: ¡sin apps, sin descargas, juego instantáneo!',
        },
        {
          title: '¿Puedo jugar juegos arcade gratis?',
          description:
            '¡Sí! Todos los juegos arcade en MiniGamesHub son 100% gratis. Juega juegos arcade clásicos y modernos al instante en tu navegador.',
        },
        {
          title: '¿Qué son los juegos de relax?',
          description:
            'Los juegos de relax están diseñados para reducir el estrés y ofrecer una experiencia calmante. Son juegos pacíficos y sin presión, perfectos para desconectar después de un largo día.',
        },
        {
          title: '¿Cuáles son los mejores juegos para jugar cuando estás aburrido?',
          description:
            '¡Los mejores juegos para cuando estás aburrido dependen de tu situación! Para el trabajo: minijuegos rápidos con tecla de jefe. Para casa: juegos arcade inmersivos. Para el estrés: juegos de relax calmantes. ¡Explora nuestras categorías para encontrar tu juego perfecto!',
        },
        {
          title: '¿Puedo jugar juegos de soccer gratis?',
          description:
            '¡Absolutamente! Todos los juegos de soccer y fútbol en MiniGamesHub son 100% gratis. Sin descargas, sin registros, ¡solo diversión de fútbol instantánea en tu navegador!',
        },
      ],
    },
  },

  de: {
    metadata: {
      title: 'Spiele +7.300 Gratis-Spiele online',
      description:
        'Spiele +7.300 Gratis-Spiele online sofort in deinem Browser – Arcade, Puzzle, Rennspiele, Sport und mehr. Keine Downloads, keine Registrierungen.',
    },
    hero: {
      badge: '🆕 Neue Spiele',
      titleLead: 'Spiele ',
      count: '+7.300',
      titleTrail: ' Gratis-Spiele sofort',
      subtext:
        'Arcade-Klassiker, Gehirn-Puzzles, entspannende Auszeiten: alles spielbar in deinem Browser. <strong>Keine Downloads, keine Registrierungen, nur Spaß.</strong>',
    },
    nav: [
      { route: 'mini-games', label: 'Minispiele' },
      { route: 'category/casual', label: 'Kleine Spiele' },
      { route: 'relax-games', label: 'Entspannungsspiele' },
      { route: 'bored-games', label: 'Spiele gegen Langeweile' },
      { route: 'category/arcade', label: 'Arcade' },
      { route: 'browser-games', label: 'Browser' },
      { route: 'html5-games', label: 'HTML5' },
      { route: 'new-games', label: '🆕 Neue Spiele' },
    ],
    newBanner: {
      badge: 'Frisch hinzugefügt',
      title: '🆕 Neue Spiele',
      text: 'Unsere Sammlung umfasst jetzt <strong>+7.300 Gratis-Spiele</strong> – die neuesten Titel ganz oben! Tauch ein in die frischesten Releases, alle gratis und sofort in deinem Browser spielbar.',
      cta: 'Neue Spiele ansehen',
    },
    newGrid: {
      eyebrow: 'Frisch hinzugefügt',
      title: 'Neueste Releases',
      subtitle: 'Die neuesten Spiele unserer Sammlung – gratis und sofort spielbar.',
      viewAll: 'Alle Neuen ansehen',
    },
    continuePlaying: {
      eyebrow: 'Weiter da, wo du aufgehört hast',
      title: 'Weiterspielen',
      subtitle: 'Springe zurück in die Spiele, die du begonnen hast.',
      viewAll: 'Alle in Meine Spiele ansehen',
    },
    browseCategories: {
      heading: 'Nach Kategorie stöbern',
      subtitle: 'Spring direkt zu deiner Lieblingskategorie.',
    },
    mini: {
      label: 'Minispiele',
      title: 'Schneller Spaß jederzeit',
      subtitle: 'Kurze, süchtig machende Spiele – perfekt für Pausen und schnelle Sessions.',
      viewAll: 'Alle ansehen',
      subs: [
        { heading: 'Arcade', desc: 'Arcade-Spaß im Mini-Format.' },
        { heading: 'Puzzle', desc: 'Mentale Herausforderungen, die deinen Kopf fit halten.' },
        { heading: 'Action', desc: 'Rasante Action für Adrenalin-Junkies.' },
      ],
    },
    small: {
      label: 'Kleine Spiele',
      title: 'Großer Spaß in kleinen Paketen',
      subtitle: 'Leichte HTML5-Spiele, die auf jedem Gerät problemlos laufen.',
      viewAll: 'Alle ansehen',
      subs: [
        { heading: 'Casual', desc: 'Entspannende kleine Spiele zum Abschalten.' },
        { heading: 'Schnell', desc: 'Spiele unter 5 Minuten für volle Terminkalender.' },
        { heading: 'Kurz', desc: 'Sofortige Befriedigung in jeder Session.' },
      ],
    },
    relax: {
      label: 'Entspannungsspiele',
      title: 'Entspann dich und bau Stress ab',
      subtitle: 'Ruhige, therapeutische Spiele, die deinen Stress schmelzen lassen.',
      viewAll: 'Alle ansehen',
      subs: [
        { heading: 'Beruhigend', desc: 'Entspannende Spiele gegen Ängste.' },
        { heading: 'Stressabbau', desc: 'Spiele, gemacht um Sorgen schmelzen zu lassen.' },
        { heading: 'Casual', desc: 'Druckfreie Spiele für friedliche Sessions.' },
      ],
    },
    bored: {
      label: 'Spiele gegen Langeweile',
      title: 'Besiege Langeweile jederzeit',
      subtitle: 'Kuratierte Sammlungen für jede Lage: Arbeit, Schule oder Zuhause.',
      viewAll: 'Alle ansehen',
      cards: [
        { title: 'Langeweile bei der Arbeit', note: 'Chef-Taste inklusive' },
        { title: 'Langeweile in der Schule', note: 'Entsperrt und Chromebook-ready' },
        { title: 'Warten in der Schlange', note: 'Schneller Handyspaß' },
      ],
    },
    more: {
      heading: 'Entdecke mehr Kategorien',
      subtitle: 'Tausende Spiele, nur für dich sortiert.',
      cards: [
        { route: 'category/arcade', title: 'Arcade-Spiele', desc: 'Klassische und moderne Arcade-Action' },
        { route: 'browser-games', title: 'Browser-Spiele', desc: 'Spiel in Chrome, Firefox, Safari' },
        { route: 'astra-games', title: 'Astra Games', desc: '24 Spiele, erstellt mit GPT-6.3 Astra' },
        { route: 'html5-games', title: 'HTML5-Spiele', desc: 'Moderne Technik, flüssiges Gameplay' },
      ],
      featured: [
        { heading: 'HTML5-Browser-Spiele', desc: 'Moderne Spiele für jedes Gerät.' },
        { heading: 'Mobilfreundlich', desc: 'Optimiert für Touchscreens.' },
      ],
    },
    features: [
      { value: '+7.300', label: 'Gratis-Spiele' },
      { value: '+140', label: 'Kategorien' },
      { value: 'Kein Download', label: 'Instant-Spiel' },
      { value: 'Alle Geräte', label: 'Desktop & Mobil' },
    ],
    seo: {
      hero: {
        h2: 'Entdecke die besten gratis Minispiele online',
        p: 'Willkommen bei <strong>MiniGamesHub</strong>, deinem Top-Ziel für <strong>gratis Online-Minispiele</strong> und kleine Spiele, die großen Spaß in kleinen Paketen liefern. Mit über +7.300 <strong>HTML5-Spielen</strong> in unserer Sammlung gehen dir die spannenden Spiele für direkt in deinem Browser nie aus: keine Downloads, keine Installationen, keine Registrierungen!',
      },
      why: {
        h3: 'Warum Minispiele wählen?',
        p: '<strong>Minispiele</strong> und <strong>kleine Spiele</strong> sind für kurze 5- bis 15-Minuten-Sessions gemacht – ideal für:',
        list: [
          'Schnelle Arbeitspausen, um deinen Kopf aufzuladen',
          'Freizeit in der Schule zwischen den Stunden',
          'Warten in Schlangen oder unterwegs',
          'Abschalten nach einem langen, stressigen Tag',
        ],
      },
      football: {
        h3: '🎮 Fußball- und Soccer-Spiel-Sammlung',
        p: 'Suchst du das perfekte <strong>Online-Fußballspiel</strong>? Unsere Sport-Kategorie enthält:',
        list: [
          'Soccer-Spiele internationaler Turniere',
          'Elfmeter-Herausforderungen',
          'Fußballmanager-Simulationen',
          'Fußballspiele im Arcade-Stil',
        ],
      },
    },
    faq: {
      title: 'Häufige Fragen',
      subtitle: 'Über Minispiele, Browser-Spiele und wie die Plattform funktioniert',
      tagline: 'FAQs',
      items: [
        {
          title: 'Was sind Minispiele?',
          description:
            'Minispiele sind kurze Casual-Spiele für schnelle Sessions, typischerweise 5–10 Minuten. Perfekt für alle mit wenig Zeit, die schnelles Entertainment ohne Verpflichtungen wollen.',
        },
        {
          title: 'Was ist der Unterschied zwischen Minispielen und kleinen Spielen?',
          description:
            'Minispiele betonen kurze Spielzeit, während kleine Spiele leichte Spiele mit kleinen Dateien meinen. Bei MiniGamesHub bekommst du beides: schnell zu spielen und sparsam im Speicher!',
        },
        {
          title: 'Was sind HTML5-Spiele?',
          description:
            'HTML5-Spiele sind Browser-Spiele auf Basis moderner Webtechnik. Sie laufen auf jedem Gerät mit Browser: keine Apps, keine Downloads, Instant-Spiel!',
        },
        {
          title: 'Kann ich Arcade-Spiele gratis spielen?',
          description:
            'Ja! Alle Arcade-Spiele auf MiniGamesHub sind 100 % gratis. Spiele klassische und moderne Arcade-Spiele sofort in deinem Browser.',
        },
        {
          title: 'Was sind Entspannungsspiele?',
          description:
            'Entspannungsspiele sind gemacht, um Stress abzubauen und ein beruhigendes Erlebnis zu bieten. Friedliche, druckfreie Spiele – perfekt, um nach einem langen Tag abzuschalten.',
        },
        {
          title: 'Was sind die besten Spiele gegen Langeweile?',
          description:
            'Die besten Spiele gegen Langeweile hängen von deiner Lage ab! Für die Arbeit: schnelle Minispiele mit Chef-Taste. Für Zuhause: immersive Arcade-Spiele. Gegen Stress: beruhigende Entspannungsspiele. Entdecke unsere Kategorien und finde dein perfektes Spiel!',
        },
        {
          title: 'Kann ich Soccer-Spiele gratis spielen?',
          description:
            'Absolut! Alle Soccer- und Fußballspiele auf MiniGamesHub sind 100 % gratis. Keine Downloads, keine Registrierungen – nur sofortiger Fußballspaß in deinem Browser!',
        },
      ],
    },
  },

  pt: {
    metadata: {
      title: 'Jogue +7.300 Jogos Grátis Online',
      description:
        'Jogue +7.300 jogos grátis online, na hora no seu navegador: arcade, quebra-cabeças, corrida, esportes e mais. Sem downloads, sem cadastro.',
    },
    hero: {
      badge: '🆕 Jogos Novos',
      titleLead: 'Jogue ',
      count: '+7.300',
      titleTrail: ' Jogos Grátis na Hora',
      subtext:
        'Clássicos arcade, quebra-cabeças para o cérebro, escapes relaxantes: tudo jogável no seu navegador. <strong>Sem downloads, sem cadastro, só diversão.</strong>',
    },
    nav: [
      { route: 'mini-games', label: 'Minijogos' },
      { route: 'category/casual', label: 'Jogos Pequenos' },
      { route: 'relax-games', label: 'Jogos Relaxantes' },
      { route: 'bored-games', label: 'Jogos contra o Tédio' },
      { route: 'category/arcade', label: 'Arcade' },
      { route: 'browser-games', label: 'Navegador' },
      { route: 'html5-games', label: 'HTML5' },
      { route: 'new-games', label: '🆕 Jogos Novos' },
    ],
    newBanner: {
      badge: 'Adicionados Recentemente',
      title: '🆕 Jogos Novos',
      text: 'Nossa coleção já tem <strong>+7.300 jogos grátis</strong>, com os títulos mais novos no topo! Mergulhe nos lançamentos mais recentes, todos grátis e jogáveis na hora no seu navegador.',
      cta: 'Ver Jogos Novos',
    },
    newGrid: {
      eyebrow: 'Adicionados Recentemente',
      title: 'Últimos Lançamentos',
      subtitle: 'Os jogos mais novos da nossa coleção, grátis e prontos para jogar.',
      viewAll: 'Ver Todos os Novos',
    },
    continuePlaying: {
      eyebrow: 'Continue de onde parou',
      title: 'Continuar jogando',
      subtitle: 'Volte aos jogos que você começou, exatamente onde parou.',
      viewAll: 'Ver todos em Meus Jogos',
    },
    browseCategories: {
      heading: 'Explorar por categoria',
      subtitle: 'Vá direto ao seu tipo de jogo favorito.',
    },
    mini: {
      label: 'Minijogos',
      title: 'Diversão Rápida a Qualquer Hora',
      subtitle: 'Jogos curtos e viciantes, perfeitos para pausas e sessões rápidas.',
      viewAll: 'Ver Todos',
      subs: [
        { heading: 'Arcade', desc: 'Diversão arcade clássica em formato mini.' },
        { heading: 'Puzzle', desc: 'Desafios mentais para manter sua mente afiada.' },
        { heading: 'Ação', desc: 'Emoção em ritmo acelerado para caçadores de adrenalina.' },
      ],
    },
    small: {
      label: 'Jogos Pequenos',
      title: 'Diversão Grande em Pacotes Pequenos',
      subtitle: 'Jogos HTML5 leves que rodam lisos em qualquer dispositivo.',
      viewAll: 'Ver Todos',
      subs: [
        { heading: 'Casual', desc: 'Jogos pequenos relaxantes para desligar.' },
        { heading: 'Rápido', desc: 'Jogos de menos de 5 minutos para agendas lotadas.' },
        { heading: 'Curto', desc: 'Gratificação instantânea em cada sessão.' },
      ],
    },
    relax: {
      label: 'Jogos Relaxantes',
      title: 'Relaxe e Alivie o Estresse',
      subtitle: 'Jogos calmos e terapêuticos para derreter seu estresse.',
      viewAll: 'Ver Todos',
      subs: [
        { heading: 'Calmantes', desc: 'Jogos relaxantes para reduzir a ansiedade.' },
        { heading: 'Alívio do Estresse', desc: 'Jogos feitos para derreter as preocupações.' },
        { heading: 'Casual', desc: 'Jogos sem pressão para sessões tranquilas.' },
      ],
    },
    bored: {
      label: 'Jogos contra o Tédio',
      title: 'Vença o Tédio a Qualquer Hora',
      subtitle: 'Coleções curadas para cada situação: trabalho, escola ou casa.',
      viewAll: 'Ver Todos',
      cards: [
        { title: 'Tédio no Trabalho', note: 'Tecla do chefe inclusa' },
        { title: 'Tédio na Escola', note: 'Desbloqueado e pronto para Chromebook' },
        { title: 'Esperando na Fila', note: 'Diversão rápida no celular' },
      ],
    },
    more: {
      heading: 'Explore Mais Categorias',
      subtitle: 'Milhares de jogos organizados só para você.',
      cards: [
        { route: 'category/arcade', title: 'Jogos Arcade', desc: 'Ação arcade clássica e moderna' },
        { route: 'browser-games', title: 'Jogos de Navegador', desc: 'Jogue no Chrome, Firefox, Safari' },
        { route: 'astra-games', title: 'Astra Games', desc: '24 jogos criados com GPT-6.3 Astra' },
        { route: 'html5-games', title: 'Jogos HTML5', desc: 'Tecnologia moderna, jogabilidade fluida' },
      ],
      featured: [
        { heading: 'Jogos de Navegador HTML5', desc: 'Jogos modernos para qualquer dispositivo.' },
        { heading: 'Amigável para Celular', desc: 'Otimizado para telas de toque.' },
      ],
    },
    features: [
      { value: '+7.300', label: 'Jogos Grátis' },
      { value: '+140', label: 'Categorias' },
      { value: 'Sem Download', label: 'Jogo Instantâneo' },
      { value: 'Todos os Dispositivos', label: 'PC e Celular' },
    ],
    seo: {
      hero: {
        h2: 'Descubra os Melhores Minijogos Grátis Online',
        p: 'Bem-vindo à <strong>MiniGamesHub</strong>, seu destino principal para <strong>minijogos grátis online</strong> e jogos pequenos que entregam diversão grande em pacotes pequenos. Com mais de +7.300 <strong>jogos HTML5</strong> na nossa coleção, você nunca vai ficar sem jogos emocionantes para jogar direto no seu navegador: sem downloads, sem instalações e sem cadastro!',
      },
      why: {
        h3: 'Por Que Escolher Minijogos?',
        p: '<strong>Minijogos</strong> e <strong>jogos pequenos</strong> foram feitos para sessões curtas de 5 a 15 minutos, ideais para:',
        list: [
          'Pausas rápidas no trabalho para recarregar a mente',
          'Tempo livre na escola entre as aulas',
          'Esperando em filas ou no trajeto',
          'Desligar depois de um dia longo e estressante',
        ],
      },
      football: {
        h3: '🎮 Coleção de Jogos de Futebol e Soccer',
        p: 'Procurando o <strong>jogo de futebol online</strong> perfeito? Nossa categoria de esportes inclui:',
        list: [
          'Jogos de soccer de torneios internacionais',
          'Desafios de pênaltis',
          'Simulações de técnico de futebol',
          'Partidas de futebol estilo arcade',
        ],
      },
    },
    faq: {
      title: 'Perguntas Frequentes',
      subtitle: 'Sobre minijogos, jogos de navegador e como a plataforma funciona',
      tagline: 'FAQs',
      items: [
        {
          title: 'O que são minijogos?',
          description:
            'Minijogos são jogos curtos e casuais feitos para sessões rápidas, normalmente 5 a 10 minutos. Perfeitos para quem tem pouco tempo e quer entretenimento rápido sem compromisso.',
        },
        {
          title: 'Qual a diferença entre minijogos e jogos pequenos?',
          description:
            'Minijogos enfatizam o tempo de jogo curto, enquanto jogos pequenos se referem a jogos leves com arquivos pequenos. Na MiniGamesHub você tem os dois: rápidos de jogar e leves no armazenamento!',
        },
        {
          title: 'O que são jogos HTML5?',
          description:
            'Jogos HTML5 são jogos de navegador feitos com tecnologia web moderna. Funcionam em qualquer dispositivo com navegador: sem apps, sem downloads, jogo instantâneo!',
        },
        {
          title: 'Posso jogar jogos arcade grátis?',
          description:
            'Sim! Todos os jogos arcade na MiniGamesHub são 100% grátis. Jogue jogos arcade clássicos e modernos na hora no seu navegador.',
        },
        {
          title: 'O que são jogos relaxantes?',
          description:
            'Jogos relaxantes foram feitos para reduzir o estresse e oferecer uma experiência calmante. São jogos tranquilos e sem pressão, perfeitos para desligar depois de um dia longo.',
        },
        {
          title: 'Quais são os melhores jogos para quando estou entediado?',
          description:
            'Os melhores jogos para o tédio dependem da sua situação! Para o trabalho: minijogos rápidos com tecla do chefe. Para casa: jogos arcade imersivos. Para o estresse: jogos relaxantes calmantes. Explore nossas categorias e encontre seu jogo perfeito!',
        },
        {
          title: 'Posso jogar jogos de soccer grátis?',
          description:
            'Com certeza! Todos os jogos de soccer e futebol na MiniGamesHub são 100% grátis. Sem downloads, sem cadastro, só diversão instantânea de futebol no seu navegador!',
        },
      ],
    },
  },

  zh: {
    metadata: {
      title: '畅玩 7,300+ 免费游戏',
      description:
        '在线畅玩 7,300+ 款免费游戏：街机、益智、竞速、体育等一应俱全。浏览器即开即玩，无需下载、无需注册。',
    },
    hero: {
      badge: '🆕 新游戏',
      titleLead: '立即畅玩 ',
      count: '7,300+',
      titleTrail: ' 免费游戏',
      subtext:
        '街机经典、烧脑解谜、放松解压——全部可在浏览器中畅玩。<strong>无需下载，无需注册，畅玩即乐趣。</strong>',
    },
    nav: [
      { route: 'mini-games', label: '迷你游戏' },
      { route: 'category/casual', label: '小游戏' },
      { route: 'relax-games', label: '放松游戏' },
      { route: 'bored-games', label: '无聊必备' },
      { route: 'category/arcade', label: '街机' },
      { route: 'browser-games', label: '网页游戏' },
      { route: 'html5-games', label: 'HTML5' },
      { route: 'new-games', label: '🆕 新游戏' },
    ],
    newBanner: {
      badge: '最新添加',
      title: '🆕 新游戏',
      text: '我们的合集现有 <strong>7,300+ 款免费游戏</strong>——最新作品已置顶。立即畅玩最新上架，全部免费、浏览器即开即玩。',
      cta: '浏览新游戏',
    },
    newGrid: {
      eyebrow: '最新添加',
      title: '最新上架游戏',
      subtitle: '合集里最新的游戏，免费即玩。',
      viewAll: '查看全部新游戏',
    },
    continuePlaying: {
      eyebrow: '从上次中断的地方继续',
      title: '继续玩',
      subtitle: '回到你玩过的游戏，从中断的地方继续。',
      viewAll: '在「我的游戏」中查看全部',
    },
    browseCategories: {
      heading: '按分类浏览',
      subtitle: '直接进入你最喜欢的游戏类型。',
    },
    mini: {
      label: '迷你游戏',
      title: '随时随地，轻松乐趣',
      subtitle: '短小上瘾的游戏，非常适合咖啡间隙与碎片时间。',
      viewAll: '查看全部',
      subs: [
        { heading: '街机', desc: '迷你版经典街机乐趣。' },
        { heading: '益智', desc: '烧脑挑战，保持思维敏锐。' },
        { heading: '动作', desc: '快节奏刺激，为寻求肾上腺素的你准备。' },
      ],
    },
    small: {
      label: '小游戏',
      title: '小身材，大乐趣',
      subtitle: '轻量级 HTML5 游戏，在任何设备上都流畅运行。',
      viewAll: '查看全部',
      subs: [
        { heading: '休闲', desc: '放松身心的小游戏。' },
        { heading: '快速', desc: '5 分钟内的小游戏，适合忙碌日程。' },
        { heading: '短时', desc: '每局即刻满足。' },
      ],
    },
    relax: {
      label: '放松游戏',
      title: '放松解压',
      subtitle: '宁静、治愈的游戏，融化你的压力。',
      viewAll: '查看全部',
      subs: [
        { heading: '舒缓', desc: '舒缓游戏，减轻焦虑。' },
        { heading: '缓解压力', desc: '专为消解烦恼而设计的游戏。' },
        { heading: '休闲', desc: '无压力游戏，享受平静时光。' },
      ],
    },
    bored: {
      label: '无聊必备',
      title: '随时随地击退无聊',
      subtitle: '为每种场景精心挑选的合集——工作、学校或居家。',
      viewAll: '查看全部',
      cards: [
        { title: '上班摸鱼', note: '含老板键' },
        { title: '学校解闷', note: '已解锁，Chromebook 友好' },
        { title: '排队等候', note: '轻松、移动端友好' },
      ],
    },
    more: {
      heading: '探索更多分类',
      subtitle: '数千款游戏，为你精心整理。',
      cards: [
        { route: 'category/arcade', title: '街机游戏', desc: '经典与现代街机动作' },
        { route: 'browser-games', title: '网页游戏', desc: '在 Chrome、Firefox、Safari 中畅玩' },
        { route: 'astra-games', title: 'Astra Games', desc: '24 款 GPT-6.3 Astra 制作的游戏' },
        { route: 'html5-games', title: 'HTML5 游戏', desc: '现代技术，流畅操作' },
      ],
      featured: [
        { heading: 'HTML5 网页游戏', desc: '适用于任何设备的现代游戏。' },
        { heading: '移动端友好', desc: '针对触屏优化。' },
      ],
    },
    features: [
      { value: '7,300+', label: '免费游戏' },
      { value: '100+', label: '个分类' },
      { value: '无需下载', label: '即点即玩' },
      { value: '全平台', label: '桌面与移动端' },
    ],
    seo: {
      hero: {
        h2: '发现最佳免费在线迷你游戏',
        p: '欢迎来到 <strong>MiniGamesHub</strong>，您畅玩<strong>免费在线迷你游戏</strong>与小游戏的首选之地，小体积也能带来大乐趣。我们的合集拥有 7,300+ 款 <strong>HTML5 游戏</strong>，您永远不缺可在浏览器中直接畅玩的精彩游戏——无需下载、无需安装、无需注册！',
      },
      why: {
        h3: '为什么要选择迷你游戏？',
        p: '<strong>迷你游戏</strong>与<strong>小游戏</strong>专为 5–15 分钟的碎片时间设计，非常适合：',
        list: ['工作间隙快速充电，清醒大脑', '课间在校的空闲时光', '排队或通勤途中', '漫长压力一天后的放松'],
      },
      football: {
        h3: '🎮 足球与 Soccer 游戏合集',
        p: '想找完美的<strong>在线足球游戏</strong>？我们的体育分类包含：',
        list: ['国际锦标赛足球游戏', '点球大战挑战', '足球经理模拟', '街机风格足球对战'],
      },
    },
    faq: {
      title: '常见问题',
      subtitle: '关于迷你游戏、网页游戏，以及平台运作方式',
      tagline: 'FAQ',
      items: [
        {
          title: '什么是迷你游戏？',
          description:
            '迷你游戏是短小的休闲游戏，专为快速畅玩设计，通常 5-10 分钟。非常适合想要无负担、即开即玩娱乐的忙碌人群。',
        },
        {
          title: '迷你游戏和小游戏有什么区别？',
          description:
            '迷你游戏强调游戏时长短，而小游戏指体积小、文件小的轻量游戏。在 MiniGamesHub，两者皆有——即玩即乐，存储无负担！',
        },
        {
          title: '什么是 HTML5 游戏？',
          description:
            'HTML5 游戏是基于现代 Web 技术打造的浏览器游戏。只要有浏览器，任何设备都能运行——无需 App、无需下载、即点即玩！',
        },
        {
          title: '街机游戏可以免费玩吗？',
          description: '可以！MiniGamesHub 上所有街机游戏 100% 免费。在浏览器中即玩经典与现代街机游戏。',
        },
        {
          title: '什么是放松游戏？',
          description: '放松游戏旨在缓解压力、带来平静体验。它们平和、无压力，非常适合在漫长一天后放松身心。',
        },
        {
          title: '无聊时最适合玩什么游戏？',
          description:
            '无聊时最适合玩的游戏取决于你的场景！工作时：带老板键的快捷迷你游戏。居家：沉浸式街机游戏。解压：舒缓的放松游戏。浏览我们的分类，找到最适合你的那款！',
        },
        {
          title: '足球游戏可以免费玩吗？',
          description:
            '当然！MiniGamesHub 上所有足球与 soccer 游戏 100% 免费。无需下载、无需注册，浏览器中即享足球乐趣！',
        },
      ],
    },
  },
};
