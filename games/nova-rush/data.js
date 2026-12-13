// Static catalogs for Nova Rush: runners, outfits, boards, skins, trails, moves, themes and the mod menu.

export const CHEAT_CODE = "supernova";

export const CHARS = [
  { id: "nova", name: "Nova", desc: "Ability: every coin counts double", cost: 0, pal: { skin: "#f1c27d", top: "#ff3d7f", bottom: "#2b2d6e", shoe: "#ffffff", hair: "#ffcc33", accent: "#29e0ff" } },
  { id: "blaze", name: "Blaze", desc: "Ability: power-ups last 50% longer", cost: 1500, pal: { skin: "#c68642", top: "#ff6a00", bottom: "#3a1a0a", shoe: "#222222", hair: "#d62828", accent: "#ffd166" } },
  { id: "volt", name: "Volt", desc: "Ability: built-in double jump", cost: 2500, pal: { skin: "#ffdbac", top: "#ffe600", bottom: "#1d1d1d", shoe: "#00e5ff", hair: "#1d1d1d", accent: "#00e5ff" } },
  { id: "mira", name: "Mira", desc: "Ability: small magnet aura", cost: 4000, pal: { skin: "#8d5524", top: "#7b2cff", bottom: "#e0e0ff", shoe: "#ff71ce", hair: "#2a0b45", accent: "#05ffa1" } },
  { id: "tank", name: "Bolt", desc: "Ability: shrugs off one crash per run", cost: 6000, pal: { skin: "#e0ac69", top: "#3c6e47", bottom: "#4a4a4a", shoe: "#8b5a2b", hair: "#3b2a1a", accent: "#f4a261" } },
  { id: "zip", name: "Zip", desc: "Ability: dash recharges fast, +10% speed", cost: 8000, pal: { skin: "#f9d5b5", top: "#00c2a8", bottom: "#ffffff", shoe: "#ff3d7f", hair: "#ff9de2", accent: "#ffffff" } },
];

export const OUTFITS = [
  { id: "street", name: "Street", desc: "The runner's own colors", cost: 0 },
  { id: "track", name: "Tracksuit", desc: "Fresh stripes", cost: 800, top: "#1e88e5", bottom: "#1e88e5", accent: "#ffffff" },
  { id: "midnight", name: "Midnight", desc: "All black everything", cost: 1500, top: "#141414", bottom: "#0a0a0a", accent: "#ff3d7f" },
  { id: "gold", name: "Gold Rush", desc: "Shiny and loud", cost: 3000, top: "#ffcc33", bottom: "#b8860b", accent: "#ffffff" },
  { id: "camo", name: "Camo", desc: "Blend into the yard", cost: 2000, top: "#556b2f", bottom: "#6b4f2f", accent: "#a3b18a" },
  { id: "arctic", name: "Arctic", desc: "Ice-white puffer", cost: 2500, top: "#e8f4ff", bottom: "#9fc5e8", accent: "#29e0ff" },
];

export const BOARDS = [
  { id: "classic", name: "Starter", desc: "No frills", cost: 0, deck: "#ff3d7f", stripe: "#ffffff", glow: "#29e0ff" },
  { id: "bouncer", name: "Bouncer", desc: "Ability: super jumps", cost: 1200, deck: "#05ffa1", stripe: "#0a3d2a", glow: "#05ffa1" },
  { id: "turbo", name: "Turbo", desc: "Ability: +25% speed & score", cost: 2000, deck: "#ff6a00", stripe: "#ffe600", glow: "#ff3300" },
  { id: "magnetar", name: "Magnetar", desc: "Ability: coin magnet", cost: 2500, deck: "#7b2cff", stripe: "#ff71ce", glow: "#b967ff" },
  { id: "phantom", name: "Phantom", desc: "Ability: phase through obstacles", cost: 4000, deck: "#222233", stripe: "#9aa0ff", glow: "#ffffff" },
  { id: "glider", name: "Glider", desc: "Ability: floaty slow falls", cost: 3000, deck: "#29e0ff", stripe: "#ffffff", glow: "#a0f0ff" },
  { id: "coinrush", name: "Coin Rush", desc: "Ability: coins worth 3x", cost: 5000, deck: "#ffcc33", stripe: "#b8860b", glow: "#fff3a0" },
];

