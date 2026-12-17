// Curated browser games built with GPT-6.3 Astra for the Astra Games hub.
// URLs copied verbatim from the 2026-12-17 collection
// (astra-games-collected.json, embed status measured the same day) plus
// Bellmore, added by hand. Never guess or reconstruct a URL.
//
// Honesty rule: every game here was built with GPT-6.3 Astra and is credited
// to its creator. Making-of notes only repeat what the creator or the
// game's VibeGamer listing states, with attribution. Uno com Escada was
// dropped from the collection: its listing says it was made with
// Claude Fable 5.2, not Astra.

export interface AstraGame {
  name: string;
  slug: string;
  author: string; // '' when the creator is not publicly credited
  handle: string;
  genre: string;
  tool: string; // exact AI tool, shown on the badge
  toolKey: 'astra63';
  section: 'astra';
  url: string;
  embeddable: boolean;
  externalReason?: string;
  // Screenshot cover. Omit when no cover exists; cards fall back to the
  // gradient. (No Astra game has a verified cover yet, so all omit it.)
  cover?: string;
  description: string;
  howToPlay: string;
  about: string[];
  // Verified making-of material only (the creator's own account or the
  // game's VibeGamer listing). Omit the field when no public source exists.
  howItWasMade?: { text: string[]; prompt?: string };
  icon: string; // tabler icon name, verified in @iconify-json/tabler
  gradient: string; // key into GRADIENTS in GameCard.astro
  github?: string; // owner/repo
  license?: string;
  chineseUI?: boolean;
}

