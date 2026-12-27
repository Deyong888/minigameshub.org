// 头部英文分类页独有内容映射(Phase 3,2026-12-27)。
// 只覆盖映射后游戏数前 20 的分类;无映射分类保持模板通用文案 fallback。
// intro 中的 {{count}} 由模板以构建时 feed 实算的分类总数替换,不写死数字。
// 本地化分类页已 noindex,不消费本映射,渲染保持不变。

export interface CategoryFaqItem {
  q: string;
  a: string;
}

export interface CategoryRelatedLink {
  slug: string;
  label: string;
}

export interface CategoryCollectionLink {
  href: string;
  label: string;
  blurb: string;
}

export interface CategoryContent {
  intro: string[];
  faq: CategoryFaqItem[];
  related: CategoryRelatedLink[];
  collections: CategoryCollectionLink[];
}

export const categoryContent: Record<string, CategoryContent> = {
  "sports": {
    "intro": [
      "Sports games turn a familiar scoreline into something you can settle in a minute or two: sink the free throw, bend in the free kick, clear the table, or drop a golf ball somewhere near the flag. On this shelf of {{count}} games, basketball and football do most of the heavy lifting — hoop shooters, dunk contests and penalty-style challenges sit alongside golf, billiards and the odd flying-car stunt. Plenty of titles lean into ragdoll physics, so a perfectly timed jump can still end with your player tumbling across the court, which is often the funniest part.",
      "Most matches here are built around one readable gesture. On a phone that usually means a swipe or flick to shoot, a drag to set the angle and power, then release and watch the arc; with a mouse the same shots become click, pull back and let go, while fuller team games add arrow keys or WASD for movement. A little over half the category is landscape and a good share is portrait, so quick one-handed shooting games work well on a commute, and the wider court and pitch games suit a laptop or tablet. No kit, no booking a court — pick a sport, learn its one move, and chase a better score."
    ],
    "faq": [
      {
        "q": "Which sports games work best one-handed on a phone?",
        "a": "The portrait basketball and football shooters. They are usually built around a single swipe or flick, so you can line up a shot with your thumb and play a round standing on a train platform. Wider team games are easier in landscape with two hands."
      },
      {
        "q": "Can I play these sports games on a Chromebook?",
        "a": "Yes. They run in the browser with no download and no sign-up, and a mouse or trackpad handles drag-to-aim shots comfortably. Games that need movement typically use the arrow keys or WASD, which a Chromebook keyboard covers fine."
      },
      {
        "q": "Why do some players flop around like ragdolls?",
        "a": "That is deliberate physics comedy. Ragdoll sports games give your athlete loose, floppy limbs, so timing and momentum matter more than precise animation. A wild dunk or a mistimed volley sends everyone sprawling — it looks chaotic, but learning the timing is the skill."
      },
      {
        "q": "Are the sports games really free, with no account needed?",
        "a": "Yes. Every game in this category is free to play in your browser, with nothing to install and no registration before kick-off. Just open a title and start; if a game offers optional extras, the basic match is still playable without them."
      }
    ],
    "related": [
      {
        "slug": "ball",
        "label": "Ball games"
      },
      {
        "slug": "racing",
        "label": "Racing games"
      },
      {
        "slug": "fighting",
        "label": "Fighting games"
      },
      {
        "slug": "arcade",
        "label": "Arcade games"
      }
    ],
    "collections": [
      {
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games",
        "blurb": "A hand-picked set of 3D browser games built with Three.js, including a round of putting — no installs or plugins needed."
      }
    ]
  },
  "arcade": {
    "intro": [
      "Arcade games are the descendants of the coin-op cabinet: one simple rule, a score that keeps climbing, and the constant temptation of one more try. Dodge, bounce, blast, stack or sprint — the goal is obvious within seconds, and the challenge comes from speed, timing and not making that one silly mistake at a high score. This category holds {{count}} games in that spirit, from space-invader style shooters and endless runners to bouncing-ball oddities and cheerful little experiments that defy tidy labels.",
      "That variety shows in the shapes, too: portrait and landscape titles are split almost evenly, so there is plenty for a phone held upright as well as for a wider laptop screen. Controls stay deliberately light — tap to jump, swipe to change lane, arrow keys to steer, spacebar to fire — and most rounds last anywhere from thirty seconds to a few minutes. That makes arcade games the natural pick for a coffee break, a queue, or the last five minutes of lunch: no story to catch up on, no controls to memorise, just a high score with your name not yet on it."
    ],
    "faq": [
      {
        "q": "How long does a typical arcade game take?",
        "a": "Most rounds run from under a minute to a few minutes. Arcade games are designed for short bursts and instant restarts, so they fit a break or a bus ride; if you get hooked chasing a high score, the same game happily fills half an hour."
      },
      {
        "q": "Are arcade games good on a phone?",
        "a": "Very — roughly half of this category is portrait, made for one-thumb play with taps and swipes. Landscape titles still work on a phone, they just ask you to turn it sideways. Everything runs in the browser, so there is nothing to download first."
      },
      {
        "q": "What controls do arcade games use on a computer?",
        "a": "Usually the arrow keys or WASD to move, plus the spacebar or a mouse click to jump or fire. Most games show their keys on the start screen, and because the rules are simple, you will rarely need more than two or three buttons."
      },
      {
        "q": "Do I need to install anything or create an account?",
        "a": "No. These arcade games are free and play directly in your browser on a phone, tablet, Chromebook or computer — no downloads, no plug-ins and no registration. Click a game and you are playing within moments."
      }
    ],
    "related": [
      {
        "slug": "action",
        "label": "Action games"
      },
      {
        "slug": "casual",
        "label": "Casual games"
      },
      {
        "slug": "ball",
        "label": "Ball games"
      },
      {
        "slug": "fun",
        "label": "Fun games"
      }
    ],
    "collections": [
      {
        "href": "/astra-games",
        "label": "Astra games",
        "blurb": "A small collection of short, experimental games made with GPT-6.3 Astra — very much in the one-more-try arcade spirit."
      }
    ]
  },
  "adventure": {
    "intro": [
      "An adventure game gives you somewhere to go. That might be a string of levels to cross, a mine to dig deeper, a town to explore, or a road full of zombies between you and safety — the pleasure is in progressing, unlocking the next area and seeing what the game has been hiding. This category gathers {{count}} such journeys, and it is a broad shelf: samurai brawling and tank battles rub shoulders with idle clickers where your lumberjack or miner keeps working while you plan the next upgrade, plus driving escapes and animal escapades.",
      "Because these games reward settling in, most of them are landscape and happiest on a laptop, tablet or a phone turned sideways, where you can actually see the path ahead. Expect a mix of controls to match: WASD or arrow keys to move, the mouse to aim, click or interact, and on touch screens a virtual joystick or simple taps to direct your character. Sessions run longer than a quick arcade round — ten minutes might clear a few levels or fund your next big upgrade. If you like a sense of journey rather than a single score to beat, start here and pick a world."
    ],
    "faq": [
      {
        "q": "Do adventure games take longer to play than other categories?",
        "a": "Generally, yes. Adventure games are built around progressing through levels, areas or upgrades, so a satisfying session is often ten minutes or more rather than a single quick round. Idle and clicker adventures are the exception — you can dip in for a minute, spend your earnings and leave."
      },
      {
        "q": "Can I play adventure games on my phone?",
        "a": "Yes, and most of this category is landscape, so turn your phone sideways for the full view. Touch controls usually take the form of a virtual joystick, on-screen buttons or taps. Everything plays in the browser with no download and no account."
      },
      {
        "q": "What controls should I expect on a computer or Chromebook?",
        "a": "Movement is typically WASD or the arrow keys, with the mouse for aiming, clicking objects or choosing upgrades. Each game explains its own controls on its start screen, and none of them require installing anything — a Chromebook keyboard and trackpad are enough."
      },
      {
        "q": "Will my progress be saved between visits?",
        "a": "It depends on the individual game. Some browser adventures store progress locally in your browser, while others start fresh each visit, so check the game's own screen for a continue option. Using the same browser and device gives you the best chance of picking up where you left off."
      }
    ],
    "related": [
      {
        "slug": "action",
        "label": "Action games"
      },
      {
        "slug": "puzzle",
        "label": "Puzzle games"
      },
      {
        "slug": "monster",
        "label": "Monster games"
      },
      {
        "slug": "strategy",
        "label": "Strategy games"
      }
    ],
    "collections": [
      {
        "href": "/fable-5-2-games",
        "label": "Claude Fable 5.2 games",
        "blurb": "Free AI-made 3D games to explore in your browser, for when you want a small world rather than a single round."
      }
    ]
  },
  "shooter": {
    "intro": [
      "Shooter games are about aim under pressure: spot the target, line up the shot, and fire before it fires back. Within that simple loop this category of {{count}} games covers a lot of ground — first-person and third-person gunfights, stickman battles, tank duels, space shooters and wave-based last stands. The tone swings just as widely, from cartoonish stick figures and meme-flavoured skirmishes to military settings with prisons, counter-assaults and Second World War battlefields, so it is worth glancing at a title before you jump in.",
      "Most shooters here are landscape, which suits the wide field of view aiming demands, and a large share adapts to any screen shape. On a computer the classic setup rules: WASD to move, mouse to aim, click to shoot, often with keys to reload, jump or swap weapons. On a phone, expect twin virtual joysticks — one thumb to move, the other to aim and fire — which takes a round or two to feel natural. Rounds are usually short and restart fast, making shooters a good fit for quick, focused sessions where your reflexes, not a storyline, decide how far you get."
    ],
    "faq": [
      {
        "q": "Is a mouse essential for shooter games?",
        "a": "It helps. Mouse aiming is faster and steadier than a trackpad, especially in first-person games. On a Chromebook without a mouse, top-down, tank and wave shooters are more forgiving, since you aim in a direction rather than at a precise point. All of them run in the browser with no download."
      },
      {
        "q": "How do shooters work on a phone touchscreen?",
        "a": "Most use two virtual joysticks: your left thumb moves your character while your right thumb aims and fires. It feels clumsy for the first round or two, then clicks. Landscape titles give your thumbs the most room, and there is nothing to install or sign up for."
      },
      {
        "q": "Are all shooter games violent or realistic?",
        "a": "No — the range here is wide. Alongside military-themed games there are cartoon stickman shooters, space blasters and deliberately silly titles where the targets are anything but realistic. Check the thumbnail and title first, and pick the tone that suits you or whoever is playing."
      },
      {
        "q": "Are these shooter games free to play?",
        "a": "Yes. Every shooter in this category is free in your browser, with no downloads, plug-ins or registration. Open a game, read its controls on the start screen, and you can be in your first firefight in under a minute."
      }
    ],
    "related": [
      {
        "slug": "action",
        "label": "Action games"
      },
      {
        "slug": "fighting",
        "label": "Fighting games"
      },
      {
        "slug": "strategy",
        "label": "Strategy games"
      },
      {
        "slug": "arcade",
        "label": "Arcade games"
      }
    ],
    "collections": [
      {
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games",
        "blurb": "Browser-built 3D titles powered by Three.js, including a doodle-style shooter — free to play with no installs."
      }
    ]
  },
  "simulation": {
    "intro": [
      "Simulation games hand you a job, a business or a sandbox and ask: what would you do with it? Run a supermarket, drive a bus route, fix cars, staff a hospital, dispatch emergency calls, or build a prison and see whether anyone escapes. This category holds {{count}} games, and alongside those working-life sims sits a healthy streak of pure experimentation — ragdoll sandboxes and battle simulators where the point is to set up a scene, press play, and watch physics or two armies sort it out.",
      "The pace is the appeal. Where other categories chase scores, simulations reward tinkering: prices to set, shelves to stock, routes to learn, upgrades to save for. Many titles are landscape or adapt to any screen, and only a small share is portrait, because menus, dashboards and shop floors need room to breathe — a laptop, tablet or Chromebook shows them best, with mouse clicks for managing and WASD or arrow keys when you are driving. On a phone they still play in the browser, just expect smaller text. If you want a game that unfolds at your speed, with no timer shouting at you, this is your shelf."
    ],
    "faq": [
      {
        "q": "What is the difference between a tycoon sim and a sandbox sim?",
        "a": "A tycoon or management sim gives you a business to grow — earn money, upgrade your shop or hospital, and unlock more. A sandbox sim has no win condition: you arrange characters, vehicles or armies and experiment to see what happens. Both styles are well represented in this category."
      },
      {
        "q": "Are simulation games relaxing, or is there time pressure?",
        "a": "Mostly relaxing. Management sims let you pause, plan and upgrade at your own pace, and sandbox titles have no timer at all. A few, like emergency dispatch, add urgency on purpose — the title usually gives that away before you start."
      },
      {
        "q": "Can I play simulation games on a phone?",
        "a": "Yes, in the browser with no download or sign-up. Bear in mind that few sims here are portrait — most are landscape or flexible — and management screens carry a lot of small buttons and text, so a tablet or a phone turned sideways is far more comfortable."
      },
      {
        "q": "Do simulation games work well on a Chromebook?",
        "a": "They are arguably at their best there. A mouse or trackpad makes stocking shelves, placing buildings and working through menus easy, and driving sims use WASD or the arrow keys. Everything is free and runs in the browser, so there is nothing to install."
      }
    ],
    "related": [
      {
        "slug": "driving",
        "label": "Driving games"
      },
      {
        "slug": "strategy",
        "label": "Strategy games"
      },
      {
        "slug": "casual",
        "label": "Casual games"
      },
      {
        "slug": "animal",
        "label": "Animal games"
      }
    ],
    "collections": [
      {
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games",
        "blurb": "A curated set of 3D browser games built with Three.js — a good next stop if you like exploring simulated spaces."
      }
    ]
  },
  "casual": {
    "collections": [],
    "faq": [
      {
        "a": "Yes — that is exactly what most of them are built for. A typical round lasts a minute or two, and you can stop between levels or attempts without losing much. Merge and clicker-style titles are the exception: they reward longer, relaxed sessions, but you can still dip in briefly and pick up where the game left off in your browser.",
        "q": "I only have five minutes. Are casual games a good fit?"
      },
      {
        "a": "No. Nearly everything here runs on a tap, a swipe, a drag, or a mouse click. If a game needs anything more, it usually shows the gesture on screen during the first level. That simplicity is the point of the category: the challenge comes from timing and choices, not from remembering button combinations.",
        "q": "Do I need to learn complicated controls first?"
      },
      {
        "a": "Yes. Many titles in this category adapt to portrait and landscape screens alike, so they suit phones and tablets as well as Chromebooks and laptops. Everything runs free in your browser with no download and no registration — open a game, tap or click to start, and play.",
        "q": "Can I play casual games on my phone or a Chromebook?"
      },
      {
        "a": "Not at all. The controls are simple, but plenty of these games hide real depth: cutting a rope at the perfect moment, planning a merge chain several moves ahead, or shaving seconds off a short race. Beginners can enjoy them immediately, and experienced players can chase cleaner, faster, higher-scoring runs.",
        "q": "Are casual games only for beginners?"
      }
    ],
    "intro": [
      "Casual games are the ones you can understand in seconds and enjoy in a few spare minutes: tap, swipe, drag, or click, watch something satisfying happen, then decide whether to play one more round. There is no long tutorial to sit through and no complicated combo system to memorise. On MiniGamesHub this shelf holds {{count}} titles, and its mix reflects that pick-up-and-play spirit — rope-cutting puzzles such as Cut the Rope sit alongside merge games, light racers like Shoe Race, balloon-boosting timing challenges, and small physics toys where a single well-timed tap changes everything.",
      "Because so many of these games work in any screen orientation, casual is also one of the easiest categories to browse on a phone, tablet, or laptop without rotating your device or hunting for a keyboard. Most rounds are short, failure is usually gentle, and restarting takes a moment rather than a menu dive, which makes the category ideal for a coffee break, a bus ride, or winding down before bed. If you want a game that respects your time and still gives you a small puzzle, a streak to beat, or a collection to grow, start here and follow whatever catches your eye."
    ],
    "related": [
      {
        "label": "Puzzle games",
        "slug": "puzzle"
      },
      {
        "label": "Match-3 games",
        "slug": "match-3"
      },
      {
        "label": "2048 and merge games",
        "slug": "2048"
      },
      {
        "label": "Fun games",
        "slug": "fun"
      },
      {
        "label": "Arcade games",
        "slug": "arcade"
      }
    ]
  },
  "racing": {
    "collections": [
      {
        "blurb": "If you like the behind-the-wheel feel, browse our collection of browser games built with real-time 3D graphics.",
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games"
      }
    ],
    "faq": [
      {
        "a": "Arrow keys or WASD are the standard: up to accelerate, down to brake or reverse, left and right to steer or lean. Some games add a nitro or handbrake key, and bike trials often use the lean keys to balance in the air. Each game page shows its own controls, so check before the countdown ends.",
        "q": "What controls do racing games use on a keyboard?"
      },
      {
        "a": "Yes. On phones and tablets most titles switch to touch pedals and steering buttons, and turning your device sideways usually gives you the widest view of the track. Chromebooks work well with keyboard controls. All of it runs free in the browser — no download, no installation, and no account needed.",
        "q": "Can I race on my phone or Chromebook?"
      },
      {
        "a": "No. Alongside head-to-head racing you will find parking games judged on precision, demolition derbies where survival matters more than position, endless chases, and stunt levels scored on flips and clean landings. If pure lap times bore you, the trial and derby corners of this category are worth exploring.",
        "q": "Is every game here about finishing first?"
      },
      {
        "a": "Brake before the turn, not during it, and ease back onto the accelerator as the road straightens. On stunt and bike levels, small taps beat holding a key down: short inputs keep the vehicle balanced and stop small wobbles becoming flips. Most tracks are short, so replaying one course a few times teaches it quickly.",
        "q": "How do I get faster without crashing every corner?"
      }
    ],
    "intro": [
      "Speed is only half the story here. Yes, you will find straightforward circuit and street racing where the goal is to beat rivals to the finish line, but this category of {{count}} games also makes room for stunt courses, demolition derbies, parking challenges, hill climbs, and physics-heavy bike trials in the spirit of Moto X3M. Some tracks reward clean lines and early braking; others ask you to lean back over a jump, land on two wheels, or nudge a rival into the barriers without wrecking your own car first.",
      "Most racing games are designed for landscape screens, which suits the wide view you need to read corners and traffic ahead. On a keyboard that usually means arrow keys or WASD for steering, acceleration, and braking, sometimes with a separate key for nitro or handbrake; on touch screens the same inputs become on-screen pedals and steering buttons. Short races make the category easy to sample — one attempt rarely takes long — yet shaving a second off a lap or finally clearing a stunt level cleanly can keep you restarting far longer than planned."
    ],
    "related": [
      {
        "label": "Driving games",
        "slug": "driving"
      },
      {
        "label": "Simulation games",
        "slug": "simulation"
      },
      {
        "label": "Sports games",
        "slug": "sports"
      },
      {
        "label": "Arcade games",
        "slug": "arcade"
      }
    ]
  },
  "strategy": {
    "collections": [],
    "faq": [
      {
        "a": "Pick any tower defence title and follow its opening prompts: you usually place a few towers along the enemy path, start the wave, earn currency from defeated enemies, then spend it on new towers or upgrades. Put your first towers where the path bends, so enemies stay in range longer, and upgrade a good tower before scattering weak ones everywhere.",
        "q": "I have never played a tower defence game. Where do I start?"
      },
      {
        "a": "Generally neither. Most are played with mouse clicks or taps — selecting units, placing buildings, choosing upgrades — and many let you pause or slow down while you think. Real-time battle games ask for quicker decisions, but the skill being tested is planning, not button speed.",
        "q": "Do strategy games need fast reflexes or a keyboard?"
      },
      {
        "a": "Yes, and Chromebooks are especially comfortable because a mouse or trackpad makes placing towers and selecting units precise. On phones, turn the device sideways for the wider battlefield view most of these games are designed for. Everything is free, runs in the browser, and needs no download or sign-up.",
        "q": "Can I play strategy games on a phone or Chromebook?"
      },
      {
        "a": "Longer than most categories: a single tower defence map or battle can run ten minutes or more as waves escalate. If your time is short, look for smaller maps or battle simulators where one clash decides things quickly, and save the big campaigns for when you can settle in.",
        "q": "How long does a typical strategy game session last?"
      }
    ],
    "intro": [
      "Where other categories test your reflexes, strategy games test your judgement. The core loop is a decision made under pressure: where to place a tower before the next wave arrives, which unit to send first, when to spend resources and when to save them for the attack you know is coming. MiniGamesHub lists {{count}} strategy titles, and tower defence is the backbone of the shelf — castle walls, zombie fortresses, and stickman armies all need defending — with battle simulators and war games, from WW1 scenarios to Europe-wide campaigns, filling out the rest.",
      "A mouse or a fingertip does most of the work here: click to select, click to place, drag to position, then watch your plan meet the enemy. That slower input pace makes strategy a natural fit for a laptop or Chromebook, though landscape phone screens handle the wider battlefields well too. Sessions tend to run longer than an arcade round, and the satisfaction is different — not a split-second dodge, but the moment a defence you designed three waves ago holds exactly as intended. If you enjoy thinking two moves ahead, this is your category."
    ],
    "related": [
      {
        "label": "Board games",
        "slug": "board"
      },
      {
        "label": "Simulation games",
        "slug": "simulation"
      },
      {
        "label": "Adventure games",
        "slug": "adventure"
      },
      {
        "label": "Action games",
        "slug": "action"
      }
    ]
  },
  "action": {
    "collections": [
      {
        "blurb": "For action with real depth, explore our collection of 3D browser games rendered with Three.js.",
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games"
      }
    ],
    "faq": [
      {
        "a": "On a computer, WASD or the arrow keys move your character, space or the up key jumps, and the mouse or another key attacks — each game lists its exact layout before you start. On touch screens these become virtual buttons and joysticks. A real keyboard gives the most precise control for fast platforming.",
        "q": "What controls do action games usually use?"
      },
      {
        "a": "Yes, though landscape mode is strongly recommended: most action games are designed for a wide screen, and holding your phone sideways keeps the on-screen buttons away from the action. Everything plays free in the browser with no download and no registration, on phones, tablets, Chromebooks, and computers alike.",
        "q": "Can I play action games on my phone?"
      },
      {
        "a": "Completely. Action games are built around short attempts and quick retries, and learning a level's traps and enemy patterns is the skill itself. Watch what killed you, adjust your timing by a fraction, and try again — most players clear a stubborn section within a few attempts once the pattern clicks.",
        "q": "I keep dying in the same spot. Is that normal?"
      },
      {
        "a": "Action is the broad umbrella: platforming, parkour, arena combat, and run-and-gun levels where movement and survival drive the game. Arcade leans toward score-chasing and simple repeatable loops, while fighting focuses on one-on-one duels. If you want constant motion rather than a single opponent, start with action.",
        "q": "How is action different from arcade or fighting games?"
      }
    ],
    "intro": [
      "Action games run on adrenaline: jump the gap, dodge the trap, strike before the enemy does, and do it all again a heartbeat later. The pleasure is physical and immediate — movement, timing, and survival compressed into levels that rarely let you stand still. This category gathers {{count}} such titles on MiniGamesHub, ranging from parkour and platform challenges to arena brawls, run-and-gun robot battles, bomber-style maze fights, and stickman games where ragdoll physics turn every fall into slapstick.",
      "Unsurprisingly, the overwhelming majority are built for landscape screens, because a wide view is what lets you see the next platform, projectile, or opponent coming. A keyboard and mouse is the classic setup — WASD or arrow keys to move and jump, mouse or a dedicated key to attack — while touch versions map the same moves to on-screen buttons and joysticks. Expect to fail, retry, and improve in quick cycles; that loop is the genre working as intended. Come here when you want your hands busy and your reactions tested, not your patience."
    ],
    "related": [
      {
        "label": "Shooter games",
        "slug": "shooter"
      },
      {
        "label": "Fighting games",
        "slug": "fighting"
      },
      {
        "label": "Arcade games",
        "slug": "arcade"
      },
      {
        "label": "Adventure games",
        "slug": "adventure"
      }
    ]
  },
  "animal": {
    "collections": [],
    "faq": [
      {
        "a": "It depends on the creature. Virtual-pet games ask you to feed, groom, and play with an animal to keep it happy; clicker games grow your collection of cats or critters with every tap; rescue and puzzle games have you guiding animals to safety or solving small problems for them. A few are platformers where the animal is simply the hero.",
        "q": "What do you actually do in animal games?"
      },
      {
        "a": "Many are: the themes are gentle, the controls are simple taps and clicks, and there is usually no combat or time pressure. As with any category, it is worth a quick look at a specific game first, but this is one of the friendliest shelves on the site for a first gaming session.",
        "q": "Are animal games suitable for younger players?"
      },
      {
        "a": "Very well — a large share of this category is designed for portrait screens, so feeding a virtual cat or tapping through a clicker works one-handed on a phone, while platforming titles prefer landscape. On a computer or Chromebook the same actions map to mouse clicks. All games are free in the browser, with no download or account needed.",
        "q": "Do animal games work well on a phone?"
      },
      {
        "a": "You are well served: cat clickers, virtual cats to care for, and cute-cat puzzle and rescue games all feature in this category. Use the titles and thumbnails to spot the feline entries, and if you want more pet-care depth afterwards, the simulation category has further animal-keeping games.",
        "q": "I like cats specifically. Is there enough here for me?"
      }
    ],
    "intro": [
      "Not every game needs a villain. Animal games put creatures centre stage — cats to pamper, squirrels to feed, pets to rescue, bugs to bounce through a level — and the mood follows suit: gentler, cuter, and often funnier than the categories built around combat. MiniGamesHub's animal shelf holds {{count}} games, mixing virtual-pet and clicker titles like Cat Clicker and Lovely Virtual Cat with rescue puzzles, feeding challenges, and light platformers where your hero happens to have paws, wings, or antennae.",
      "That variety makes the category unusually flexible about screens, too: plenty of titles are designed for portrait phones, where tapping to feed, groom, or play with a pet feels natural one-handed, while the landscape games give platforming animals room to run. Controls stay simple throughout — taps, clicks, and short drags rather than keyboard combinations — so younger players and anyone after a low-stress break can join in without a learning curve. If your idea of a good session ends with a happy cat rather than a high score, you are in the right place."
    ],
    "related": [
      {
        "label": "Simulation games",
        "slug": "simulation"
      },
      {
        "label": "Casual games",
        "slug": "casual"
      },
      {
        "label": "Games for girls",
        "slug": "games-for-girls"
      },
      {
        "label": "Fun games",
        "slug": "fun"
      },
      {
        "label": "Puzzle games",
        "slug": "puzzle"
      }
    ]
  },
  "puzzle": {
    "collections": [],
    "faq": [
      {
        "a": "No. Every game in this category runs directly in your web browser, free of charge, with no download and no registration. Click a title, let it load, and you can start solving straight away.",
        "q": "Do I need to download anything or create an account to play these puzzle games?"
      },
      {
        "a": "Both work well here. This category mixes portrait, landscape and flexible layouts in roughly equal measure, and the controls are mostly tap-and-drag, so sorting, packing and merging puzzles feel natural with a fingertip. A larger screen can help with spot-the-difference games where small details matter.",
        "q": "Are puzzle games good on a phone, or are they better on a computer?"
      },
      {
        "a": "Most of these games let you retry a level as often as you like at no cost, and many include a hint or undo button — check the icons around the play area. If one puzzle is frustrating you, it is just as easy to back out and try a different style, from packing and sorting to merge and logic games.",
        "q": "What if I get stuck on a level?"
      },
      {
        "a": "Usually not in any punishing way. Puzzle games here are built around thinking rather than reflexes, so most let you take your time over each move. A few may score you on moves used or time taken, but that is about improving your result, not beating a countdown.",
        "q": "Are these games timed?"
      }
    ],
    "intro": [
      "Puzzle games reward a clear head rather than fast fingers. Each one hands you a small, self-contained problem — a van that must be packed so everything fits, guests who need the right seats, records to sort, planets to drop and merge, or a scene where a handful of details quietly differ from the original — and asks you to work out the arrangement that makes it click. There is usually no opponent and no clock breathing down your neck; the satisfaction comes from spotting the pattern, testing a move, and watching a messy board settle into order one decision at a time.",
      "This category holds {{count}} browser puzzle games, and it is one of the most evenly split collections on the site: portrait, landscape and flexible layouts all appear in similar numbers, so there is plenty that fits a phone held upright as well as a laptop screen. Almost everything here is played by tapping, clicking and dragging pieces into place with a mouse or a fingertip, which makes these titles easy to pick up on a Chromebook, tablet or phone with nothing to install. They suit short breaks, a commute, or a quiet ten minutes before bed — pick a thumbnail that looks like your kind of problem, press play, and start rearranging."
    ],
    "related": [
      {
        "label": "Match-3 games",
        "slug": "match-3"
      },
      {
        "label": "2048 games",
        "slug": "2048"
      },
      {
        "label": "Board games",
        "slug": "board"
      },
      {
        "label": "Casual games",
        "slug": "casual"
      }
    ]
  },
  "match-3": {
    "collections": [],
    "faq": [
      {
        "a": "You swap two adjacent tiles — by swiping on a touchscreen or dragging with a mouse — to form a horizontal or vertical line of three or more matching pieces. Matched pieces disappear, new ones fall in, and you keep going until you hit the level goal or run out of moves. Matching four or five at once usually creates a stronger special piece.",
        "q": "I have never played a match-3 game. How does it work?"
      },
      {
        "a": "Because most of them are built in portrait orientation: over half of this category is designed for a tall board, so the grid fills a phone screen and swaps are comfortable with one thumb. Landscape and flexible titles are here too if you prefer a tablet or laptop.",
        "q": "Why do so many of these games fit a phone screen so well?"
      },
      {
        "a": "They are free and there is no app to install. Each game loads in your browser on phone, tablet, Chromebook or computer, and you can start playing without registering an account.",
        "q": "Are the match-3 games here free, and do I need to install an app?"
      },
      {
        "a": "In match-3 you swap tiles on a grid to line up three or more of a kind. In merge games you combine two identical items into a bigger one, then merge those again. This category focuses on the swapping style, though a few titles blend in light merge or renovation themes around the board.",
        "q": "What is the difference between match-3 and merge games?"
      }
    ],
    "intro": [
      "Swap two neighbouring tiles, line up three or more of a kind, and watch them pop. That simple loop is the heart of every match-3 game, but the fun is in what happens next: new pieces tumble in from above, accidental matches chain into cascades, and lining up four or five at once usually creates a special piece that can clear a whole row, column or colour. Around that core, games dress the board in candy, gems, fruit, kittens or butterflies and set you a goal — reach a target score, clear the jelly, collect a certain number of one colour — within a limited number of moves.",
      "With {{count}} titles to browse, this category leans strongly portrait: more than half of these games are designed for a tall, phone-shaped board, which makes the category a natural fit for one-handed play on a mobile. On a computer the same swap works with a mouse drag or click, and on a Chromebook the trackpad does the job just as well. Rounds are short, the rules take seconds to learn, and there is always one more level asking whether you can clear it in fewer moves — ideal for a coffee break that quietly turns into three."
    ],
    "related": [
      {
        "label": "Puzzle games",
        "slug": "puzzle"
      },
      {
        "label": "Casual games",
        "slug": "casual"
      },
      {
        "label": "2048 games",
        "slug": "2048"
      },
      {
        "label": "Fun games",
        "slug": "fun"
      }
    ]
  },
  "board": {
    "collections": [
      {
        "blurb": "Enjoy the 3D chessboards here? Browse more browser games built in real-time 3D.",
        "href": "/three-js-3d-games",
        "label": "3D games collection"
      }
    ],
    "faq": [
      {
        "a": "Both options exist. Many titles here — chess and checkers especially — let you play solo against a computer opponent, while games labelled multiplayer are built for matches against other people. The title and description on each game page will tell you which kind you are opening.",
        "q": "Can I play these board games against the computer, or do I need a second player?"
      },
      {
        "a": "You do not need a MiniGamesHub account to start any game here; everything is free and plays in the browser with no registration. How opponents are matched or invited depends on the individual game, so follow the prompts on its start screen.",
        "q": "Do I need an account to play a multiplayer board game?"
      },
      {
        "a": "Yes — a browser chess game against the computer is a low-pressure way to learn how the pieces move, since you can restart a match whenever you like. Start on an easier setting if the game offers one, and mix in checkers or tic-tac-toe while the chess rules sink in.",
        "q": "I am new to chess. Is this a good place to start?"
      },
      {
        "a": "They will. This category mixes landscape, portrait and flexible layouts, and moving pieces is just tap-or-click, so a phone, tablet, Chromebook or desktop browser all handle them comfortably. Nothing needs to be downloaded or installed.",
        "q": "Will board games work on my phone or Chromebook?"
      }
    ],
    "intro": [
      "Some games never needed inventing twice. Chess, checkers, tic-tac-toe and battleship have survived for generations because a grid, a handful of pieces and a worthy opponent are enough — and this category gathers their digital versions in one place, alongside card-style board games, tile games in the mahjong family and solitaire variants. Play is turn-based: you study the position, commit to a move, and then live with what your opponent does about it. That slower rhythm makes board games as much about reading the other side — human or computer — as about the pieces themselves.",
      "The {{count}} games here split fairly evenly between landscape, portrait and flexible layouts, so a chessboard can fill a laptop screen while a quick tic-tac-toe match sits comfortably on a phone. Controls are as simple as the genre gets: click or tap a piece, then click or tap where it should go. Several titles are built for multiplayer matches while others pit you against the computer at your own pace, so check the title and description before you start. Everything runs free in the browser with no download and no sign-up, which makes this a good shelf for a thoughtful game over lunch or a rematch with a friend."
    ],
    "related": [
      {
        "label": "Card games",
        "slug": "card"
      },
      {
        "label": "Strategy games",
        "slug": "strategy"
      },
      {
        "label": "Mahjong games",
        "slug": "mahjong"
      },
      {
        "label": "Solitaire games",
        "slug": "solitaire"
      },
      {
        "label": "Puzzle games",
        "slug": "puzzle"
      }
    ]
  },
  "ball": {
    "collections": [
      {
        "blurb": "Rolling down a 3D slope is just the start — explore more real-time 3D games in the browser.",
        "href": "/three-js-3d-games",
        "label": "3D games collection"
      }
    ],
    "faq": [
      {
        "a": "It depends on the game, but touch and mouse come first here: swipe or drag to steer and aim, tap to bounce or shoot. Some rolling and block-breaker titles also support the arrow keys, and each game shows its controls on the start screen, so a quick glance before you begin is enough.",
        "q": "How do I control ball games — keyboard, mouse or touch?"
      },
      {
        "a": "Very. Most rounds last from a few seconds to a couple of minutes, and restarting after a fall or a missed shot is usually instant. That makes the category handy for a bus stop, a queue, or any spare minute — though beating your best run can stretch a session happily.",
        "q": "Are ball games good for short sessions?"
      },
      {
        "a": "Yes. A large share of this category is built in portrait orientation for phone screens, and every game runs free in the mobile browser with no download and no registration. Just open a title and play.",
        "q": "Can I play on my phone without downloading an app?"
      },
      {
        "a": "A mix: 3D rolling and slope games, block breakers, colour-switch bouncers, aiming and shooting games where the ball is your projectile, and physics puzzles about guiding a ball to a goal. If it rolls, bounces or ricochets, it probably lives in this category.",
        "q": "What kinds of ball games are included here?"
      }
    ],
    "intro": [
      "A ball, a slope, and gravity doing most of the talking. Games in this category are built on physics and timing: roll a sphere down a track without falling off the edge, bounce it through a colour gate at exactly the right moment, aim a shot and let the rebound do the damage, or keep a paddle moving so the ball never slips past. The rules are usually visible at a glance — reach the goal, break the blocks, land on the target — but the margin between a clean run and a wipeout is often a fraction of a second, which is exactly what makes one more try so tempting.",
      "There are {{count}} ball games to work through, and the collection skews portrait, so a large share are shaped for a phone screen and played with swipes, drags and taps: pull back to aim, slide to steer, release to shoot. On a computer the mouse handles the same jobs, and some rolling and breaker titles also accept the arrow keys, which suits a Chromebook keyboard. Rounds tend to be short and restart instantly, making this a strong category for quick sessions where you want action in your hands within seconds — no download, no account, just pick a ball and roll."
    ],
    "related": [
      {
        "label": "Arcade games",
        "slug": "arcade"
      },
      {
        "label": "Racing games",
        "slug": "racing"
      },
      {
        "label": "Sports games",
        "slug": "sports"
      },
      {
        "label": "Casual games",
        "slug": "casual"
      }
    ]
  },
  "monster": {
    "collections": [],
    "faq": [
      {
        "a": "It varies a lot. Many titles here feature cute, cartoonish creatures in bright adventures that younger players enjoy, while others use darker art and combat themes aimed at older players. Check the thumbnail and description on each game page — they are a reliable guide to the tone before you start.",
        "q": "Are monster games scary, or are they suitable for kids?"
      },
      {
        "a": "Because around three quarters of this category is built in landscape orientation. Adventures, battles and platformers need a wide view to show the ground ahead and enemies approaching, so rotating your phone or tablet gives you the full scene and room for on-screen controls.",
        "q": "Why do most monster games ask me to turn my phone sideways?"
      },
      {
        "a": "Both are covered. On a computer, many of these games use the keyboard to move and the mouse to aim or attack; on phones and tablets the same actions are usually handled by on-screen buttons and taps. Each game's start screen explains its controls, and everything plays free in the browser with nothing to install.",
        "q": "Do I need a keyboard to play, or will touch controls work?"
      },
      {
        "a": "Creature-collecting and battling games, platform adventures starring monster heroes, kingdom-defence and clash-style battles, and action games where monsters are the enemies to beat. It is a theme category rather than a single mechanic, so browsing a few thumbnails is the fastest way to find your flavour.",
        "q": "What sorts of monster games will I find here?"
      }
    ],
    "intro": [
      "Monsters make everything more interesting. In this category they are heroes, pets, enemies and occasionally the whole point of the game: you might collect and battle creature companions, guide a cute blob through a platforming adventure, defend a kingdom against waves of invaders, or take on something with far too many teeth in a side-scrolling fight. The tone swings widely — some titles are bright and silly, made for younger players, while others lean into spooky forests, alien worlds and comic-book combat — so the thumbnail usually tells you which kind of monster you are dealing with before you press play.",
      "This shelf holds {{count}} games, and unlike the phone-first categories it is dominated by landscape titles: roughly three quarters are built for a wide screen, which suits adventures and battles where you need to see what is coming from the side. On a computer that often means keyboard movement with mouse aiming or clicking, while on a phone or tablet you will usually get on-screen buttons — turning the device sideways is the way to play. All of it runs free in the browser with no download and no account, so whether you want a five-minute creature romp or a longer quest, you can start the moment a monster catches your eye."
    ],
    "related": [
      {
        "label": "Adventure games",
        "slug": "adventure"
      },
      {
        "label": "Action games",
        "slug": "action"
      },
      {
        "label": "Animal games",
        "slug": "animal"
      },
      {
        "label": "Fighting games",
        "slug": "fighting"
      },
      {
        "label": "Fun games",
        "slug": "fun"
      }
    ]
  },
  "fun": {
    "intro": [
      "Not every game needs a campaign, a ranking ladder, or a rulebook. This category is the shelf for short, silly, one-idea games: a single strange challenge, a physics joke that goes wrong, or a meme-flavoured duel you understand within seconds of pressing play. One moment you are timing a jump or steering a black hole into everything in sight; the next you are settling a food fight or escaping a trap-filled run. The pleasure comes from surprise and quick retries rather than mastery, so a round that collapses in a heap of ragdoll limbs is usually a reason to hit restart, not to quit.",
      "With {{count}} titles to browse, the mix here is deliberately unpredictable, and it splits almost evenly between portrait and landscape layouts, which makes it easy to find something that fits the screen in your hand. Most games ask for little more than taps, swipes, or mouse clicks, though a few add arrow keys or WASD for movement. That makes the category a natural pick for a coffee break, a bus ride, or passing the phone to a friend to see who survives longer. If you want a longer session with deeper systems, follow the related categories below; if you just want to laugh at something odd for two minutes, start here."
    ],
    "faq": [
      {
        "q": "What kinds of games are in the fun category?",
        "a": "Expect bite-size oddities rather than one genre: timing challenges, physics-based gags, quick duels, escape runs, and playful takes on familiar characters and memes. Each game usually revolves around a single simple rule that you can learn by playing."
      },
      {
        "q": "Do I need to download or sign up to play?",
        "a": "No. Every game here is free and runs directly in your web browser, with no download and no account required. Pick a title, press play, and you are in."
      },
      {
        "q": "Are these games good for short breaks?",
        "a": "Yes, that is their strength. Most rounds last only a minute or two, and restarting after a funny failure is instant, so they suit a quick pause between other things."
      },
      {
        "q": "Can I play on my phone or a Chromebook?",
        "a": "Yes. The category has a near-even mix of portrait and landscape games, so there are plenty of options that fit a phone screen, and everything also runs in a Chromebook browser using taps, clicks, or keys depending on the game."
      }
    ],
    "related": [
      {
        "slug": "casual",
        "label": "Casual games"
      },
      {
        "slug": "arcade",
        "label": "Arcade games"
      },
      {
        "slug": "monster",
        "label": "Monster games"
      },
      {
        "slug": "action",
        "label": "Action games"
      },
      {
        "slug": "puzzle",
        "label": "Puzzle games"
      }
    ],
    "collections": []
  },
  "fighting": {
    "intro": [
      "Distance, timing, and nerve decide a fight long before the final blow lands. Browser fighting games strip the genre down to that duel: two opponents, a small arena, and a handful of moves that reward reading your rival rather than memorising long command lists. On this page the flavour leans heavily toward stickman brawlers and street-fighting scraps, with sumo shoving matches, wobbly drunken-boxing physics, and knockback contests where pushing someone out of the ring matters as much as draining a health bar. Some entries fold in merge or battle-tactics twists, and a few pit your fighter against waves of zombies instead of a single rival.",
      "The {{count}} games here are mostly built for landscape screens, which suits wide arenas and side-on exchanges. On a keyboard you will typically move with WASD or the arrow keys and strike, block, or jump with a small set of action keys; on touch devices the same moves sit on on-screen buttons, so thumbs do the work instead. Fights are short and rematches are instant, making this a good category when you want a quick test of reflexes rather than a long adventure. Start with a simple one-on-one brawler to learn the rhythm, then try the physics-driven titles where balance and momentum can end a round in one ridiculous tumble."
    ],
    "faq": [
      {
        "q": "How do I control a fighting game here?",
        "a": "Most titles use WASD or the arrow keys to move and a few nearby keys to punch, kick, block, or jump. On phones and tablets, on-screen buttons replace the keyboard. Each game page shows its exact controls before you start."
      },
      {
        "q": "Are these fighting games free to play?",
        "a": "Yes. They are free, run in your browser with no download, and need no registration, so you can jump straight into a match and rematch as often as you like."
      },
      {
        "q": "What is the difference between the stickman brawlers and the physics fighters?",
        "a": "Stickman brawlers focus on combos, blocking, and wearing down an opponent's health. Physics fighters such as sumo or drunken-boxing games are about balance and momentum, where one well-timed shove can decide everything."
      },
      {
        "q": "Can I play fighting games on a Chromebook?",
        "a": "Yes. Because they run in the browser and rely on standard keyboard controls, these games work well on a Chromebook, and the mostly landscape layouts fill the screen nicely."
      }
    ],
    "related": [
      {
        "slug": "action",
        "label": "Action games"
      },
      {
        "slug": "arcade",
        "label": "Arcade games"
      },
      {
        "slug": "monster",
        "label": "Monster games"
      },
      {
        "slug": "sports",
        "label": "Sports games"
      }
    ],
    "collections": [
      {
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games",
        "blurb": "Several fighters here use 3D arenas; explore more browser games built with real-time 3D graphics."
      }
    ]
  },
  "games-for-girls": {
    "intro": [
      "The name is a traditional shelf label, but the games themselves are for anyone who enjoys dressing up characters, caring for pets and babies, cooking something cute, or solving gentle puzzles at an unhurried pace. Expect party and ballerina outfits to style, everyday adventures with characters like Baby Hazel, pretend doctor and makeover mini-games, and small cooking or decorating tasks where there is no wrong answer, only the look or result you like best. The appeal is creative and cosy rather than competitive: you set the scene, choose the colours, and finish a little story.",
      "This category holds {{count}} games, and most are laid out in landscape, which gives dress-up and care scenes room to spread out on a tablet or laptop screen, with a smaller set that adapts to portrait phones. Controls stay simple throughout: click or tap to select, drag items into place, and follow friendly on-screen prompts when a task has steps. Because sessions are short, forgiving, and free of harsh timers, these games suit younger players, relaxed breaks, and anyone who prefers making something pretty over chasing a high score. If a particular theme catches your eye, the dress-up and animal categories nearby go deeper in that direction."
    ],
    "faq": [
      {
        "q": "Who are these games for?",
        "a": "Anyone who enjoys them. Despite the category name, dress-up, pet care, cooking, and gentle puzzle games are open to every player, whatever their age or gender."
      },
      {
        "q": "What will I actually do in these games?",
        "a": "Typical activities include choosing outfits and hairstyles, looking after a baby or a pet through a daily routine, preparing simple food, decorating, and completing light puzzles or pretend-care tasks by tapping and dragging items."
      },
      {
        "q": "Are the games free and safe to start without an account?",
        "a": "Yes. They are free to play in the browser with no downloads and no registration, so a game can be opened and played straight away."
      },
      {
        "q": "Do they work on tablets and phones?",
        "a": "Yes. Most titles use a landscape layout that suits tablets and laptops, and tap-and-drag controls work naturally on touchscreens; a number also adapt to portrait phone screens."
      }
    ],
    "related": [
      {
        "slug": "dress-up",
        "label": "Dress-up games"
      },
      {
        "slug": "casual",
        "label": "Casual games"
      },
      {
        "slug": "animal",
        "label": "Animal games"
      },
      {
        "slug": "puzzle",
        "label": "Puzzle games"
      },
      {
        "slug": "match-3",
        "label": "Match-3 games"
      }
    ],
    "collections": []
  },
  "2048": {
    "intro": [
      "Slide, merge, double, repeat: 2048 begins with a tidy grid and a simple promise, that two matching tiles combine into one worth twice as much. The tension arrives quietly. Every swipe fills the board a little more, and soon you are protecting your largest tile in a corner, keeping rows in descending order, and hoping the next random tile lands somewhere harmless. Reaching the 2048 tile is the headline goal, but the real game is board management, planning two or three moves ahead so a careless slide does not strand a small tile between giants.",
      "The {{count}} games gathered here show how far that one idea can stretch. Alongside classic grid puzzles you will find cubes that merge in 3D, a snake that grows by swallowing numbers, falling fruit that combines on contact, and even solitaire-flavoured twists on the formula. Most titles use portrait or flexible layouts, so they sit comfortably on a phone held in one hand, and controls are as simple as swiping or pressing the arrow keys. A run can fill a spare minute or stretch into a long, meditative session, which makes this category equally good for a quick brain-teaser and for settling in to beat your own best tile."
    ],
    "faq": [
      {
        "q": "How do you play 2048?",
        "a": "Swipe or use the arrow keys to slide every tile in one direction. When two tiles with the same number collide they merge into a single tile worth double. Keep merging to build bigger tiles, and try not to fill the board with no moves left."
      },
      {
        "q": "What strategy helps reach the 2048 tile?",
        "a": "Pick a corner for your largest tile and keep it there, build rows in descending order toward that corner, and avoid sliding in the direction that would pull your big tile out of place. Planning a few moves ahead matters more than speed."
      },
      {
        "q": "Are all the games here the classic grid version?",
        "a": "No. The category also includes merge variants with cubes, snakes, falling fruit, and other twists, so you can try the same doubling idea in different shapes once the classic board feels familiar."
      },
      {
        "q": "Can I play 2048 on my phone for free?",
        "a": "Yes. These games are free, need no download or registration, and mostly use portrait or flexible layouts with swipe controls that suit phones, while arrow keys work on laptops and Chromebooks."
      }
    ],
    "related": [
      {
        "slug": "puzzle",
        "label": "Puzzle games"
      },
      {
        "slug": "match-3",
        "label": "Match-3 games"
      },
      {
        "slug": "casual",
        "label": "Casual games"
      },
      {
        "slug": "board",
        "label": "Board games"
      }
    ],
    "collections": []
  },
  "driving": {
    "intro": [
      "Racing is about beating the clock; driving is about everything else that happens behind the wheel. This category covers parking in tight bays without scraping the paint, threading through traffic, chasing or escaping other cars, launching off stunt ramps, and settling into simulator-style cruising where smooth steering matters more than speed. Motorbikes join the cars in places, and a few entries lean into arcade chaos, but the shared skill is judgement: knowing when to brake, how much lock to apply, and whether that gap is really wide enough.",
      "Among the {{count}} titles here, landscape layouts dominate, giving you the wide view of the road ahead that driving demands, while many games adapt to different screen shapes. On a keyboard, WASD or the arrow keys usually handle acceleration, braking, and steering, sometimes with a handbrake key for tight turns; on touchscreens, on-screen pedals and steering buttons take over. Sessions range from a two-minute parking challenge to longer free-driving runs, so the category fits both a quick test of precision and a relaxed spin. If pure speed is what you are after, the racing category next door focuses on lap times and finishing positions."
    ],
    "faq": [
      {
        "q": "How is driving different from racing here?",
        "a": "Racing games centre on speed, lap times, and finishing ahead of rivals. Driving games are broader: parking challenges, traffic driving, stunt courses, chases, and simulators where control and judgement matter as much as pace."
      },
      {
        "q": "What controls do driving games use?",
        "a": "Typically WASD or the arrow keys accelerate, brake, and steer, with an extra key for the handbrake in some titles. On phones and tablets you will find on-screen pedals and steering buttons instead."
      },
      {
        "q": "Are these driving games free with no download?",
        "a": "Yes. Every title plays free in your browser, with no download and no account needed, whether it is a quick parking test or a longer simulator session."
      },
      {
        "q": "Can I play driving games on a Chromebook or phone?",
        "a": "Yes. Keyboard controls suit a Chromebook well, and most games use landscape layouts that fit phone screens turned sideways, with touch controls for steering and pedals."
      }
    ],
    "related": [
      {
        "slug": "racing",
        "label": "Racing games"
      },
      {
        "slug": "simulation",
        "label": "Simulation games"
      },
      {
        "slug": "arcade",
        "label": "Arcade games"
      },
      {
        "slug": "sports",
        "label": "Sports games"
      },
      {
        "slug": "action",
        "label": "Action games"
      }
    ],
    "collections": [
      {
        "href": "/three-js-3d-games",
        "label": "Three.js 3D games",
        "blurb": "Driving and simulator titles lean on 3D roads and cockpits; see more real-time 3D games you can play in the browser."
      }
    ]
  }
};

export const getCategoryContent = (slug: string): CategoryContent | undefined => categoryContent[slug];