export const SKINS = [
  { id: "none", name: "Standard", desc: "Clean matte finish", cost: 0, sw: "linear-gradient(135deg,#888,#ccc)" },
  { id: "neon", name: "Neon", desc: "Glows in the dark", cost: 10, keys: true, sw: "linear-gradient(135deg,#ff3d7f,#29e0ff)" },
  { id: "chrome", name: "Chrome", desc: "Mirror polished", cost: 15, keys: true, sw: "linear-gradient(135deg,#fff,#777 50%,#eee)" },
  { id: "glitch", name: "Glitch", desc: "Corrupted signal", cost: 20, keys: true, sw: "repeating-linear-gradient(90deg,#0f0 0 6px,#f0f 6px 12px,#000 12px 16px)" },
  { id: "anime", name: "Cel-shade", desc: "Hand-inked toon look", cost: 12, keys: true, sw: "linear-gradient(135deg,#fff 0 40%,#ffb3d1 40% 70%,#222 70%)" },
  { id: "graffiti", name: "Graffiti", desc: "Spray-painted tags", cost: 8, keys: true, sw: "radial-gradient(circle at 30% 30%,#ff0 0 15%,transparent 16%),radial-gradient(circle at 70% 60%,#f0f 0 20%,transparent 21%),#29e0ff" },
];

export const TRAILS = [
  { id: "none", name: "No trail", desc: "Keep it subtle", cost: 0, sw: "#333" },
  { id: "fire", name: "Fire", desc: "Leave the yard burning", cost: 1500, sw: "linear-gradient(0deg,#ff3300,#ffcc00)" },
  { id: "neon", name: "Neon", desc: "Pink and cyan streaks", cost: 1500, sw: "linear-gradient(90deg,#ff3d7f,#29e0ff)" },
  { id: "rainbow", name: "Rainbow", desc: "Every color at once", cost: 2500, sw: "linear-gradient(90deg,red,orange,yellow,lime,cyan,blue,violet)" },
  { id: "lightning", name: "Lightning", desc: "Crackling bolts", cost: 3500, sw: "linear-gradient(135deg,#0a1a4a,#9ad0ff 50%,#fff)" },
];

export const ANIMS = [
  { id: "run:classic", name: "Classic run", desc: "Run style", cost: 0 },
  { id: "run:sprinter", name: "Sprinter", desc: "Run style", cost: 600 },
  { id: "run:robot", name: "Robot", desc: "Run style", cost: 900 },
  { id: "run:bounce", name: "Bouncy", desc: "Run style", cost: 900 },
  { id: "jump:tuck", name: "Tuck jump", desc: "Jump style", cost: 0 },
  { id: "jump:flip", name: "Front flip", desc: "Jump style", cost: 1200 },
  { id: "jump:spin", name: "360 spin", desc: "Jump style", cost: 1200 },
  { id: "jump:star", name: "Star jump", desc: "Jump style", cost: 700 },
  { id: "slide:knee", name: "Knee slide", desc: "Slide style", cost: 0 },
  { id: "slide:roll", name: "Barrel roll", desc: "Slide style", cost: 1000 },
  { id: "slide:break", name: "Breakdance", desc: "Slide style", cost: 1400 },
];