export const astraGames: AstraGame[] = [
  {
    name: 'Slopwater',
    slug: 'slopwater',
    author: 'Theo',
    handle: '@theo',
    genre: 'Underwater Adventure',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://games.tslop.org/slopwater/',
    embeddable: true,
    description:
      'Pilot a miniature submarine through an alien ocean, following sonar pings toward sunken ruins in an open underwater world.',
    howToPlay:
      'Steer with WASD and the mouse, or use a game controller. Dive and surface freely, use boost thrusters and headlights to push through darker water, hold to view the map, and follow sonar pulses toward ruins and rune gates.',
    about: [
      'Slopwater is a 3D underwater exploration game built around slow discovery rather than combat. You guide a compact submarine through bioluminescent water, crimson kelp forests, dark trenches, and caverns, using sonar to find sunken ruins and glowing rune gates scattered across the alien ocean.',
      'Theo made it with GPT-6.3 Astra as a larger follow-up to Fishslop, and it sits at the quieter, exploratory end of the Astra wave. It suits players who like drifting toward a distant signal and seeing what is down there, with progress saved automatically in the browser.',
    ],
    howItWasMade: {
      text: [
        'According to the creator, Slopwater was made to be measured against Subnautica, Outer Wilds, and Journey — the reference points he set for an underwater exploration game built with Astra.',
      ],
    },
    icon: 'submarine',
    gradient: 'cyan',
  },
  {
    name: 'Foundry Shift',
    slug: 'foundry-shift',
    author: 'VraserX',
    handle: '@VraserX',
    genre: 'Robot Arena Shooter',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://foundry-shift.vraserx.chatgpt.site/',
    embeddable: true,
    description: 'Fast 6v6 robot combat across six 3D arenas, with six playable machine classes to pick from.',
    howToPlay:
      'Move with WASD, sprint with Shift, and tap Ctrl while sprinting to slide. Aim and fire with the mouse, use Q and E for class abilities, press C to switch classes, R to call teammates, and M to toggle the minimap. On-screen touch controls are also built in.',
    about: [
      'Foundry Shift is a first-person 6v6 robot shooter you can play in the browser with bots or with friends in private rooms. Its six chassis — Intruder, Rigger, Runner, Bulwark, Field Tech, and Ranger — each fill a different weapon role, and matches rotate through objective modes including Capture the Core, Hot Zone, Convoy, and Salvage across six 3D arenas.',
      'VraserX built it with GPT-6.3 Astra, and it is one of the more systems-heavy entries in this collection: classes, abilities, objective modes, and a full arena roster rather than a single sandbox. Pick it if you want a proper team-shooter loop without installing anything.',
    ],
    howItWasMade: {
      text: [
        'The creator says all of the audio in Foundry Shift is generated in code, rather than loaded from recorded sound files.',
      ],
    },
    icon: 'robot',
    gradient: 'slate',
  },
  {
    name: 'Bellmore',
    slug: 'bellmore',
    author: 'Theo',
    handle: '@theo',
    genre: '3D Bell Exploration',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://games.tslop.org/bellmore/',
    embeddable: true,
    description:
      'A 3D open-world bell exploration game: roam a whimsical land of bells, find lost songs, and wake the shrine bells.',
    howToPlay:
      'Move with WASD and mouse look, or use the built-in touch controls on mobile. Hold F to bloom meadows of bells and set off chime chains, double-tap Space to unfurl rainbow wings and glide, and press Q to zip to floating sky bells.',
    about: [
      'In Bellmore you play a tiny golden bell in a red scarf, roaming cherry-blossom groves, bridges, turquoise rivers, and temple shrines from Bellflower Vale toward snowy Bluebell Basin. Along the way you track a bell collection and dip into playful side activities, from Bell Kites and Bell Surf to Bell Kart, Bell Golf, Bell Pinball, and Bell Choir.',
      'It is Theo’s second game in this collection, and the lighter counterpart to Slopwater: bright, wandering, and built around ringing things rather than reaching a finish line. A good pick if you want to explore an open world at your own pace and see how far the bell theme can stretch.',
    ],
    howItWasMade: {
      text: [
        'According to the creator, Astra kept adding bells to his games, so he set up an hourly cron job that sent the prompt “More bells” — and eventually leaned all the way in and made a game that is entirely about bells.',
      ],
    },
    icon: 'bell',
    gradient: 'amber',
  },
  {
    name: 'Aftershock',
    slug: 'aftershock',
    author: 'Matt Shumer',
    handle: '@mattshumer_',
    genre: 'Destructible-City Action',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://www.spawn.co/@mattshumer/aftershock',
    embeddable: false,
    externalReason: 'The creator’s site blocks embedding, so this game opens on the original site in a new tab.',
    description:
      'A destructible-city action game on Spawn where you blast through buildings, chase a mysterious radio signal across dozens of missions, and can rob an elevated money train in free play.',
    howToPlay:
      'Use your rocket launcher, winch, grapple, and demolition charges to bring buildings down and work through the missions and stunt heists. Hold X to rebuild the block when you want another run at the same street.',
    about: [
      'Aftershock drops you into a rain-slicked downtown of taxis, storefronts, high-rises, and an elevated rail line, then hands you the tools to take it apart. Between the radio-signal missions and free play, there are scripted stunt heists such as dropping the money train’s vault car by blowing its support pier.',
      'Matt Shumer built it on Spawn with GPT-6.3 Astra, and it represents the physics-sandbox end of the Astra wave — less about winning, more about seeing how much of a city block you can bring down. Because Spawn only allows embedding on its own site, the game opens on the original site in a new tab.',
    ],
    howItWasMade: {
      text: [
        'The creator claims Aftershock was made in one shot with Astra — a single pass from prompt to playable destructible city.',
      ],
    },
    icon: 'radio',
    gradient: 'rose',
  },
  {
    name: 'Starglade',
    slug: 'starglade',
    author: 'Kevin Ngo',
    handle: '@kevin_t_ngo',
    genre: 'Browser MOBA',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://kevintngo.github.io/starglade-astra/',
    embeddable: true,
    description:
      'A browser MOBA where you pick from a roster of 200 Pilots and lead a five-hero bot squad down three lanes across neon arenas.',
    howToPlay:
      'On desktop, right-click the ground to move or an opponent to attack, hold Q, W, E, or R and release to cast, and roll the mouse wheel to zoom. Press P at the dock to shop, B to return to base, and Escape to pause. On touch screens, drag the left stick to move and drag to aim skills before releasing.',
    about: [
      'Starglade is a full 5v5 battle arena in the browser: choose a Pilot from a roster of 200, set your position and bot difficulty, and drop into a three-lane match with four allied Pilots and five rivals controlled by the game. You push with your minions, destroy the pylons in order, break the relay, and finish the core, earning gold for shop gear along the way.',
      'Kevin Ngo built it with GPT-6.3 Astra, and it is a useful data point for the Astra wave — a complete MOBA match structure with no queue and no sign-up, on desktop or mobile. It suits players who want the lane-pushing loop in a short, self-contained session.',
    ],
    icon: 'swords',
    gradient: 'indigo',
  },
  {
    name: 'The Wandering House',
    slug: 'the-wandering-house',
    author: 'Blendi Byl',
    handle: '@BlendiByl',
    genre: 'Cozy Exploration',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://patch.gg/blendi/the-wandering-house',
    embeddable: true,
    description:
      'Steer a clock-towered cottage walking on four mechanical legs through rolling valleys, then step inside and wander its cozy rooms while it keeps moving.',
    howToPlay:
      'Drive the house across meadows and lakeshores with WASD, hold Shift for a longer stride, or switch on Auto-steer to follow the road. Press C to step into the helm, F to leave the pilot’s seat and roam the saloon, E to interact inside, and Q beside Mallow the cat to shift the light.',
    about: [
      'The Wandering House is a cozy 3D exploration game about a clock-towered cottage carried on four articulated mechanical legs, each foot planting on the hillside while the cabin sways overhead. Inside, you can wind the astronomical clock, brew tea, study the illustrated valley map, sound the horn for a nearby bell, or pet Mallow, the orange cat under the stained-glass window — all while the house keeps walking underneath you.',
      'Blendi Byl made it with GPT-6.3 Astra and published it on Patch under an open-source Patch licence. It is the gentle end of this collection: no timer and no enemies, just a walking house and a valley to cross at whatever pace feels right.',
    ],
    howItWasMade: {
      text: ['The game’s VibeGamer listing states it was created in a single shot by Blendi Byl using GPT-6.3 Astra.'],
    },
    icon: 'home',
    gradient: 'emerald',
    license: 'Patch licence',
  },
  {
    name: 'Vespers of the Drowned',
    slug: 'vespers-of-the-drowned',
    author: 'TokenGremlin',
    handle: '@TokenGremlin',
    genre: 'Dark-Fantasy Action',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://vespers-requiem.tokengremlin.chatgpt.site/',
    embeddable: true,
    description:
      'Guide a red-cloaked knight through a flooded gothic cathedral in this dark, atmospheric 3D action adventure.',
    howToPlay:
      'Move with WASD and Shift, press E to interact and R to heal. Fight sentinels with sword combos, radiance spells, dodge rolls, and target lock-on, following compass markers toward the cathedral gates.',
    about: [
      'Vespers of the Drowned sets its action in The Sunken Choir, a flooded gothic sanctuary of winged angel statues, iron braziers, and shallow water reflecting a cathedral rose window. You hunt sentinels, kindle blue flames, and spend echoes from defeated foes to raise Vigor, Might, and Spirit on the way to Odran, the Sunken Abbot.',
      'TokenGremlin’s entry in the Astra wave leans into mood and melee combat rather than open-world wandering. It suits players who want a compact dark-fantasy fight with photo and cinematic camera options, including on touchscreens with an on-screen stick and action buttons.',
    ],
    howItWasMade: {
      text: [
        'According to the game’s VibeGamer listing, TokenGremlin built it with GPT-6.3 Astra and Three.js in under an hour, using 2% of a $200 Pro plan.',
      ],
    },
    icon: 'building-church',
    gradient: 'violet',
  },
  {
    name: 'Sunwake',
    slug: 'sunwake',
    author: 'photonstorm',
    handle: '@photonstorm',
    genre: 'Arcade Water Racing',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://sunwake.sixfingerpunch.com/',
    embeddable: true,
    description: 'Skim a crimson hydro-racer across the Sea of Bells in this arcade water-racing game.',
    howToPlay:
      'Steer with A and D, the arrow keys, mouse movement, or a touch drag on mobile. Thread golden sun gates and dodge spiked red thorns; chaining four gates in a row ignites a boost that lets you smash through thorns.',
    about: [
      'Sunwake sends a twin-thruster crimson craft through marble sea arches, misty sea stacks, and breaching bioluminescent whales as the sun slides into eclipse. The run is built around clean lines: hit sun gates in sequence, avoid the thorns drifting across the waves, and use the golden boost when the chain pays off.',
      'Its author, photonstorm, is the developer behind the Phaser game framework, which makes this a neat Astra-era entry from someone who has spent years building tools for browser games. It is a good pick for a short, bright arcade run on desktop or mobile.',
    ],
    icon: 'sailboat',
    gradient: 'sky',
  },
  {
    name: 'Smoove Hollow • Grand Tour',
    slug: 'smoove-hollow',
    author: 'boneGPT',
    handle: '@boneGPT',
    genre: 'Cozy Exploration Sim',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://slop.cc/smoov',
    embeddable: false,
    externalReason: 'The creator’s site blocks embedding, so this game opens on the original site in a new tab.',
    description:
      'Wander a cartoon mountain town, then head underground to mine coal and hunt for rare gems in a cozy exploration sim.',
    howToPlay:
      'Explore the hollow at your own pace: meet neighbors, catch butterflies, ride the county rail between districts, and head into Mine No. 1 to crack coal seams and look for rare gems and relics. Trade what you haul out at the Company Store to upgrade your tools and fund public works.',
    about: [
      'Smoove Hollow • Grand Tour is a lively 3D mountain town with five districts, forty county rail stops, and ten neighbors to meet. Days roll through a day-night cycle as you fish, grow turnips, tune into Hollow Radio, upgrade your pickaxe and other gear, and take the rail between places such as Copper Falls, Lower Smoove, Sunset Square, and Signal Ridge.',
      'boneGPT’s Astra build is one of the cozier entries in the wave, and its source code is published open source under the MIT license. Because the creator’s site blocks embedding, it opens on the original site in a new tab.',
    ],
    howItWasMade: {
      text: [
        'The VibeGamer listing describes Smoove Hollow as an overnight build by boneGPT with GPT-6.3 Astra, with the full source code published on GitHub.',
      ],
    },
    icon: 'diamond',
    gradient: 'lime',
    license: 'MIT',
  },
  {
    name: 'Shibuya AFTERGLOW',
    slug: 'shibuya-afterglow',
    author: 'SuguruKun_ai',
    handle: '@SuguruKun_ai',
    genre: 'Open-World Driving',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://sites.uravation.com/shibuya-afterglow/',
    embeddable: true,
    description:
      'Explore a rain-soaked, neon-lit Shibuya at night on foot or behind the wheel, swapping cars and chasing a yellow car through the living district.',
    howToPlay:
      'Walk the scramble crossing, then press E to get into a parked car. While driving, W accelerates, A and D steer, Space drifts, C cycles cameras, and H honks. Press F in a car to start chasing the yellow car, or M to open the night map and plot a route.',
    about: [
      'Shibuya AFTERGLOW drops you in front of Shibuya Station at 23:17, with rain pooling on the pavement and billboards doubled in the wet asphalt. Traffic, taxis, and crowds keep moving as the minimap tracks you through streets signed for Dogenzaka, Center Gai, Koen Dori, and Miyashita Park, with fictional takes on the real neighborhood’s shopfronts and car names.',
      'SuguruKun_ai’s Astra entry is as much about soaking in a place as finishing an objective, though the yellow-car chase gives the night a goal. Details such as a photo mode, in-car radio, turn signals, hazards, and working wipers reward players who like to poke at a simulated district; it is best with a keyboard on desktop.',
    ],
    icon: 'moon-stars',
    gradient: 'fuchsia',
  },
  {
    name: 'Port Solana',
    slug: 'port-solana',
    author: 'RezAIT00',
    handle: '@RezAIT00',
    genre: 'Sci-Fi Exploration',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://rezait00.github.io/port-solana/',
    embeddable: true,
    description:
      'Roam a sunlit far-future coastal megacity set in the year 10,000 CE, exploring on foot and by flying skimmer across its districts.',
    howToPlay:
      'Explore on foot with WASD and sprint with Shift. Press U for AR scans, X to hack systems, M for the city map, and G for side jobs. Step into parked hover-skimmers and air cruisers with F, lift off with Space, bank with A and D, and switch radio stations with Tab.',
    about: [
      'Port Solana is a coastal open world overseen by the Meridian Planetary Administration, with 11 districts running from the pastel Art Deco cafés of Heritage Quarter to the glass skybridges of The Spires and the arches of Core Precinct. Day shifts into neon-lit twilight as flying traffic streams overhead, and four story chapters — Ghost Archive, Westbound, Split Signal, and First Light — sit alongside side jobs and a compliance system of Observers, Wardens, and Arbiters.',
      'RezAIT00’s entry is one of the larger-scale worlds in the Astra wave, playable with keyboard and mouse or a gamepad. It suits players who want to roam a far-future city on foot and by air rather than chase a single finish line.',
    ],
    howItWasMade: {
      text: [
        'According to the VibeGamer listing, RezAIT00 built Port Solana with 10 GPT-6.3 Astra agents managed by 1 Claude Opus 5.5 agent, packing 53,927 lines of procedural Three.js into a single 5.1 MB HTML file, with the full source code published on GitHub.',
      ],
    },
    icon: 'planet',
    gradient: 'amber',
  },
  {
    name: 'Afterlight',
    slug: 'afterlight',
    author: 'Dimillian',
    handle: '@Dimillian',
    genre: 'First-Person Wander',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://afterlight-piscine-des-ormes.openai.chatgpt.site/',
    embeddable: true,
    description:
      'Explore an abandoned French Art Deco bathhouse rendered with real-time light in this quiet first-person wander.',
    howToPlay:
      'Walk with WASD, hold Shift to hurry, and press C to crouch; look around with the mouse or arrow keys. Press F for your flashlight and G to toggle bounced global illumination, or open the Camera & Light panel to adjust the image and save HUD-free JPEG stills.',
    about: [
      'Afterlight invites you into Piscine des Ormes, an abandoned French Art Deco indoor swimming pool rendered in the browser. You can start from six locations and move through the drained main pool hall, wrought-iron upper gallery, tiled shower rooms, locker corridors, and dark filtration rooms.',
      'Dimillian’s Astra piece is a quiet exploration demo built around light: shafts of sunlight, reflections, exposure, and lens settings are part of the play. It suits players who enjoy slow first-person wandering and taking screenshots of a place rather than beating it.',
    ],
    icon: 'sunset',
    gradient: 'rose',
  },
  {
    name: 'FROSTLINE',
    slug: 'frostline',
    author: 'AI游戏大王',
    handle: '',
    genre: 'Snow Time-Trial Racing',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://ai-game-king-98.rocky-star-8859.chatgpt.site/frost.html',
    embeddable: true,
    description:
      'A snowbound time-trial racer around the 3.3 km Lan Bay circuit, where icy corners turn every lap into a fight for grip.',
    howToPlay:
      'Drive with WASD, hold Shift for twin nitro boosts, and tap Space for the handbrake to swing the tail through tight corners. Press T to switch between sunny, heavy-rain, and deep-snow weather, N to change the time of day, and C or V to switch camera views.',
    about: [
      'FROSTLINE puts you behind the wheel of the crimson 01 Kestrel GT on the Lan Bay loop. You can run a five-car, two-lap Circuit Race or cruise the same coastal circuit in Free Drive, with suspension bridges, downtown corridors, and weather you can change mid-run — including deep snow that changes how the car handles.',
      'It comes from Chinese creator AI游戏大王 as part of the AGK-98 collection, one of several Astra-built games from the same author in this wave. If you like arcade racers where the conditions are part of the challenge, this is a compact one to try — just note that its menus and HUD are in Simplified Chinese.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, FROSTLINE was created by AI游戏大王 with GPT-6.3 Astra and Godot 4.7.2 as part of the AGK-98 collection, and is designed for desktop browser play.',
      ],
    },
    icon: 'snowflake',
    gradient: 'cyan',
    chineseUI: true,
  },
  {
    name: 'BREAK',
    slug: 'break',
    author: 'ice_n_game',
    handle: '@ice_n_game',
    genre: 'Anime Action',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://action-3d.cheekygleam4096.chatgpt.site/',
    embeddable: true,
    description:
      'A fast 3D anime action game where a silver-haired heroine slices through skyscrapers and crimson mech squads.',
    howToPlay:
      'Chain melee combos with J, fire with K, swap weapons with V, and use L for heavy strikes. Dash with Shift to climb walls and link rooftops, hold Space to swing, and spend a full SP meter with E for a Mooncut or Nova Cannon finisher; in Sandbox mode, press B to rebuild demolished blocks.',
    about: [
      'BREAK is a hack-and-slash set in a glowing futuristic metropolis, spread across 8 chapters and 9 districts. Armed with a cyan blade and a firearm, you follow golden sky beacons across intersections and rooftops, cutting through waves of crimson mechs and combat drones — and the buildings themselves are fair game, since heavy strikes can split glass towers in half.',
      'Made by @ice_n_game with GPT-6.3 Astra, it pairs a Campaign mode (including an EX Hard difficulty) with a Sandbox mode for rebuilding what you demolish. It suits players who want spectacle and mobility over slow, methodical combat.',
    ],
    icon: 'bolt',
    gradient: 'fuchsia',
  },
  {
    name: 'Throne of Cinders',
    slug: 'throne-of-cinders',
    author: 'AI游戏大王',
    handle: '',
    genre: 'Dark-Fantasy Action RPG',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://ai-game-king-98.rocky-star-8859.chatgpt.site/throne.html',
    embeddable: true,
    description:
      'A dark-fantasy action RPG where you pick one of three classes and hack through a cursed, ember-lit realm.',
    howToPlay:
      'Move with WASD, hold left-click or J for attack combos, and trigger your Q, E, and R skills in combat. Tap Space to dodge through boss shockwaves and AoE rings, and press B to equip and forge the loot you collect as you level up.',
    about: [
      'Throne of Cinders is an isometric 3D action RPG set in a torch-lit runic abyss. You choose between the greatsword-wielding Crimson Oath Knight, the ice-and-lightning Froststar Mage, or the Shadewood Ranger, customize four active weapon skills, then fight through escalating abyss floors of undead knights and mages toward bosses like the Flame-Crowned Mordrel, Frost Queen Yselle, and the Ironbone Tyrant.',
      'It is another AGK-98 collection entry from Chinese creator AI游戏大王, built with GPT-6.3 Astra — a more systems-heavy counterpart to the same author’s racer FROSTLINE. Expect a Simplified Chinese interface; the combat itself is readable without it, but menus and loot text will be in Chinese.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, Throne of Cinders was created by AI游戏大王 as part of the AGK-98 collection using GPT-6.3 Astra, and runs in desktop browsers via HTML5/WebGL.',
      ],
    },
    icon: 'crown',
    gradient: 'slate',
    chineseUI: true,
  },
  {
    name: 'Sudestada',
    slug: 'sudestada',
    author: 'maxifirtman',
    handle: '@maxifirtman',
    genre: 'Rooftop Defense Shooter',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://sudestada.firt.chatgpt.site/',
    embeddable: true,
    description:
      'A rooftop defense shooter set in storm-lashed Buenos Aires, holding the skyline against a rogue drone swarm.',
    howToPlay:
      'Move with WASD and aim with the mouse. Hold fire for sustained bursts, right-click to focus through the sight, and aim for each drone’s glowing red core for double damage. Press Q for a shockwave that stuns nearby drones, and hold position inside the amber ring between waves to bring each relay back online.',
    about: [
      'Sudestada is a first-person shooter across rain-soaked Buenos Aires rooftops, where a hostile drone swarm has knocked out the emergency network. Three landmark missions — Avenida 9 de Julio by the Obelisco, Puerto Madero overlooking Puente de la Mujer, and Plaza del Congreso — ask you to clear the skies and reconnect the city, relay by relay.',
      'Creator @maxifirtman built it with GPT-6.3 Astra, and it plays in both English and Spanish. It is a good pick if you like wave-defense shooters with a strong sense of place rather than generic arenas.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, @maxifirtman created Sudestada in 1 hour and 12 minutes using GPT-6.3 Astra.',
      ],
    },
    icon: 'drone',
    gradient: 'sky',
  },
  {
    name: 'Unleash the Avatar',
    slug: 'unleash-the-avatar',
    author: 'waiting4_asi',
    handle: '@waiting4_asi',
    genre: 'Melee Action Adventure',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://unleash-the-avatar.vm3.chatgpt.site/',
    embeddable: true,
    description:
      'A melee action adventure on a moonlit coast steeped in Indian mythology, battling foes as the warrior Vikram.',
    howToPlay:
      'Use left-click or J for light sword strikes and K for heavy ones, right-click or F to parry, and Space for stamina-based dodge rolls. Press Q to throw your chakra, R to use a healing vial, L or Tab to switch lock-on targets, and E to unleash an Avatar Strike once your golden charge ring is full.',
    about: [
      'Unleash the Avatar is a third-person 3D action adventure on a moonlit sandstone coast. Across five selectable chapters — The Coast, Banyan Grove, The Temple Bell, Nisthari, and Rebirth — you follow torch-lit paths past ruined pillars, duel twin guardians, ring a seaside temple bell with a spinning chakra, and face Nisthari in a circular stone mandala courtyard.',
      'It comes from Varun Mayya (@waiting4_asi) and stands out in the Astra wave for its Indian-mythology setting rather than a sci-fi or generic-fantasy one. Players who enjoy parry-and-dodge melee combat with a boss-fight focus should feel at home.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, Unleash the Avatar was recreated as a playable browser build from Varun Mayya’s (@waiting4_asi) game trailer using GPT-6.3 Astra and Blender.',
      ],
    },
    icon: 'moon',
    gradient: 'indigo',
  },
  {
    name: 'Everything Eater 3D',
    slug: 'everything-eater-3d',
    author: 'stunninglark33',
    handle: '',
    genre: 'Devour-and-Grow',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://everything-eater-3d.stunninglark33.chatgpt.site/',
    embeddable: true,
    description:
      'A devour-and-grow game where a microscopic ringed speck eats its way up to cosmic scale, one bite at a time.',
    howToPlay:
      'Steer with WASD or drag to move, devouring anything smaller than you while avoiding larger predators. Press Space to dash, keep an eye on your health, hunger, and stamina, and choose evolution traits between scale transitions as new abilities unlock.',
    about: [
      'Everything Eater 3D starts you as a 2-micron ringed speck in a microscopic ocean and scales up through seven realms — a dewdrop garden of ladybugs and bees, living-room snacks, neon skyscrapers, island chains, planetary orbits, and finally spiral galaxies. Bigger predators hunt you at every scale, from thorny viruses to rogue black holes, so growth is always a risk-reward call.',
      'Built by stunninglark33 with GPT-6.3 Astra, it supports keyboard, mouse drag, and mobile touch, which makes it one of the more pick-up-and-play entries in this collection. Note that its interface, creature archive, and evolution cards are in Simplified Chinese.',
    ],
    icon: 'atom',
    gradient: 'violet',
    chineseUI: true,
  },
  {
    name: 'Tokyo Subway Simulator',
    slug: 'tokyo-subway-simulator',
    author: 'Nameiseuforico',
    handle: '@Nameiseuforico',
    genre: 'Train Simulator',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://tokyo-subway-sim-13r.virtualreality602693.chatgpt.site/',
    embeddable: true,
    description:
      'Ride as a passenger or take the driver’s seat on 3D trains across Tokyo’s 13 subway lines in this unofficial fan-made simulator.',
    howToPlay:
      'Start on the network map and pick a line, station, or active train, then choose Ride or Drive. In Drive mode, close the platform doors, release the interlock, notch up power, watch the target speeds on the cab displays, and brake to stop within 1.25 meters of the station’s black-and-yellow STOP marker before opening the doors; Brake Assist and adjustable simulation speed are available if you want an easier run. In Ride mode the train stops on its own while you switch between Cab, Interior, Window, Exterior, and Front views, change cars, sit down, or walk the cabin with WASD. The interface can be switched between Japanese and English.',
    about: [
      'Tokyo Subway Simulator is a 3D browser train sim built around an interactive 13-line Tokyo network map with over 200 live-interpolated and scheduled services. You can board any train as a passenger and just watch the tunnels and river bridges go by from five different camera views, or take the cab yourself and handle the full departure-to-stop routine at every station.',
      'It is an unofficial fan project, not affiliated with any real operator — the operators and line names are fictionalized, even though the network is clearly modeled on Tokyo’s subway. If you like slow, procedural sims where stopping precisely at the marker is the whole game, this is one of the more complete examples to come out of the Astra wave.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, the game was created by @Nameiseuforico using GPT-6.3 Astra in Persistent mode, as an unofficial fan project with fictionalized operators and line names.',
      ],
    },
    icon: 'train',
    gradient: 'emerald',
  },
  {
    name: 'Sunwind',
    slug: 'sunwind',
    author: 'TokenGremlin',
    handle: '@TokenGremlin',
    genre: 'Cozy Cycling',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://sunwind-cycling-h7k9.tokengremlin.chatgpt.site/',
    embeddable: true,
    description: 'A gentle cycling journey on a vintage bicycle through the sunflower hills of Aurelia Valley.',
    howToPlay:
      'Use W/A/S/D to pedal, steer, and brake, or tap Space for hands-free Cruise mode and just enjoy the ride. Press V to switch into Cinema camera angles, and use the on-screen touch controls on mobile. Collecting sunflowers along the trail grants a tailwind speed boost; a speedometer, odometer, and circular minimap track your ride, and you can hide the HUD, snap photos, or return to the trail at any time.',
    about: [
      'Sunwind is a sunlit 3D cycling trip through Aurelia Valley: winding dirt trails past golden sunflower fields, turquoise ponds with swimming ducks, wooden windmills, and grazing deer, all under a colossal floating castle with cascading waterfalls. There is no timer and nothing chasing you — collecting sunflowers for a tailwind boost is about as urgent as it gets.',
      'Its author, TokenGremlin, also has Vespers of the Drowned in this collection, a dark cathedral piece at the opposite end of the mood spectrum — one maker, two games, about as far apart in tone as the Astra wave gets. Sunwind is the one to open when you want five quiet minutes rather than a challenge.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, Sunwind was built with GPT-6.3 Astra in 1 hour and 11 minutes, and the entire 3D world runs in the browser from a single HTML file under 15 MB with no external assets.',
      ],
    },
    icon: 'bike',
    gradient: 'lime',
  },
  {
    name: 'Duskward: Cinder Warden',
    slug: 'duskward-cinder-warden',
    author: 'MohammedAshraf',
    handle: '@MohammedAshraf',
    genre: 'Arena Boss Duel',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://playduskward.com/',
    embeddable: true,
    description: 'A 3D arena boss duel against an armored warden wielding a molten hammer, fought with dual weapons.',
    howToPlay:
      'Pick Easy or Hard on the title screen — you can preview the full move chains there before starting — then face the Cinder Warden in the arena. Swap mid-fight between two weapon kits, the Mirage blade and Dual Pistols, chaining leaps, dashes, counters, and energy slashes while dodging the warden’s molten ground slams, and build up to the arena-wide Eclipse Requiem ultimate. Check the title screen’s move previews for the exact inputs before your first attempt.',
    about: [
      'Duskward: Cinder Warden is a single 3D boss fight in a torch-lit gothic colosseum: you play Wraith against a towering horned knight with a blazing warhammer, on cracking lava stone. The depth comes from the two full skill kits — Mirage blade moves like Cinder Arc, Skyfall, and Full Moon on one side, Dual Pistols moves like Spectral Barrage and Phantom Decoy on the other — and swapping between them mid-combo.',
      'It is a focused encounter rather than a full game world, made as a playable browser piece tied to the upcoming Duskward MMORPG. If you enjoy learning a boss’s patterns and optimizing a duel, the Easy/Hard split lets you start gentle and come back for the harder clear.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, the game was built with Three.js by Mohammed Ashraf and rebuilt with GPT-6.3 Astra to overhaul the combat, VFX, camera work, and music from his earlier boss-fight prototype.',
      ],
    },
    icon: 'hammer',
    gradient: 'amber',
  },
  {
    name: 'Keyboard Skies',
    slug: 'keyboard-skies',
    author: 'Kevin Ngo',
    handle: '@kevin_t_ngo',
    genre: 'Keyboard Platformer',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://kevintngo.github.io/keyboard-skies/',
    embeddable: true,
    description:
      'Sprint and leap as a goggled rabbit courier across 15 floating mechanical-keyboard courses against the clock.',
    howToPlay:
      'Move with WASD or the arrow keys, leap with Space, and hold Shift to slow down for tight landings; on mobile there is a touch joystick and Jump controls. Every stride raises your Speed level, so the longer you run the faster you go — reach each stage’s golden arch while dodging stacked chocolate blocks, rolling peppermint candies, swinging gears, and other hazards. Winnings can be spent in the Upgrades menu on Step power, Trails, and Auras.',
    about: [
      'Keyboard Skies is a bright 3D obstacle runner across giant floating mechanical keyboards suspended above fairytale clouds, starting in Pistachio pines and racing through themed courses like Lantern bay and Crystal gallery. The speed-ramp mechanic is the hook: running builds momentum, and Shift is your brake when a landing needs precision.',
      'Author Kevin Ngo also has Starglade, a browser MOBA, in this collection — a very different genre from this solo time-trial platformer. Keyboard Skies suits short sessions: pick a course, chase a cleaner run, and spend the winnings on upgrades between attempts.',
    ],
    howItWasMade: {
      text: [
        'According to its VibeGamer listing, Keyboard Skies is open-source and was created by Kevin Ngo using GPT-6.3 Astra and fal.',
      ],
    },
    icon: 'keyboard',
    gradient: 'cyan',
  },
  {
    name: 'Sunbreak Ultra',
    slug: 'sunbreak-ultra',
    author: 'jay-2fd',
    handle: '',
    genre: 'Run-and-Gun Shooter',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://sunbreak-arcade.jay-2fd.workers.dev/ultra/',
    embeddable: true,
    description:
      'A high-contrast run-and-gun arcade shooter across three stages, playable solo or in local two-player co-op.',
    howToPlay:
      'Run, leap, and fire in eight directions through each stage, locking your aim in place when you need to shoot at an angle without moving. Grab weapon capsules to switch between Spread, Beam, and Rapid fire, collect +1 Life drops, and save the screen-clearing Pulse shockwave for when enemy fire closes in. Play solo, share one keyboard in Two Players co-op, or use the built-in touch pads on mobile; the game shows its controls on screen when you start.',
    about: [
      'Sunbreak Ultra is a Contra-inspired side-scrolling run-and-gun with three stages — Sunset Bay, Night Express aboard a speeding armored freight train, and the lava-lit Ash Citadel — against armored troopers, hover drones, turrets, and three named bosses: Ironclaw, Tempest, and The Eclipse. A synthesized arcade soundtrack runs underneath the whole thing.',
      'Local two-player co-op on a shared keyboard is the standout feature here; plenty of Astra-wave games are solo-only, and this one is built to be played shoulder to shoulder. Expect old-school arcade difficulty rather than a gentle ramp.',
    ],
    icon: 'target',
    gradient: 'rose',
  },
  {
    name: '剑引星河',
    slug: 'jian-yin-xing-he',
    author: 'AI游戏大王',
    handle: '',
    genre: 'Xianxia Flying Action',
    tool: 'GPT-6.3 Astra',
    toolKey: 'astra63',
    section: 'astra',
    url: 'https://ai-game-king-98.rocky-star-8859.chatgpt.site/xinghe.html',
    embeddable: true,
    description:
      'Soar on a flying sword above a moonlit sea of clouds and pagodas in this Chinese xianxia action game.',
    howToPlay:
      'Move with WASD, chain sword combos with left-click, and flash-step with Shift. Hold Space to mount your flying sword and trace glowing bagua formations across the arena floor, then release Space to collapse the array in a shower of celestial blades and thunder. Press F to summon your Spirit Beast’s power. Note that the interface is in Simplified Chinese.',
    about: [
      '剑引星河 (Star River Sword) is a 3D xianxia action game set across the Five Heavenly Gates above a sea of clouds. Before combat you forge a pact with one of three Spirit Beasts — the Azure Dragon for vortex crowd control and healing, the Vermilion Bird for blazing area damage and a rebirth charge, or the White Tiger for lightning strikes and critical hits — then fight through trials, soar on your sword through spirit rings toward a giant moon, and face multi-stage bosses up to the Abyssal Dragon.',
      'The game’s interface is in Simplified Chinese, so non-Chinese readers will be navigating menus by feel, though the core combat inputs are standard WASD-and-mouse. It runs in desktop browsers and is a good pick if you want the Astra wave’s take on xianxia flying-sword fantasy rather than another Western-style arena.',
    ],
    icon: 'sword',
    gradient: 'violet',
    chineseUI: true,
  },
];

export function getGame(slug: string): AstraGame | undefined {
  return astraGames.find((g) => g.slug === slug);
}

export function getRelated(game: AstraGame, count = 3): AstraGame[] {
  const same = astraGames.filter((g) => g.section === game.section && g.slug !== game.slug);
  const other = astraGames.filter((g) => g.section !== game.section);
  return [...same, ...other].slice(0, count);
}