export const THEMES = {
  city: { name: "City", top: "#4a9ef5", bot: "#d4ecff", ntop: "#040818", nbot: "#1b2a5a", fog: "#bcd9f5", nfog: "#0d1533", gravel: "#6d655c", side: "#5d6b4e", wall: "#9a9a9a", bld: ["#b5563f", "#c98b5b", "#8f9bab", "#d9c7a3", "#6f7f8f"], win: "#ffe7a0", sun: "#fff3c4", decor: "lamps" },
  cyberpunk: { name: "Cyberpunk", top: "#1b0633", bot: "#ff2a6d", ntop: "#07010f", nbot: "#5a0b4d", fog: "#3a0d4f", nfog: "#14031f", gravel: "#211a2b", side: "#120c1c", wall: "#2b2338", bld: ["#1c1630", "#271a3d", "#161d33", "#2d1a2a"], win: "#00f0ff", win2: "#ff2a6d", sun: "#ff2a6d", glow: true, decor: "signs", tall: true },
  tokyo: { name: "Neon Tokyo", top: "#120428", bot: "#ff6ec7", ntop: "#05010d", nbot: "#4a0a3c", fog: "#4a1550", nfog: "#1a0520", gravel: "#2a2430", side: "#1d1a22", wall: "#3a3442", bld: ["#2a2235", "#382a3a", "#22303a", "#3a2a2a"], win: "#ff9de2", win2: "#7af7ff", sun: "#ffd1f0", glow: true, decor: "lanterns", tall: true },
  desert: { name: "Desert", top: "#f29a4a", bot: "#ffe9c2", ntop: "#140b24", nbot: "#5a2f3a", fog: "#f5d2a0", nfog: "#2a1a2a", gravel: "#c49a6c", side: "#d9b27a", wall: "#c9a274", bld: ["#c98c5a", "#d9a066", "#b9774a", "#e3b98a"], win: "#ffcf7a", sun: "#fff0b0", decor: "cactus", low: true },
  snow: { name: "Snow", top: "#8fb4e0", bot: "#eef4fb", ntop: "#0a1428", nbot: "#2a3f66", fog: "#e6eef7", nfog: "#1a2640", gravel: "#c9d3de", side: "#f4f8fc", wall: "#dfe7ef", bld: ["#6d7f99", "#8b6f5e", "#a14b45", "#5c6f63"], win: "#ffd27a", sun: "#ffffff", decor: "snowcaps", weather: "snow" },
  halloween: { name: "Halloween", top: "#1b0b2e", bot: "#ff7b1c", ntop: "#080312", nbot: "#4a1a0a", fog: "#4a2a3a", nfog: "#1a0a14", gravel: "#3a2c22", side: "#2a1d18", wall: "#4a3a33", bld: ["#2b1b2e", "#3a2233", "#1f1a26", "#33261f"], win: "#ff8a1c", win2: "#9dff4a", sun: "#ffb347", glow: true, decor: "pumpkins" },
  vaporwave: { name: "Vaporwave", top: "#2b0f54", bot: "#ff71ce", ntop: "#12002a", nbot: "#7a1a8a", fog: "#a04ab0", nfog: "#3a0a4a", gravel: "#1a0b2e", side: "grid", wall: "#b967ff", bld: ["#01cdfe", "#ff71ce", "#b967ff", "#05ffa1", "#fffb96"], win: "#ffffff", win2: "#01cdfe", sun: "#ffb35a", glow: true, decor: "lamps", bigSun: true },
};

export const WEATHERS = [
  ["clear", "Clear"],
  ["rain", "Rain"],
  ["snow", "Snow"],
  ["fog", "Fog"],
  ["storm", "Lightning storm"],
];

// Default values for every mod. Anything not in COSMETIC marks a run as "modded".
export const MOD_DEFAULTS = {
  infCoins: false, infKeys: false, autoCollect: false, permMagnet: false, coin10x: false, randKeys: false,
  god: false, ghost: false, noCollide: false, hoverAlways: false, hoverUnbreak: false,
  doubleJump: false, infJump: false, infSlide: false, jumpPower: 1, gravityOn: true, gravity: 1,
  slowmo: false, timeScale: 0.5, boost: false, boostAmt: 1.6, speedSet: 0, multSet: 1,
  freezeTrains: false, freezeObs: false,
  autoDodge: false, autoRun: false, laneAssist: false,
  infJetpack: false, infMagnet: false, infShield: false, infMulti: false, infBoots: false, stackPU: false,
  unlockChars: false, unlockBoards: false, unlockOutfits: false, unlockCosmetics: false,
  fov: 68, tilt: 0, shake: 1, zoom: 1, cinematic: false,
  theme: "city", randTheme: false, weather: "clear", weatherCycle: false, night: false,
  hitboxes: false, pauseOnMenu: true,
  charAbility: false, boardAbility: false, wallRun: false, dash: false, combo: false, missionMult: 0,
};

export const COSMETIC = new Set([
  "infCoins", "unlockChars", "unlockBoards", "unlockOutfits", "unlockCosmetics",
  "fov", "tilt", "shake", "zoom", "cinematic", "theme", "randTheme", "weather", "weatherCycle", "night",
  "hitboxes", "pauseOnMenu", "timeScale", "boostAmt",
]);

const themeOpts = Object.entries(THEMES).map(([k, v]) => [k, v.name]);
const T = (id, label, desc) => ({ type: "toggle", id, label, desc });
const R = (id, label, desc, min, max, step) => ({ type: "range", id, label, desc, min, max, step });
const S = (id, label, desc, options) => ({ type: "select", id, label, desc, options });

// Buttons reference action names that game.js implements.
export const MOD_TABS = [
  { name: "Economy", items: [
    T("infCoins", "Infinite coins", "Buy anything in the Locker for free"),
    T("infKeys", "Infinite keys", "Free revives and key-priced skins"),
    T("autoCollect", "Auto-collect coins", "Every coin ahead flies straight to you"),
    T("permMagnet", "Permanent magnet", "Magnet aura that never wears off"),
    T("coin10x", "10x coin spawns", "Coins packed into every lane"),
    T("randKeys", "Random key spawns", "Keys scattered all over the track"),
  ] },
  { name: "Survival", items: [
    T("god", "God mode", "Smash through anything, no crashes"),
    T("ghost", "Ghost mode", "Walk straight through obstacles"),
    T("hoverAlways", "Hoverboard always on", "Board never runs out"),
    T("hoverUnbreak", "Unbreakable hoverboard", "Crashes don't break the board"),
    T("freezeTrains", "Freeze trains", "Moving trains stop dead"),
    T("freezeObs", "Freeze obstacles", "No new obstacles spawn; existing ones ice over"),
    T("autoDodge", "Auto-dodge", "Snaps you to a safe lane, jumps and slides for you"),
    T("autoRun", "Auto-run (autopilot)", "Plays the run for you and chases coins"),
  ] },
  { name: "Movement", items: [
    T("doubleJump", "Double jump", "One extra jump in mid-air"),
    T("infJump", "Infinite jump", "Jump again and again in the air"),
    T("infSlide", "Infinite slide", "Slide until you jump"),
    R("jumpPower", "Jump power", "Jump height multiplier", 0.5, 3, 0.05),
    T("laneAssist", "Lane-assist snapping", "Instant, snappy lane changes"),
    T("slowmo", "Slow-motion", "Bullet time"),
    R("timeScale", "Slow-mo amount", "Game speed while slow-mo is on", 0.1, 1, 0.05),
    T("boost", "Speed boost (B)", "Manual speed boost toggle"),
    R("boostAmt", "Boost strength", "Speed multiplier while boosting", 1.1, 3, 0.1),
  ] },
  { name: "Power-ups", items: [
    T("infJetpack", "Infinite jetpack", "Fly forever"),
    T("infMagnet", "Infinite magnet", "Magnet power-up never ends"),
    T("infShield", "Infinite shield", "Shield bubble never pops"),
    T("infMulti", "Infinite score multiplier", "2x power-up stays on"),
    T("infBoots", "Infinite spring boots", "Super jumps forever"),
    T("stackPU", "Stackable power-ups", "Pickups add time and multipliers stack"),
    { type: "buttons", label: "Give power-up now", buttons: [["Magnet", "give:magnet"], ["Jetpack", "give:jetpack"], ["Shield", "give:shield"], ["2x Multi", "give:multi"], ["Spring boots", "give:boots"], ["+10 boards", "give:boards"]] },
    { type: "buttons", label: "Spawn pickup ahead", buttons: [["Magnet", "spawnpu:magnet"], ["Jetpack", "spawnpu:jetpack"], ["Shield", "spawnpu:shield"], ["2x Multi", "spawnpu:multi"], ["Boots", "spawnpu:boots"]] },
  ] },
  { name: "Unlocks", items: [
    T("unlockChars", "Unlock all runners", "Every runner in the Locker"),
    T("unlockBoards", "Unlock all boards", "Every hoverboard design"),
    T("unlockOutfits", "Unlock all outfits", "Every outfit"),
    T("unlockCosmetics", "Unlock all skins, trails & moves", "Every cosmetic"),
  ] },
  { name: "Style", items: [
    { type: "sel", key: "char", label: "Runner", list: "CHARS" },
    { type: "sel", key: "outfit", label: "Outfit", list: "OUTFITS" },
    { type: "sel", key: "skin", label: "Skin", list: "SKINS" },
    { type: "sel", key: "board", label: "Hoverboard", list: "BOARDS" },
    { type: "sel", key: "trail", label: "Trail", list: "TRAILS" },
    { type: "sel", key: "run", label: "Run animation", list: "ANIMS", prefix: "run" },
    { type: "sel", key: "jump", label: "Jump animation", list: "ANIMS", prefix: "jump" },
    { type: "sel", key: "slide", label: "Slide animation", list: "ANIMS", prefix: "slide" },
  ] },
  { name: "Camera", items: [
    R("fov", "Field of view", "Wider or tighter", 40, 120, 1),
    R("tilt", "Camera tilt", "Dutch angle in degrees", -30, 30, 1),
    R("shake", "Shake intensity", "0 turns shake off", 0, 4, 0.1),
    R("zoom", "Zoom", "Lower = closer", 0.5, 2.5, 0.05),
    T("cinematic", "Cinematic mode", "Orbiting camera, letterbox, no HUD"),
    { type: "setting", id: "swipe", label: "Swipe sensitivity", desc: "Higher = shorter swipes", min: 0, max: 100, step: 1 },
  ] },
  { name: "World", items: [
    S("theme", "Map theme", "Switch instantly", themeOpts),
    T("randTheme", "Random map themes", "New theme every 500m"),
    S("weather", "Weather", "Rain, snow, fog, lightning", WEATHERS),
    T("weatherCycle", "Weather cycles", "Weather changes every 25 seconds"),
    T("night", "Night time", "Day / night toggle"),
  ] },
  { name: "Debug", items: [
    { type: "buttons", label: "Spawn", buttons: [["Hurdle", "spawn:hurdle"], ["Overhead bar", "spawn:bar"], ["Barrier", "spawn:wall"], ["Train", "spawn:train"], ["Moving train", "spawn:mtrain"], ["Ramp train", "spawn:rtrain"], ["Coins", "spawn:coins"], ["Keys", "spawn:keys"], ["Clear track", "spawn:clear"]] },
    { type: "buttons", label: "Teleport lane", buttons: [["Left", "tp:0"], ["Middle", "tp:1"], ["Right", "tp:2"]] },
    R("speedSet", "Set speed", "0 = normal ramp-up", 0, 90, 1),
    R("multSet", "Set multiplier", "Extra score multiplier", 1, 100, 1),
    { type: "num", label: "Set score", action: "setScore" },
    T("noCollide", "Collisions off", "Disable all crash checks"),
    T("gravityOn", "Gravity", "Off = floaty moon gravity"),
    R("gravity", "Gravity strength", "Multiplier", 0.2, 3, 0.05),
    T("hitboxes", "Show hitboxes", "Draw collision boxes"),
    T("pauseOnMenu", "Pause while menu open", "Freeze the run while this panel is open"),
  ] },
  { name: "Advanced", items: [
    T("boardAbility", "Hoverboard abilities", "Each board's special power while riding"),
    T("charAbility", "Runner abilities", "Each runner's special power"),
    T("wallRun", "Wall-running", "Steer into the side wall from an outer lane"),
    T("dash", "Dash (Shift / E)", "Invincible burst forward"),
    T("combo", "Combo system", "Chain coins and near-misses for bonus score"),
    R("missionMult", "Mission multiplier", "Override the mission multiplier (0 = earned)", 0, 100, 1),
  ] },
];
