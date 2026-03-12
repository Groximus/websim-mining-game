// --- Game Configuration ---
const PICKAXES = {
    wood: { id: 'wood', name: 'Wooden Pickaxe', dur: 30, power: 1, cost: 0, image: 'pickaxe.png' },
    stone: { id: 'stone', name: 'Stone Pickaxe', dur: 50, power: 2, cost: 80, image: 'stone_pickaxe.png' },
    iron: { id: 'iron', name: 'Iron Pickaxe', dur: 80, power: 3, cost: 600, image: 'iron_pickaxe.png' },
    diamond: { id: 'diamond', name: 'Diamond Pickaxe', dur: 130, power: 5, cost: 2000, image: 'diamond_pickaxe.png' },
    netherite: { id: 'netherite', name: 'Netherite Pickaxe', dur: 180, power: 15, cost: 30000, image: 'netherite_pickaxe.png' },
    clockwork: { id: 'clockwork', name: 'Clockwork Pickaxe', dur: 250, power: 12, cost: 60000, image: '3dbee557-d47f-455d-8db9-bcc060fdac7f.png' },
    scorching: { id: 'scorching', name: 'Scorching Pickaxe', dur: 400, power: 16, cost: 120000, image: 'scorch_pickaxe.png' },
    mithril: { id: 'mithril', name: 'Mithril Pickaxe', dur: 550, power: 30, cost: 150000, image: 'Mithril_Pickaxe.webp' },
    glorite: { id: 'glorite', name: 'Glorite Pickaxe', dur: 650, power: 45, cost: 5000000, image: 'Glorite_Pickaxe.webp' },
    wood_scythe: { id: 'wood_scythe', name: 'Wooden Scythe', dur: 150, power: 45, cost: 6000000, image: 'wood_pickaxe.webp' },
    stone_scythe: { id: 'stone_scythe', name: 'Stone Scythe', dur: 150, power: 48, cost: 10000000, image: 'download.png' },
    iron_scythe: { id: 'iron_scythe', name: 'Iron Scythe', dur: 200, power: 50, cost: 25000000, image: '1589173186.webp' }
};

const WORLDS = {
    world1: { id: 'world1', name: 'Overworld', cost: 0, reqs: {} },
    world2: { id: 'world2', name: 'Sand Dimension', cost: 1000000, reqs: { diamonds: 400, rubies: 400, irons: 400, golds: 400 } }
};

const UPGRADES = {
    power: {
        id: 'power',
        name: 'Power Multiplier',
        maxLevel: 10,
        costs: [100, 300, 800, 2000, 5000, 10000, 20000, 30000, 45000, 60000],
        statName: 'Mult',
        getDisplay: (level) => `${(1 + (level * 0.1)).toFixed(1)}x`,
        getBonus: (level) => 1 + (level * 0.1)
    },
    durability: {
        id: 'durability',
        name: 'Durability Bonus',
        maxLevel: 10,
        costs: [400, 1000, 3000, 8000, 15000, 30000, 50000, 80000, 110000, 150000],
        statName: 'Bonus',
        getDisplay: (level) => `+${[0, 1, 5, 15, 30, 55, 90, 135, 190, 245, 300][level]}`,
        getBonus: (level) => [0, 1, 5, 15, 30, 55, 90, 135, 190, 245, 300][level]
    },
    homing: {
        id: 'homing',
        name: 'Homing Pickaxe',
        maxLevel: 3,
        costs: [5000, 50000, 500000],
        statName: 'Strength',
        getDisplay: (level) => level === 0 ? 'Off' : `Lv.${level}`,
        getBonus: (level) => level
    },
    oreLuck: {
        id: 'oreLuck',
        name: 'Ore Luck',
        maxLevel: 3,
        costs: [10000, 50000, 150000],
        statName: 'Bonus',
        getDisplay: (level) => `+${[0, 10, 30, 50][level]}%`,
        getBonus: (level) => [0, 0.1, 0.3, 0.5][level]
    }
};

const CONFIG = {
    cols: 8, // playable width
    totalCols: 10, // 8 + 2 borders
    blockTypes: {
        grass: { hp: 1, value: 5, type: 0 },
        dirt:  { hp: 2, value: 10, type: 1 },
        stone: { hp: 5, value: 30, type: 2 },
        coal:  { hp: 5, value: 60, type: 3 },
        iron:  { hp: 8, value: 100, type: 4 },
        gold:  { hp: 10, value: 150, type: 5 },
        deepslate: { hp: 11, value: 30, type: 6 },
        deepslate_coal: { hp: 11, value: 60, type: 7 },
        deepslate_iron: { hp: 14, value: 100, type: 8 },
        deepslate_gold: { hp: 16, value: 150, type: 9 },
        diamond: { hp: 20, value: 1500, type: 10 },
        deepslate_diamond: { hp: 25, value: 1500, type: 11 },
        gold_block: { hp: 25, value: 450, type: 12 },
        ice: { hp: 5, value: 0, type: 13 },
        ruby: { hp: 15, value: 2500, type: 14 },
        deepslate_ruby: { hp: 15, value: 2500, type: 15 },
        sand: { hp: 20, value: 50, type: 16 },
        sandstone: { hp: 35, value: 100, type: 17 },
        sand_coal: { hp: 42, value: 60, type: 18 },
        sand_diamond: { hp: 51, value: 1500, type: 19 },
        sand_iron: { hp: 47, value: 100, type: 20 },
        sand_sapphire: { hp: 59, value: 3500, type: 21 },
        stiff_sandstone: { hp: 40, value: 100, type: 22 }
    }
};

let state = {
    playerName: 'Miner',
    allTimeBlocksBroken: 0,
    timePlayed: 0,
    diamondsMined: 0,
    ironsMined: 0,
    frozenBlocks: [],
    rubiesMined: 0,
    goldsMined: 0,
    damageDealt: 0,
    unlockedWorlds: ['world1'],
    currentWorldId: 'world1',
    money: 0,
    equippedPickaxe: 'wood',
    ownedPickaxes: ['wood'],
    deepslateUnlocked: false,
    currentArea: 'surface',
    powerUpgradeLevel: 0,
    durabilityUpgradeLevel: 0,
    homingUpgradeLevel: 0,
    oreLuckUpgradeLevel: 0,
    durability: PICKAXES.wood.dur,
    grid: {}, // row dynamically maps to array of blocks
    floatingTexts: [],
    particles: [],
    flashlightOn: false,
    cameraY: 0,
    targetCameraY: 0,
    pickaxe: {
        mode: 'SWEEPING', // SWEEPING, PHYSICS, BROKEN
        x: 0,
        y: 0,
        vx: 300,
        vy: 0,
        angle: 0,
        aVelocity: 0,
        abilityTimer: 3,
        abilityActiveTimer: 0,
        abilityState: 'idle',
        eAbilityTimer: 0,
        scorchDrillState: 'idle',
        scorchDrillTimer: 0
    }
};

function loadGame() {
    const saved = localStorage.getItem('miningGameState');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state.playerName = parsed.playerName || 'Miner';
            state.allTimeBlocksBroken = parsed.allTimeBlocksBroken || 0;
            state.timePlayed = parsed.timePlayed || 0;
            state.money = parsed.money !== undefined ? parsed.money : 0;
            state.equippedPickaxe = parsed.equippedPickaxe || 'wood';
            state.ownedPickaxes = parsed.ownedPickaxes || ['wood'];
            state.powerUpgradeLevel = parsed.powerUpgradeLevel || 0;
            state.durabilityUpgradeLevel = parsed.durabilityUpgradeLevel || 0;
            state.homingUpgradeLevel = parsed.homingUpgradeLevel || 0;
            state.oreLuckUpgradeLevel = parsed.oreLuckUpgradeLevel || 0;
            state.diamondsMined = parsed.diamondsMined || 0;
            state.ironsMined = parsed.ironsMined || 0;
            state.goldsMined = parsed.goldsMined || 0;
            state.rubiesMined = parsed.rubiesMined || 0;
            state.coalsMined = parsed.coalsMined || 0;
            state.sapphiresMined = parsed.sapphiresMined || 0;
            state.damageDealt = parsed.damageDealt || 0;
            state.unlockedWorlds = parsed.unlockedWorlds || ['world1'];
            state.currentWorldId = parsed.currentWorldId || 'world1';
            state.deepslateUnlocked = parsed.deepslateUnlocked || false;
            state.currentArea = parsed.currentArea || 'surface';
        } catch (e) { console.error('Failed to load save', e); }
    } else {
        state.playerName = "Miner";
        saveGame();
    }
}

function saveGame() {
    const toSave = {
        playerName: state.playerName,
        allTimeBlocksBroken: state.allTimeBlocksBroken,
        timePlayed: state.timePlayed,
        money: state.money,
        equippedPickaxe: state.equippedPickaxe,
        ownedPickaxes: state.ownedPickaxes,
        powerUpgradeLevel: state.powerUpgradeLevel,
        durabilityUpgradeLevel: state.durabilityUpgradeLevel,
        homingUpgradeLevel: state.homingUpgradeLevel,
        oreLuckUpgradeLevel: state.oreLuckUpgradeLevel,
        diamondsMined: state.diamondsMined,
        ironsMined: state.ironsMined,
        goldsMined: state.goldsMined,
        rubiesMined: state.rubiesMined,
        coalsMined: state.coalsMined,
        sapphiresMined: state.sapphiresMined,
        unlockedWorlds: state.unlockedWorlds,
        currentWorldId: state.currentWorldId,
        damageDealt: state.damageDealt,
        deepslateUnlocked: state.deepslateUnlocked,
        currentArea: state.currentArea
    };
    localStorage.setItem('miningGameState', JSON.stringify(toSave));
}

setInterval(saveGame, 5000); // Auto-save every 5 seconds

function resetPickaxe() {
    const pick = PICKAXES[state.equippedPickaxe];
    const maxDur = pick.dur + UPGRADES.durability.getBonus(state.durabilityUpgradeLevel || 0);
    state.pickaxe.mode = 'SWEEPING';
    state.pickaxe.x = offsetX + Math.floor(CONFIG.totalCols / 2) * blockSize + blockSize/2;
    state.pickaxe.y = state.currentArea === 'deepslate' ? 164 * blockSize : 2 * blockSize;
    state.pickaxe.vx = 300;
    state.pickaxe.vy = 0;
    state.pickaxe.angle = 0;
    state.pickaxe.aVelocity = 0;
    state.pickaxe.abilityTimer = 5 + Math.random() * 5;
    state.pickaxe.abilityActiveTimer = 0;
    state.pickaxe.abilityState = 'idle';
    state.pickaxe.eAbilityTimer = 0;
    state.pickaxe.scorchDrillState = 'idle';
    state.pickaxe.scorchDrillTimer = 0;
    state.pickaxe.mithrilBlocksMined = 0;
    state.pickaxe.swishTimer = 0;
    state.pickaxe.ricochetTimer = 0;
    state.pickaxe.fallStartY = state.currentArea === 'deepslate' ? 164 * blockSize : 2 * blockSize;
    state.pickaxe.qAbilityTimer = 0;
    state.pickaxe.minionSpawnQueue = 0;
    state.pickaxe.minionSpawnTimer = 0;
    state.pickaxe.scytheSwipeTimer = 1 + Math.random() * 2;
    state.pickaxe.scytheSwipeActive = 0;
    state.pickaxe.ironScytheSpinTimer = 0;
    state.minions = [];
    state.spears = [];
    state.durability = maxDur;
    state.boulders = [];
    state.targetCameraY = Math.max(0, state.pickaxe.y - (canvas.height || window.innerHeight) / 3);
}

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let blockSize = 0;
let offsetX = 0;
let lastTime = performance.now();

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Create bounds and keep it centered
    const maxArenaWidth = 600;
    const arenaWidth = Math.min(window.innerWidth, maxArenaWidth);
    blockSize = Math.floor(arenaWidth / CONFIG.totalCols);
    offsetX = Math.floor((window.innerWidth - (blockSize * CONFIG.totalCols)) / 2);
}
window.addEventListener('resize', resize);

// --- Audio System ---
let audioCtx;
const sounds = {};
async function initAudio() {
    if(audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const loadSound = async (name, url) => {
        try {
            const res = await fetch(url);
            const buf = await res.arrayBuffer();
            sounds[name] = await audioCtx.decodeAudioData(buf);
        } catch(e) {}
    };
    await Promise.all([
        loadSound('break_dirt', 'break_dirt.mp3'),
        loadSound('break_stone', 'break_stone.mp3'),
        loadSound('break', 'break.mp3'),
        loadSound('pickaxe_break', 'pickaxe_break.mp3'),
        loadSound('ground_slam', 'ground_slam.mp3'),
        loadSound('spell_cast', 'spell_cast.mp3'),
        loadSound('freeze_explode', 'freeze_explode.mp3'),
        loadSound('ice_form', 'ice_form.mp3'),
        loadSound('ice_break', 'ice_break.mp3'),
        loadSound('gold_break', 'gold_break.mp3'),
        loadSound('fire_light', 'igniteyuh.ogg'),
        loadSound('fire_out', 'fizzyuh.ogg'),
        loadSound('w1_m1', 'w1_m1.mp3'),
        loadSound('w1_m2', 'w1_m2.mp3'),
        loadSound('w2_m1', 'w2_m1.mp3'),
        loadSound('w2_m2', 'w2_m2.mp3'),
        loadSound('spear_throw', 'spear_throw.mp3'),
        loadSound('spear_retract', 'spear_retract.mp3')
    ]);
}

let currentBgmSource = null;
let currentBgmGain = null;

function playRandomBGM(trackOverride = null) {
    if (!audioCtx) return;

    const tracks = state.currentWorldId === 'world2' ? ['w2_m1', 'w2_m2'] : ['w1_m1', 'w1_m2'];
    const track = trackOverride || tracks[Math.floor(Math.random() * tracks.length)];

    if (!sounds[track]) return;

    if (currentBgmSource && currentBgmGain) {
        const oldSource = currentBgmSource;
        const oldGain = currentBgmGain;
        
        oldGain.gain.cancelScheduledValues(audioCtx.currentTime);
        oldGain.gain.setValueAtTime(oldGain.gain.value, audioCtx.currentTime);
        oldGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 2.0);
        
        currentBgmSource = null;
        currentBgmGain = null;
        
        setTimeout(() => {
            try {
                oldSource.onended = null;
                oldSource.stop();
                oldSource.disconnect();
            } catch(e) {}
            startNewBgmTrack(track);
        }, 2000);
        return;
    }

    startNewBgmTrack(track);
}

function startNewBgmTrack(track) {
    if (!audioCtx) return;
    const newGain = audioCtx.createGain();
    newGain.gain.setValueAtTime(0, audioCtx.currentTime);
    newGain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 2.0);
    newGain.connect(audioCtx.destination);

    const newSource = audioCtx.createBufferSource();
    newSource.buffer = sounds[track];
    newSource.connect(newGain);
    
    newSource.onended = () => {
        playRandomBGM(); 
    };
    
    newSource.start();
    
    currentBgmSource = newSource;
    currentBgmGain = newGain;
}

function playFlashlightClick() {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
    
    setTimeout(() => {
        if(!audioCtx) return;
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(1000, audioCtx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.05);
        gain2.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.start();
        osc2.stop(audioCtx.currentTime + 0.05);
    }, 80);
}

function playSound(name) {
    if(!audioCtx || !sounds[name]) return;
    const src = audioCtx.createBufferSource();
    src.buffer = sounds[name];
    src.connect(audioCtx.destination);
    src.start();
}

// --- Asset Loading ---
const images = {
    grass: new Image(),
    dirt: new Image(),
    stone: new Image(),
    coal: new Image(),
    iron_ore: new Image(),
    gold_ore: new Image(),
    deepslate: new Image(),
    deepslate_coal: new Image(),
    deepslate_iron: new Image(),
    deepslate_gold: new Image(),
    pickaxe: new Image(),
    stone_pickaxe: new Image(),
    iron_pickaxe: new Image(),
    diamond_pickaxe: new Image(),
    netherite_pickaxe: new Image(),
    clockwork_pickaxe: new Image(),
    scorch_pickaxe: new Image(),
    scorch_pickaxe_ability: new Image(),
    diamond_ore: new Image(),
    deepslate_diamond: new Image(),
    gold_block: new Image(),
    diamond_block: new Image(),
    ice: new Image(),
    ruby_ore: new Image(),
    deepslate_ruby_ore: new Image(),
    sand: new Image(),
    sandstone: new Image(),
    crack_0: new Image(),
    crack_1: new Image(),
    crack_2: new Image(),
    crack_3: new Image(),
    crack_4: new Image(),
    crack_5: new Image(),
    crack_6: new Image(),
    crack_7: new Image(),
    crack_8: new Image(),
    crack_9: new Image(),
    mithril_pickaxe: new Image(),
    glorite_pickaxe: new Image(),
    wood_scythe: new Image(),
    stone_scythe: new Image(),
    iron_scythe: new Image(),
    sand_coal: new Image(),
    sand_diamond: new Image(),
    sand_iron: new Image(),
    sand_sapphire: new Image(),
    spear: new Image()
};

function loadAssets() {
    return Promise.all(Object.keys(images).map(key => {
        return new Promise(resolve => {
            let done = false;
            const finish = () => {
                if (done) return;
                done = true;
                resolve();
            };
            images[key].onload = finish;
            images[key].onerror = finish; // Continue smoothly even if missing
            if (key === 'clockwork_pickaxe') {
                images[key].src = '3dbee557-d47f-455d-8db9-bcc060fdac7f.png';
            } else if (key === 'diamond_ore') {
                images[key].src = 'diamond_block.png';
            } else if (key === 'deepslate_diamond') {
                images[key].src = 'deepslate_diamond_block.webp';
            } else if (key === 'ruby_ore') {
                images[key].src = 'ruby_ore.webp';
            } else if (key === 'deepslate_ruby_ore') {
                images[key].src = 'deepslate_ruby_ore.webp';
            } else if (key === 'mithril_pickaxe') {
                images[key].src = 'Mithril_Pickaxe.webp';
            } else if (key === 'glorite_pickaxe') {
                images[key].src = 'Glorite_Pickaxe.webp';
            } else if (key === 'wood_scythe') {
                images[key].src = 'wood_pickaxe.webp';
            } else if (key === 'stone_scythe') {
                images[key].src = 'download.png';
            } else if (key === 'iron_scythe') {
                images[key].src = '1589173186.webp';
            } else if (key === 'sand') {
                images[key].src = 'LQZKe9ljV0W2Dx4hsvGm.webp';
            } else if (key === 'sandstone') {
                images[key].src = 'e6a3b6216558ee7d29d26eef23aab1920263a998.png';
            } else if (key === 'sand_coal') {
                images[key].src = 'Screenshot 2026-03-11 214209.png';
            } else if (key === 'sand_diamond') {
                images[key].src = 'Screenshot 2026-03-11 214813.png';
            } else if (key === 'sand_iron') {
                images[key].src = 'Screenshot 2026-03-11 220107.png';
            } else if (key === 'sand_sapphire') {
                images[key].src = 'Screenshot 2026-03-11 215748.png';
            } else if (key === 'spear') {
                images[key].src = 'New_Iron_Spear.webp';
            } else {
                images[key].src = `${key}.png`;
            }
            setTimeout(finish, 3000); // 3 second timeout fallback to prevent infinite hanging
        });
    }));
}

// --- Game Logic ---
function generateRow(r) {
    const rowArr = [];
    for (let c = 1; c <= CONFIG.cols; c++) {
        if (r < 5) rowArr[c] = null;
        else if (state.currentWorldId === 'world2') {
            let isCoal = false;
            let isIron = false;
            let isDiamond = false;
            let isSapphire = false;

            const luckMult = 1 + UPGRADES.oreLuck.getBonus(state.oreLuckUpgradeLevel || 0);

            if (r >= 65) { // Altitude -60
                let diamondChance = 0.01 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && state.grid[r-1][c].type === 19) diamondChance += 0.3;
                if (rowArr[c-1] && rowArr[c-1].type === 19) diamondChance += 0.3;
                if (Math.random() < diamondChance) isDiamond = true;
            }

            if (!isDiamond && r >= 55) { // Altitude -50
                let sapphireChance = 0.005 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && state.grid[r-1][c].type === 21) sapphireChance += 0.6;
                if (rowArr[c-1] && rowArr[c-1].type === 21) sapphireChance += 0.6;
                if (Math.random() < sapphireChance) isSapphire = true;
            }

            if (!isSapphire && !isDiamond && r >= 15) { // Altitude -10
                let ironChance = 0.03 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && state.grid[r-1][c].type === 20) ironChance += 0.4;
                if (rowArr[c-1] && rowArr[c-1].type === 20) ironChance += 0.4;
                if (Math.random() < ironChance) isIron = true;
            }
            
            if (!isIron && !isSapphire && !isDiamond && r >= 10) { // Altitude -5
                let coalChance = 0.05 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && state.grid[r-1][c].type === 18) coalChance += 0.4;
                if (rowArr[c-1] && rowArr[c-1].type === 18) coalChance += 0.4;
                if (Math.random() < coalChance) isCoal = true;
            }

            if (r < 9) { // Sand layer
                rowArr[c] = { ...CONFIG.blockTypes.sand };
            } else if (isDiamond) rowArr[c] = { ...CONFIG.blockTypes.sand_diamond };
            else if (isSapphire) rowArr[c] = { ...CONFIG.blockTypes.sand_sapphire };
            else if (isIron) rowArr[c] = { ...CONFIG.blockTypes.sand_iron };
            else if (isCoal) rowArr[c] = { ...CONFIG.blockTypes.sand_coal };
            else {
                let isStiff = false;
                if (r >= 35) {
                    isStiff = true;
                } else if (r >= 25) { // Smooth transition starting at altitude -20
                    const stiffProb = (r - 25) / 10;
                    if (Math.random() < stiffProb) isStiff = true;
                }
                
                if (isStiff) {
                    rowArr[c] = { ...CONFIG.blockTypes.stiff_sandstone };
                } else {
                    rowArr[c] = { ...CONFIG.blockTypes.sandstone };
                }
            }
            
            if (r >= 255 && rowArr[c]) rowArr[c].hp += 25;
            if (rowArr[c]) rowArr[c].currentHp = rowArr[c].hp;
        } else if (r >= 163 && r <= 165) rowArr[c] = null; // Checkpoint space
        else if (r < 6) rowArr[c] = { ...CONFIG.blockTypes.grass, currentHp: CONFIG.blockTypes.grass.hp };
        else if (r < 10) rowArr[c] = { ...CONFIG.blockTypes.dirt, currentHp: CONFIG.blockTypes.dirt.hp };
        else {
            let isCoal = false;
            let isIron = false;
            let isGold = false;
            let isDiamond = false;
            let isRuby = false;
            
            const luckMult = 1 + UPGRADES.oreLuck.getBonus(state.oreLuckUpgradeLevel || 0);

            if (r >= 85) {
                let rubyChance = 0.005 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && (state.grid[r-1][c].type === 14 || state.grid[r-1][c].type === 15)) rubyChance += 0.6;
                if (rowArr[c-1] && (rowArr[c-1].type === 14 || rowArr[c-1].type === 15)) rubyChance += 0.6;
                if (Math.random() < rubyChance) isRuby = true;
            }

            if (!isRuby && r >= 55) {
                let diamondChance = 0.01 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && (state.grid[r-1][c].type === 10 || state.grid[r-1][c].type === 11)) diamondChance += 0.3;
                if (rowArr[c-1] && (rowArr[c-1].type === 10 || rowArr[c-1].type === 11)) diamondChance += 0.3;
                if (Math.random() < diamondChance) isDiamond = true;
            }

            if (!isRuby && !isDiamond && r >= 25) {
                let goldChance = 0.02 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && (state.grid[r-1][c].type === 5 || state.grid[r-1][c].type === 9)) goldChance += 0.4;
                if (rowArr[c-1] && (rowArr[c-1].type === 5 || rowArr[c-1].type === 9)) goldChance += 0.4;
                if (Math.random() < goldChance) isGold = true;
            }

            if (!isGold && r >= 15) {
                let ironChance = 0.03 * luckMult;
                if (state.grid[r-1] && state.grid[r-1][c] && (state.grid[r-1][c].type === 4 || state.grid[r-1][c].type === 8)) ironChance += 0.4;
                if (rowArr[c-1] && (rowArr[c-1].type === 4 || rowArr[c-1].type === 8)) ironChance += 0.4;
                if (Math.random() < ironChance) isIron = true;
            }
            
            if (!isGold && !isIron && r >= 10) {
                let coalChance = 0.05 * luckMult; // Base coal spawn chance
                if (state.grid[r-1] && state.grid[r-1][c] && (state.grid[r-1][c].type === 3 || state.grid[r-1][c].type === 7)) coalChance += 0.4; // Vein generation
                if (rowArr[c-1] && (rowArr[c-1].type === 3 || rowArr[c-1].type === 7)) coalChance += 0.4;
                if (Math.random() < coalChance) isCoal = true;
            }
            
            let isDeepslate = false;
            const offset = Math.sin(c * 0.8) * 5 + Math.cos(c * 1.5) * 3;
            const boundary = 125 + offset;
            if (r >= boundary) {
                isDeepslate = true;
            }

            if (isRuby) rowArr[c] = { ...(isDeepslate ? CONFIG.blockTypes.deepslate_ruby : CONFIG.blockTypes.ruby) };
            else if (isDiamond) rowArr[c] = { ...(isDeepslate ? CONFIG.blockTypes.deepslate_diamond : CONFIG.blockTypes.diamond) };
            else if (isGold) rowArr[c] = { ...(isDeepslate ? CONFIG.blockTypes.deepslate_gold : CONFIG.blockTypes.gold) };
            else if (isIron) rowArr[c] = { ...(isDeepslate ? CONFIG.blockTypes.deepslate_iron : CONFIG.blockTypes.iron) };
            else if (isCoal) rowArr[c] = { ...(isDeepslate ? CONFIG.blockTypes.deepslate_coal : CONFIG.blockTypes.coal) };
            else rowArr[c] = { ...(isDeepslate ? CONFIG.blockTypes.deepslate : CONFIG.blockTypes.stone) };
            
            if (r >= 255) {
                rowArr[c].hp += 25;
            }
            rowArr[c].currentHp = rowArr[c].hp;
        }
    }
    return rowArr;
}

function getBlock(c, r) {
    if (c < 1 || c > CONFIG.cols) return { type: 'border' };
    if (r < 0) return null;
    if (!state.grid[r]) state.grid[r] = generateRow(r);
    return state.grid[r][c];
}

function isBlockExposed(c, r) {
    if (r === 0) return true;
    if (getBlock(c, r-1) === null) return true;
    if (getBlock(c, r+1) === null) return true;
    if (c > 1 && getBlock(c-1, r) === null) return true;
    if (c < CONFIG.cols && getBlock(c+1, r) === null) return true;
    return false;
}

function spawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        state.particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 200,
            vy: (Math.random() - 1) * 200,
            life: 1.0 + Math.random() * 0.5,
            color: color,
            size: Math.random() * 4 + 2
        });
    }
}

function hitBlockAuto(c, r, power) {
    if (state.durability <= 0) return;
    const block = getBlock(c, r);
    if (!block || block.type === 'border') {
        return;
    }

    let takeDurability = true;
    if ((state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') && state.pickaxe.ricochetTimer > 0) {
        if (Math.random() > 0.3) takeDurability = false;
    }
    if (takeDurability) {
        state.durability--;
    }

    block.currentHp -= power;
    state.grid[r][c] = block;
    state.damageDealt = (state.damageDealt || 0) + (Number.isFinite(power) ? power : 1);

    const bx = offsetX + c * blockSize;
    const by = r * blockSize;
    const centerX = bx + blockSize/2;
    const centerY = by + blockSize/2;

    let color = '#9E9E9E'; // default stone
    if (block.type === 0) color = '#4CAF50';
    else if (block.type === 1) color = '#795548';
    else if (block.type === 3) color = '#111111';
    else if (block.type === 4) color = '#E0E0E0'; // Iron
    else if (block.type === 5) color = '#FFD700'; // Gold
    else if (block.type === 6) color = '#424242'; // Deepslate
    else if (block.type === 7) color = '#111111'; // Deepslate Coal
    else if (block.type === 8) color = '#E0E0E0'; // Deepslate Iron
    else if (block.type === 9) color = '#FFD700'; // Deepslate Gold
    else if (block.type === 10 || block.type === 11) color = '#00FFFF'; // Diamond
    else if (block.type === 12) color = '#FFD700'; // Gold Block
    else if (block.type === 13) color = '#A5F2F3'; // Ice
    else if (block.type === 14 || block.type === 15) color = '#E0115F'; // Ruby
    else if (block.type === 16) color = '#EEDD82'; // Sand
    else if (block.type === 17) color = '#D2B48C'; // Sandstone
    else if (block.type === 18) color = '#111111';
    else if (block.type === 19) color = '#00FFFF';
    else if (block.type === 20) color = '#E0E0E0';
    else if (block.type === 21) color = '#0f52ba';
    else if (block.type === 22) color = '#b09472';

    let soundName = 'break_stone';
    if (block.type === 0 || block.type === 1 || block.type === 16) soundName = 'break_dirt';
    else if ((block.type >= 6 && block.type <= 9) || block.type === 11 || block.type === 15 || block.type === 17 || block.type >= 18) soundName = 'break';
    else if (block.type === 12) soundName = 'gold_break';
    else if (block.type === 13) soundName = 'ice_break';

    if (block.currentHp <= 0) {
        playSound(soundName);
        let val = block.originalValue !== undefined ? block.originalValue : block.value;
        if (block.lootMultiplier) val = Math.floor(val * block.lootMultiplier);
        if (state.equippedPickaxe === 'stone_scythe') val *= 2;
        if (state.equippedPickaxe === 'iron_scythe') val *= 3;
        state.money += val;
        state.allTimeBlocksBroken++;
        if (block.type === 4 || block.type === 8 || block.type === 20) state.ironsMined = (state.ironsMined || 0) + 1;
        if (block.type === 5 || block.type === 9 || block.type === 12) state.goldsMined = (state.goldsMined || 0) + 1;
        if (block.type === 10 || block.type === 11 || block.type === 19) state.diamondsMined = (state.diamondsMined || 0) + 1;
        if (block.type === 14 || block.type === 15) state.rubiesMined = (state.rubiesMined || 0) + 1;
        if (block.type === 3 || block.type === 7 || block.type === 18) state.coalsMined = (state.coalsMined || 0) + 1;
        if (block.type === 21) state.sapphiresMined = (state.sapphiresMined || 0) + 1;
        if (state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') state.pickaxe.mithrilBlocksMined = (state.pickaxe.mithrilBlocksMined || 0) + 1;
        state.grid[r][c] = null;
        addFloatingText(centerX, by - state.cameraY, `+$${val}`, '#4CAF50');
        spawnParticles(centerX, centerY, color, 15);
    } else {
        playSound(soundName); // Hit sound
        const dmgText = Number.isInteger(power) ? power : power.toFixed(1);
        addFloatingText(centerX, by - state.cameraY, `-${dmgText}`, '#ffeb3b');
        spawnParticles(state.pickaxe.x, state.pickaxe.y + blockSize/2, color, 5);
    }

    if (state.durability <= 0) {
        playSound('pickaxe_break');
        document.getElementById('respawn-btn').style.display = 'block';
        state.pickaxe.mode = 'BROKEN';
    }

    updateUI();
}

function hitBlockExplosion(c, r, power, playSoundEffect = false, source = 'generic') {
    const block = getBlock(c, r);
    if (!block || block.type === 'border') return;

    block.currentHp -= power;
    state.grid[r][c] = block;
    state.damageDealt = (state.damageDealt || 0) + (Number.isFinite(power) ? power : 1);

    const bx = offsetX + c * blockSize;
    const by = r * blockSize;
    const centerX = bx + blockSize/2;
    const centerY = by + blockSize/2;

    let color = '#9E9E9E';
    if (block.type === 0) color = '#4CAF50';
    else if (block.type === 1) color = '#795548';
    else if (block.type === 3) color = '#111111';
    else if (block.type === 4) color = '#E0E0E0';
    else if (block.type === 5) color = '#FFD700';
    else if (block.type === 6) color = '#424242';
    else if (block.type === 7) color = '#111111';
    else if (block.type === 8) color = '#E0E0E0';
    else if (block.type === 9) color = '#FFD700';
    else if (block.type === 10 || block.type === 11) color = '#00FFFF';
    else if (block.type === 12) color = '#FFD700';
    else if (block.type === 13) color = '#A5F2F3';
    else if (block.type === 14 || block.type === 15) color = '#E0115F';
    else if (block.type === 16) color = '#EEDD82';
    else if (block.type === 17) color = '#D2B48C';
    else if (block.type === 18) color = '#111111';
    else if (block.type === 19) color = '#00FFFF';
    else if (block.type === 20) color = '#E0E0E0';
    else if (block.type === 21) color = '#0f52ba';
    else if (block.type === 22) color = '#b09472';

    if (block.currentHp <= 0) {
        if (playSoundEffect) {
            let soundName = 'break_stone';
            if (block.type === 0 || block.type === 1 || block.type === 16) soundName = 'break_dirt';
            else if ((block.type >= 6 && block.type <= 9) || block.type === 11 || block.type === 15 || block.type === 17 || block.type >= 18) soundName = 'break';
            else if (block.type === 12) soundName = 'gold_break';
            else if (block.type === 13) soundName = 'ice_break';
            playSound(soundName);
        }
        let val = block.originalValue !== undefined ? block.originalValue : block.value;
        if (block.lootMultiplier) val = Math.floor(val * block.lootMultiplier);
        if (state.equippedPickaxe === 'stone_scythe') val *= 2;
        if (state.equippedPickaxe === 'iron_scythe') val *= 3;
        state.money += val;
        state.allTimeBlocksBroken++;
        if (block.type === 4 || block.type === 8 || block.type === 20) state.ironsMined = (state.ironsMined || 0) + 1;
        if (block.type === 5 || block.type === 9 || block.type === 12) state.goldsMined = (state.goldsMined || 0) + 1;
        if (block.type === 10 || block.type === 11 || block.type === 19) state.diamondsMined = (state.diamondsMined || 0) + 1;
        if (block.type === 14 || block.type === 15) state.rubiesMined = (state.rubiesMined || 0) + 1;
        if (block.type === 3 || block.type === 7 || block.type === 18) state.coalsMined = (state.coalsMined || 0) + 1;
        if (block.type === 21) state.sapphiresMined = (state.sapphiresMined || 0) + 1;
        if (state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') {
            if (source === 'boulder' || source === 'minion') {
                if (Math.random() < 0.2) state.pickaxe.mithrilBlocksMined = (state.pickaxe.mithrilBlocksMined || 0) + 1;
            } else if (source === 'crater') {
                // Crater destruction doesn't count towards boulder spawn
            } else {
                state.pickaxe.mithrilBlocksMined = (state.pickaxe.mithrilBlocksMined || 0) + 1;
            }
        }
        state.grid[r][c] = null;
        addFloatingText(centerX, by - state.cameraY, `+$${val}`, '#4CAF50');
        spawnParticles(centerX, centerY, color, 15);
    } else {
        addFloatingText(centerX, by - state.cameraY, `-${power}`, '#ffeb3b');
        spawnParticles(centerX, centerY, color, 5);
    }
}

function addFloatingText(x, y, text, color) {
    state.floatingTexts.push({ x, y, text, color, life: 1.0, vy: -2 });
}

// --- Input Handling ---
function triggerEAbility() {
    if (state.equippedPickaxe === 'scorching' && state.pickaxe.eAbilityTimer <= 0 && state.pickaxe.mode === 'PHYSICS' && state.pickaxe.scorchDrillState === 'idle') {
        state.pickaxe.eAbilityTimer = 10;
        state.pickaxe.scorchDrillState = 'going_up';
        state.pickaxe.scorchDrillTimer = 0.5;
        state.pickaxe.vy = -700;
        state.pickaxe.vx = 0;
        state.pickaxe.aVelocity = 50;
    } else if ((state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') && state.pickaxe.eAbilityTimer <= 0 && state.pickaxe.mode === 'PHYSICS') {
        state.pickaxe.eAbilityTimer = 20;
        state.pickaxe.ricochetTimer = 3;
        state.pickaxe.vy = state.equippedPickaxe === 'glorite' ? 960 : 800; // Fly downwards so it actually hits blocks
        state.pickaxe.vx = (Math.random() > 0.5 ? 1 : -1) * (state.equippedPickaxe === 'glorite' ? 960 : 800);
        state.pickaxe.aVelocity = 80;
    } else if (state.equippedPickaxe === 'iron_scythe' && state.pickaxe.mode === 'PHYSICS') {
        if (!state.spears) state.spears = [];
        if (state.spears.length < 3) {
            let targetX = state.mouseX !== undefined ? state.mouseX : state.pickaxe.x;
            let targetY = state.mouseY !== undefined ? state.mouseY + state.cameraY : state.pickaxe.y + 100;
            
            let dx = targetX - state.pickaxe.x;
            let dy = targetY - state.pickaxe.y;
            let dist = Math.hypot(dx, dy);
            if (dist === 0) { dx = 0; dy = 1; dist = 1; }
            
            let speed = 2500;
            state.spears.push({
                x: state.pickaxe.x,
                y: state.pickaxe.y,
                startX: state.pickaxe.x,
                startY: state.pickaxe.y,
                vx: (dx / dist) * speed,
                vy: (dy / dist) * speed,
                state: 'thrown',
                stuckTimer: 0.2,
                returnTime: 1.0,
                angle: Math.atan2(dy, dx) + Math.PI/4
            });
            playSound('spear_throw');
        }
    }
}

function triggerQAbility() {
    if (state.equippedPickaxe === 'glorite' && state.pickaxe.qAbilityTimer <= 0 && state.pickaxe.mode === 'PHYSICS') {
        state.pickaxe.qAbilityTimer = 25;
        state.pickaxe.minionSpawnQueue = 5;
        state.pickaxe.minionSpawnTimer = 0;
    }
}

window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'e') {
        triggerEAbility();
    }
    if (e.key.toLowerCase() === 'q') {
        triggerQAbility();
    }
});

window.addEventListener('mousemove', (e) => {
    state.mouseX = e.clientX;
    state.mouseY = e.clientY;
});

window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
        state.mouseX = e.touches[0].clientX;
        state.mouseY = e.touches[0].clientY;
    }
}, { passive: true });

const abilityBtn = document.getElementById('ability-btn');
if (abilityBtn) {
    abilityBtn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        triggerEAbility();
    });
}

const qAbilityBtn = document.getElementById('ability-q-btn');
if (qAbilityBtn) {
    qAbilityBtn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        triggerQAbility();
    });
}

canvas.addEventListener('pointerdown', (e) => {
    state.mouseX = e.clientX;
    state.mouseY = e.clientY;
    
    if (e.clientY > window.innerHeight - 80) return;
    if (document.getElementById('shop-modal').style.display === 'flex') return;
    if (document.getElementById('leaderboard-modal').style.display === 'flex') return;
    if (document.getElementById('admin-modal').style.display === 'flex') return;

    if (state.pickaxe.mode === 'SWEEPING' && state.durability > 0) {
        state.pickaxe.mode = 'PHYSICS';
        state.pickaxe.vy = 200; // Initial drop velocity
        state.pickaxe.aVelocity = (Math.random() - 0.5) * 10;
        state.pickaxe.fallStartY = state.pickaxe.y;
    }
});

const respawnBtn = document.getElementById('respawn-btn');
respawnBtn.addEventListener('click', () => {
    state.grid = {}; // Reset world
    state.particles = [];
    state.cameraY = state.currentArea === 'deepslate' ? 164 * blockSize : 0;
    resetPickaxe();
    respawnBtn.style.display = 'none';
    updateUI();
});

const areaBtn = document.getElementById('area-btn');
areaBtn.addEventListener('click', () => {
    state.currentArea = state.currentArea === 'surface' ? 'deepslate' : 'surface';
    state.grid = {};
    state.particles = [];
    state.cameraY = state.currentArea === 'deepslate' ? 164 * blockSize : 0;
    resetPickaxe();
    document.getElementById('respawn-btn').style.display = 'none';
    updateUI();
    saveGame();
});

const moneyDisplay = document.getElementById('money-display');
const durabilityDisplay = document.getElementById('durability-display');

function updateUI() {
    const adminBtn = document.getElementById('admin-btn');
    if (adminBtn) {
        if (state.playerName === '@porkdev') {
            adminBtn.style.display = 'block';
        } else {
            adminBtn.style.display = 'none';
        }
    }

    moneyDisplay.innerText = `$${state.money}`;
    const pick = PICKAXES[state.equippedPickaxe];
    const maxDur = pick.dur + UPGRADES.durability.getBonus(state.durabilityUpgradeLevel || 0);
    durabilityDisplay.innerText = `${state.durability}/${maxDur}`;
    durabilityDisplay.style.color = state.durability <= 0 ? '#f44336' : 'white';
    
    const icon = document.getElementById('equipped-pickaxe-icon');
    if (icon) icon.src = pick.image;

    if (document.getElementById('shop-modal').style.display === 'flex') {
        renderShop();
    }
    
    const areaBtn = document.getElementById('area-btn');
    if (state.deepslateUnlocked && state.currentWorldId === 'world1') {
        areaBtn.style.display = 'block';
        areaBtn.innerText = state.currentArea === 'surface' ? 'To Deepslate' : 'To Surface';
    } else {
        areaBtn.style.display = 'none';
    }

    const abilityContainer = document.getElementById('ability-container');
    if (abilityContainer) {
        abilityContainer.style.display = (state.equippedPickaxe === 'scorching' || state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite' || state.equippedPickaxe === 'iron_scythe') ? 'flex' : 'none';
        
        const qBtn = document.getElementById('ability-q-btn');
        if (qBtn) {
            qBtn.style.display = state.equippedPickaxe === 'glorite' ? 'flex' : 'none';
        }
    }
}

const shopBtn = document.getElementById('shop-btn');
const shopModal = document.getElementById('shop-modal');
const closeShopBtn = document.getElementById('close-shop-btn');
const shopItemsContainer = document.getElementById('shop-items');
const tabPickaxesBtn = document.getElementById('tab-pickaxes');
const tabUpgradesBtn = document.getElementById('tab-upgrades');
const tabWorldsBtn = document.getElementById('tab-worlds');

let currentShopTab = 'pickaxes';

shopBtn.addEventListener('click', () => {
    shopModal.style.display = 'flex';
    renderShop();
});

closeShopBtn.addEventListener('click', () => {
    shopModal.style.display = 'none';
});

tabPickaxesBtn.addEventListener('click', () => {
    currentShopTab = 'pickaxes';
    renderShop();
});

tabUpgradesBtn.addEventListener('click', () => {
    currentShopTab = 'upgrades';
    renderShop();
});

tabWorldsBtn.addEventListener('click', () => {
    currentShopTab = 'worlds';
    renderShop();
});

function renderShop() {
    tabPickaxesBtn.classList.toggle('active', currentShopTab === 'pickaxes');
    tabUpgradesBtn.classList.toggle('active', currentShopTab === 'upgrades');
    tabWorldsBtn.classList.toggle('active', currentShopTab === 'worlds');
    
    shopItemsContainer.innerHTML = '';
    
    if (currentShopTab === 'pickaxes') {
        renderShopPickaxes();
    } else if (currentShopTab === 'upgrades') {
        renderShopUpgrades();
    } else if (currentShopTab === 'worlds') {
        renderShopWorlds();
    }
}

function renderShopPickaxes() {
    Object.values(PICKAXES).forEach(pick => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'shop-item';
        
        const isOwned = state.ownedPickaxes.includes(pick.id);
        const isEquipped = state.equippedPickaxe === pick.id;
        
        let reqMet = true;
        let reqText = '';
        if (pick.id === 'clockwork' && !isOwned) {
            reqMet = (state.diamondsMined || 0) >= 25 && (state.ironsMined || 0) >= 100;
            reqText = `<div style="font-size: 0.75rem; color: ${reqMet ? '#4CAF50' : '#f44336'};">Req: ${(state.diamondsMined || 0)}/25 Dia, ${(state.ironsMined || 0)}/100 Iron</div>`;
        } else if (pick.id === 'scorching' && !isOwned) {
            reqMet = (state.diamondsMined || 0) >= 75;
            reqText = `<div style="font-size: 0.75rem; color: ${reqMet ? '#4CAF50' : '#f44336'};">Req: ${(state.diamondsMined || 0)}/75 Dia</div>`;
        } else if (pick.id === 'mithril' && !isOwned) {
            reqMet = (state.rubiesMined || 0) >= 500 && (state.diamondsMined || 0) >= 250 && (state.damageDealt || 0) >= 50000;
            reqText = `<div style="font-size: 0.75rem; color: ${reqMet ? '#4CAF50' : '#f44336'};">Req: ${(state.rubiesMined || 0)}/500 Ruby, ${(state.diamondsMined || 0)}/250 Dia, ${Math.floor(state.damageDealt || 0)}/50k Dmg</div>`;
        } else if (pick.id === 'glorite' && !isOwned) {
            reqMet = (state.sapphiresMined || 0) >= 500 && (state.coalsMined || 0) >= 500 && (state.ironsMined || 0) >= 500 && (state.diamondsMined || 0) >= 500;
            reqText = `<div style="font-size: 0.75rem; color: ${reqMet ? '#4CAF50' : '#f44336'};">Req: ${(state.sapphiresMined || 0)}/500 Saph, ${(state.coalsMined || 0)}/500 Coal, ${(state.ironsMined || 0)}/500 Iron, ${(state.diamondsMined || 0)}/500 Dia</div>`;
        }
        
        const canAfford = state.money >= pick.cost && reqMet;
        
        let btnHtml = '';
        if (isEquipped) {
            btnHtml = `<button disabled>Equipped</button>`;
        } else if (isOwned) {
            btnHtml = `<button onclick="equipPickaxe('${pick.id}')">Equip</button>`;
        } else {
            btnHtml = `<button onclick="buyPickaxe('${pick.id}')" ${!canAfford ? 'disabled' : ''}>$${pick.cost}</button>`;
        }
        
        itemDiv.innerHTML = `
            <img src="${pick.image}" alt="${pick.name}">
            <div class="shop-item-info">
                <div><strong>${pick.name}</strong></div>
                <div style="font-size: 0.8rem; color: #bbb;">Power: ${pick.power} | Dur: ${pick.dur}</div>
                ${reqText}
            </div>
            ${btnHtml}
        `;
        shopItemsContainer.appendChild(itemDiv);
    });
}

function renderShopUpgrades() {
    Object.values(UPGRADES).forEach(upg => {
        const currentLevel = state[`${upg.id}UpgradeLevel`] || 0;
        const isMax = currentLevel >= upg.maxLevel;
        const nextCost = isMax ? 0 : upg.costs[currentLevel];
        const canAfford = !isMax && state.money >= nextCost;

        const currentStat = upg.getDisplay(currentLevel);
        const nextStat = isMax ? currentStat : upg.getDisplay(currentLevel + 1);

        const itemDiv = document.createElement('div');
        itemDiv.className = 'shop-item';

        let btnHtml = isMax
            ? `<button disabled>MAX</button>`
            : `<button onclick="buyUpgrade('${upg.id}')" ${!canAfford ? 'disabled' : ''}>$${nextCost}</button>`;

        itemDiv.innerHTML = `
            <div style="width:40px;height:40px;background:#ffca28;border-radius:4px;display:flex;align-items:center;justify-content:center;font-weight:bold;color:#000;font-size:1.2rem;">${upg.name.charAt(0)}</div>
            <div class="shop-item-info">
                <div><strong>${upg.name} (Lv.${currentLevel}/${upg.maxLevel})</strong></div>
                <div style="font-size: 0.8rem; color: #bbb;">${upg.statName}: ${currentStat} ${isMax ? '' : '➔ ' + nextStat}</div>
            </div>
            ${btnHtml}
        `;
        shopItemsContainer.appendChild(itemDiv);
    });
}

function renderShopWorlds() {
    Object.values(WORLDS).forEach(w => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'shop-item';
        
        const isOwned = state.unlockedWorlds.includes(w.id);
        const isEquipped = state.currentWorldId === w.id;
        
        let reqMet = true;
        let reqText = '';
        if (!isOwned && w.reqs.diamonds) {
            const d = state.diamondsMined || 0;
            const r = state.rubiesMined || 0;
            const i = state.ironsMined || 0;
            const g = state.goldsMined || 0;
            reqMet = d >= w.reqs.diamonds && r >= w.reqs.rubies && i >= w.reqs.irons && g >= w.reqs.golds;
            reqText = `<div style="font-size: 0.75rem; color: ${reqMet ? '#4CAF50' : '#f44336'};">Req: ${d}/${w.reqs.diamonds} Dia, ${r}/${w.reqs.rubies} Ruby, ${i}/${w.reqs.irons} Iron, ${g}/${w.reqs.golds} Gold</div>`;
        }
        
        const canAfford = state.money >= w.cost && reqMet;
        
        let btnHtml = '';
        if (isEquipped) {
            btnHtml = `<button disabled>Current</button>`;
        } else if (isOwned) {
            btnHtml = `<button onclick="travelWorld('${w.id}')">Travel</button>`;
        } else {
            btnHtml = `<button onclick="buyWorld('${w.id}')" ${!canAfford ? 'disabled' : ''}>$${w.cost}</button>`;
        }
        
        itemDiv.innerHTML = `
            <div style="width:40px;height:40px;background:#8d6e63;border-radius:4px;display:flex;align-items:center;justify-content:center;font-weight:bold;color:#fff;font-size:1.2rem;">W</div>
            <div class="shop-item-info">
                <div><strong>${w.name}</strong></div>
                ${reqText}
            </div>
            ${btnHtml}
        `;
        shopItemsContainer.appendChild(itemDiv);
    });
}

window.travelWorld = function(id) {
    state.currentWorldId = id;
    state.currentArea = 'surface';
    state.grid = {};
    state.particles = [];
    state.cameraY = 0;
    resetPickaxe();
    document.getElementById('respawn-btn').style.display = 'none';
    updateUI();
    saveGame();
    renderShop();
    playRandomBGM();
};

window.buyWorld = function(id) {
    const w = WORLDS[id];
    let reqMet = true;
    if (w.reqs.diamonds) {
        reqMet = (state.diamondsMined || 0) >= w.reqs.diamonds &&
                 (state.rubiesMined || 0) >= w.reqs.rubies &&
                 (state.ironsMined || 0) >= w.reqs.irons &&
                 (state.goldsMined || 0) >= w.reqs.golds;
    }
    if (state.money >= w.cost && !state.unlockedWorlds.includes(id) && reqMet) {
        state.money -= w.cost;
        state.unlockedWorlds.push(id);
        window.travelWorld(id);
    }
};

window.buyUpgrade = function(id) {
    const upg = UPGRADES[id];
    if (!upg) return;
    
    const currentLevel = state[`${id}UpgradeLevel`] || 0;
    if (currentLevel < upg.maxLevel) {
        const cost = upg.costs[currentLevel];
        if (state.money >= cost) {
            state.money -= cost;
            state[`${id}UpgradeLevel`] = currentLevel + 1;
            saveGame();
            renderShop();
            updateUI();
        }
    }
};

window.equipPickaxe = function(id) {
    state.equippedPickaxe = id;
    if (state.pickaxe.mode === 'SWEEPING' || state.pickaxe.mode === 'BROKEN') {
        resetPickaxe();
        if (state.pickaxe.mode === 'SWEEPING') {
            document.getElementById('respawn-btn').style.display = 'none';
        }
    }
    updateUI();
};

window.buyPickaxe = function(id) {
    const pick = PICKAXES[id];
    let reqMet = true;
    if (id === 'clockwork') {
        reqMet = (state.diamondsMined || 0) >= 25 && (state.ironsMined || 0) >= 100;
    } else if (id === 'scorching') {
        reqMet = (state.diamondsMined || 0) >= 75;
    } else if (id === 'mithril') {
        reqMet = (state.rubiesMined || 0) >= 500 && (state.diamondsMined || 0) >= 250 && (state.damageDealt || 0) >= 50000;
    } else if (id === 'glorite') {
        reqMet = (state.sapphiresMined || 0) >= 500 && (state.coalsMined || 0) >= 500 && (state.ironsMined || 0) >= 500 && (state.diamondsMined || 0) >= 500;
    }
    if (state.money >= pick.cost && !state.ownedPickaxes.includes(id) && reqMet) {
        state.money -= pick.cost;
        state.ownedPickaxes.push(id);
        window.equipPickaxe(id);
        saveGame();
    }
};

const leaderboardBtn = document.getElementById('leaderboard-btn');
const leaderboardModal = document.getElementById('leaderboard-modal');
const closeLeaderboardBtn = document.getElementById('close-leaderboard-btn');
const leaderboardContainer = document.getElementById('leaderboard-container');

const adminBtn = document.getElementById('admin-btn');
const adminModal = document.getElementById('admin-modal');
const closeAdminBtn = document.getElementById('close-admin-btn');
const sendAnnouncementBtn = document.getElementById('send-announcement-btn');
const announcementInput = document.getElementById('announcement-input');
const givePickaxeBtn = document.getElementById('give-pickaxe-btn');
const adminGivePickaxeSelect = document.getElementById('admin-give-pickaxe-select');

let activeAnnouncement = null;

if (adminGivePickaxeSelect) {
    Object.values(PICKAXES).forEach(pick => {
        const option = document.createElement('option');
        option.value = pick.id;
        option.innerText = pick.name;
        adminGivePickaxeSelect.appendChild(option);
    });
}

if (adminBtn) {
    adminBtn.addEventListener('click', () => {
        adminModal.style.display = 'flex';
    });
}

if (closeAdminBtn) {
    closeAdminBtn.addEventListener('click', () => {
        adminModal.style.display = 'none';
    });
}

if (givePickaxeBtn) {
    givePickaxeBtn.addEventListener('click', () => {
        const pickId = adminGivePickaxeSelect.value;
        const pick = PICKAXES[pickId];
        if (pick) {
            if (!state.ownedPickaxes.includes(pickId)) {
                state.ownedPickaxes.push(pickId);
            }
            window.equipPickaxe(pickId);
            saveGame();
            
            activeAnnouncement = {
                text: `${state.playerName} gave everyone a ${pick.name}!`,
                timer: 5.0
            };
            adminModal.style.display = 'none';
        }
    });
}

if (sendAnnouncementBtn) {
    sendAnnouncementBtn.addEventListener('click', () => {
        const text = announcementInput.value.trim();
        if (text) {
            // Check for /give command as alternative text input
            const match = text.match(/^\/give(?:pickaxe)?\s+(.+)$/i);
            if (match) {
                const searchName = match[1].toLowerCase().replace(/_/g, ' ');
                let foundPick = null;
                for (const pick of Object.values(PICKAXES)) {
                    if (pick.name.toLowerCase() === searchName || pick.id === searchName.replace(/ /g, '_')) {
                        foundPick = pick;
                        break;
                    }
                }
                
                if (foundPick) {
                    if (!state.ownedPickaxes.includes(foundPick.id)) {
                        state.ownedPickaxes.push(foundPick.id);
                    }
                    window.equipPickaxe(foundPick.id);
                    saveGame();
                    
                    activeAnnouncement = {
                        text: `${state.playerName} gave everyone a ${foundPick.name}!`,
                        timer: 5.0
                    };
                } else {
                    activeAnnouncement = {
                        text: `Pickaxe not found!`,
                        timer: 3.0
                    };
                }
            } else {
                activeAnnouncement = {
                    text: text,
                    timer: 5.0
                };
            }
            announcementInput.value = '';
            adminModal.style.display = 'none';
        }
    });
}

function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
}

function renderLeaderboard() {
    leaderboardContainer.innerHTML = `
        <div class="lb-stat">
            <span>Name:</span> 
            <span style="display:flex; gap:10px; align-items:center;">
                <input type="text" id="name-input" value="${state.playerName}" style="font-family: inherit; width: 120px; background: #333; color: white; border: 2px solid #555; padding: 4px; border-radius: 4px;" maxlength="15">
                <button id="save-name-btn" style="padding: 6px 10px; font-size: 0.9rem; box-shadow: 0 4px 0 #388e3c;">Save</button>
            </span>
        </div>
        <div class="lb-stat"><span>Money:</span> <span>$${state.money}</span></div>
        <div class="lb-stat"><span>Blocks Broken:</span> <span>${state.allTimeBlocksBroken}</span></div>
        <div class="lb-stat"><span>Time Played:</span> <span>${formatTime(state.timePlayed)}</span></div>
    `;
    document.getElementById('save-name-btn').addEventListener('click', () => {
        const newName = document.getElementById('name-input').value;
        if (newName.trim().length > 0) {
            state.playerName = newName.trim();
            saveGame();
            renderLeaderboard();
            updateUI();
        }
    });
}

leaderboardBtn.addEventListener('click', () => {
    leaderboardModal.style.display = 'flex';
    renderLeaderboard();
});

closeLeaderboardBtn.addEventListener('click', () => {
    leaderboardModal.style.display = 'none';
});

// --- Rendering ---
function render(time) {
    const dt = Math.min((time - lastTime) / 1000 || 0, 0.1); // Cap dt
    lastTime = time;

    state.timePlayed += dt;

    // Tick Frozen Blocks
    if (state.frozenBlocks) {
        let combusted = false;
        for (let i = state.frozenBlocks.length - 1; i >= 0; i--) {
            let fb = state.frozenBlocks[i];
            fb.timer -= dt;
            if (fb.timer <= 0) {
                if (!combusted) {
                    playSound('freeze_explode');
                    combusted = true;
                }
                hitBlockExplosion(fb.c, fb.r, Infinity);
                state.frozenBlocks.splice(i, 1);
            }
        }
    }

    // Tick Minions
    if (!state.minions) state.minions = [];
    if (state.pickaxe.minionSpawnQueue > 0) {
        state.pickaxe.minionSpawnTimer -= dt;
        if (state.pickaxe.minionSpawnTimer <= 0) {
            state.pickaxe.minionSpawnQueue--;
            state.pickaxe.minionSpawnTimer = 0.5;
            playSound('spell_cast');
            state.minions.push({
                x: state.pickaxe.x,
                y: state.pickaxe.y,
                vx: (Math.random() - 0.5) * 600,
                vy: -600,
                angle: 0,
                aVelocity: (Math.random() - 0.5) * 60,
                life: 15.0
            });
        }
    }
    for (let i = state.minions.length - 1; i >= 0; i--) {
        let m = state.minions[i];
        m.life -= dt;
        if (m.life <= 0) {
            state.minions.splice(i, 1);
            continue;
        }
        m.vy += 100 * 60 * dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.aVelocity) m.angle += m.aVelocity * dt;

        const minX = offsetX + 1 * blockSize + blockSize/2;
        const maxX = offsetX + CONFIG.cols * blockSize + blockSize/2;
        if (m.x < minX) { m.x = minX; m.vx = Math.abs(m.vx) * 0.9; m.aVelocity = (Math.random() - 0.5) * 40; }
        else if (m.x > maxX) { m.x = maxX; m.vx = -Math.abs(m.vx) * 0.9; m.aVelocity = (Math.random() - 0.5) * 40; }

        const mCol = Math.floor((m.x - offsetX) / blockSize);
        const mRow = Math.floor(m.y / blockSize);
        const pr = blockSize * 0.5;
        let hitCount = 0;
        let avgNx = 0, avgNy = 0;

        for (let r = mRow - 1; r <= mRow + 1; r++) {
            for (let c = mCol - 1; c <= mCol + 1; c++) {
                const block = getBlock(c, r);
                if (block && block.type !== 'border') {
                    const bx = offsetX + c * blockSize;
                    const by = r * blockSize;
                    const closestX = Math.max(bx, Math.min(m.x, bx + blockSize));
                    const closestY = Math.max(by, Math.min(m.y, by + blockSize));
                    const dx = m.x - closestX;
                    const dy = m.y - closestY;
                    if (dx*dx + dy*dy < pr*pr) {
                        hitBlockExplosion(c, r, 20, false, 'minion');
                        avgNx += m.x - (bx + blockSize/2);
                        avgNy += m.y - (by + blockSize/2);
                        hitCount++;
                        if (hitCount >= 2) break;
                    }
                }
            }
            if (hitCount >= 2) break;
        }
        if (hitCount > 0) {
            let len = Math.hypot(avgNx, avgNy);
            if (len > 0) {
                avgNx /= len; avgNy /= len;
                m.vy = -Math.abs(m.vy) * 0.5 - 300;
                m.vx += avgNx * 200 + (Math.random() - 0.5) * 100;
                m.aVelocity = (Math.random() - 0.5) * 60;
                m.x += avgNx * pr * 0.5;
                m.y += avgNy * pr * 0.5;
            }
        }
    }

    // Tick Spears
    if (state.spears) {
        let currentPower = PICKAXES['iron_scythe'].power * (UPGRADES.power ? UPGRADES.power.getBonus(state.powerUpgradeLevel || 0) : 1);
        for (let i = state.spears.length - 1; i >= 0; i--) {
            let s = state.spears[i];
            
            if (s.state === 'thrown') {
                s.x += s.vx * dt;
                s.y += s.vy * dt;
                
                let distFromStart = Math.hypot(s.x - s.startX, s.y - s.startY);
                
                const minX = offsetX + 1 * blockSize + blockSize/2;
                const maxX = offsetX + CONFIG.cols * blockSize + blockSize/2;
                
                let hitWall = false;
                if (s.x <= minX) { s.x = minX; hitWall = true; }
                else if (s.x >= maxX) { s.x = maxX; hitWall = true; }
                
                if (hitWall || distFromStart >= 40 * blockSize) {
                    s.state = 'stuck';
                }

                // Block Collision
                const pr = blockSize * 0.5;
                const col = Math.floor((s.x - offsetX) / blockSize);
                const row = Math.floor(s.y / blockSize);
                for (let r = row - 1; r <= row + 1; r++) {
                    for (let c = col - 1; c <= col + 1; c++) {
                        let block = getBlock(c, r);
                        if (block && block.type !== 'border') {
                            const bx = offsetX + c * blockSize;
                            const by = r * blockSize;
                            const closestX = Math.max(bx, Math.min(s.x, bx + blockSize));
                            const closestY = Math.max(by, Math.min(s.y, by + blockSize));
                            if (Math.hypot(s.x - closestX, s.y - closestY) < pr) {
                                hitBlockExplosion(c, r, currentPower * 10, false, 'spear');
                            }
                        }
                    }
                }
                
                // Add particles behind it (trail)
                state.particles.push({
                    x: s.x + (Math.random() - 0.5) * 10,
                    y: s.y + (Math.random() - 0.5) * 10,
                    vx: -s.vx * 0.1,
                    vy: -s.vy * 0.1,
                    life: 0.3 + Math.random() * 0.3,
                    color: '#a0a0a0',
                    size: 2 + Math.random() * 3
                });

            } else if (s.state === 'stuck') {
                s.stuckTimer -= dt;
                if (s.stuckTimer <= 0) {
                    s.state = 'returning';
                    playSound('spear_retract');
                }
            } else if (s.state === 'returning') {
                s.returnTime -= dt;
                
                if (s.returnTime <= 0) {
                    state.spears.splice(i, 1);
                    continue;
                }
                
                let stepFraction = Math.min(1, dt / s.returnTime);
                let dx = state.pickaxe.x - s.x;
                let dy = state.pickaxe.y - s.y;
                
                s.x += dx * stepFraction;
                s.y += dy * stepFraction;
                
                s.angle = Math.atan2(dy, dx) + Math.PI/4;

                // Add collision while returning
                const pr = blockSize * 0.5;
                const col = Math.floor((s.x - offsetX) / blockSize);
                const row = Math.floor(s.y / blockSize);
                for (let r = row - 1; r <= row + 1; r++) {
                    for (let c = col - 1; c <= col + 1; c++) {
                        let block = getBlock(c, r);
                        if (block && block.type !== 'border') {
                            const bx = offsetX + c * blockSize;
                            const by = r * blockSize;
                            const closestX = Math.max(bx, Math.min(s.x, bx + blockSize));
                            const closestY = Math.max(by, Math.min(s.y, by + blockSize));
                            if (Math.hypot(s.x - closestX, s.y - closestY) < pr) {
                                hitBlockExplosion(c, r, currentPower * 10, false, 'spear');
                            }
                        }
                    }
                }
            }
        }
    }

    // Tick Boulders
    if (state.boulders && state.boulders.length > 0) {
        for (let i = state.boulders.length - 1; i >= 0; i--) {
            let b = state.boulders[i];
            b.timer -= dt;
            b.y += b.vy * dt;
            
            let br = Math.floor(b.y / blockSize);
            let bc = Math.floor((b.x - offsetX) / blockSize);
            
            let positions = [ {c: bc, r: br}, {c: bc-1, r: br}, {c: bc+1, r: br} ];
            
            for (let pos of positions) {
                let block = getBlock(pos.c, pos.r);
                if (block && block.type !== 'border') {
                    let dmg = Math.min(40, block.currentHp);
                    if (dmg > 0) {
                        b.hp -= dmg;
                        hitBlockExplosion(pos.c, pos.r, 40, true, 'boulder');
                    }
                }
            }
            
            if (b.hp <= 0 || b.timer <= 0) {
                if (b.hp <= 0) {
                    spawnParticles(b.x, b.y, '#5D4037', 30);
                    playSound('break');
                }
                state.boulders.splice(i, 1);
            }
        }
    }

    // --- Pickaxe Logic Update ---
    if (state.pickaxe.mode === 'SWEEPING') {
        state.pickaxe.x += state.pickaxe.vx * dt;
        const minX = offsetX + 1 * blockSize + blockSize/2;
        const maxX = offsetX + CONFIG.cols * blockSize + blockSize/2;
        if (state.pickaxe.x < minX) {
            state.pickaxe.x = minX;
            state.pickaxe.vx *= -1;
        } else if (state.pickaxe.x > maxX) {
            state.pickaxe.x = maxX;
            state.pickaxe.vx *= -1;
        }
        state.pickaxe.y = state.currentArea === 'deepslate' ? 164 * blockSize : 2 * blockSize;
        state.targetCameraY = Math.max(0, state.pickaxe.y - canvas.height / 3);
    } else if (state.pickaxe.mode === 'PHYSICS') {
        let currentGravity = 0; // Mouse follow replaces default gravity
        let currentPower = PICKAXES[state.equippedPickaxe].power;
        
        if (state.pickaxe.vy < 0) {
            state.pickaxe.fallStartY = state.pickaxe.y;
        }
        
        if (state.equippedPickaxe === 'iron_scythe') {
            currentGravity = 0;
        } else if (state.equippedPickaxe === 'scorching') {
            if (state.pickaxe.scorchDrillState === 'going_up') {
                currentGravity = 0;
                state.pickaxe.scorchDrillTimer -= dt;
                state.pickaxe.aVelocity = 50;
                if (state.pickaxe.scorchDrillTimer <= 0) {
                    state.pickaxe.scorchDrillState = 'drilling';
                    state.pickaxe.scorchDrillTimer = 2.0;
                    state.pickaxe.vy = 15 * blockSize; // 15 blocks per second
                    state.pickaxe.vx = 0;
                }
            } else if (state.pickaxe.scorchDrillState === 'drilling') {
                currentGravity = 0;
                state.pickaxe.vy = 15 * blockSize;
                state.pickaxe.vx = 0;
                state.pickaxe.aVelocity = 50;
                state.pickaxe.scorchDrillTimer -= dt;
                if (state.pickaxe.scorchDrillTimer <= 0) {
                    state.pickaxe.scorchDrillState = 'slamming';
                    state.pickaxe.vy = 1200;
                }
            } else if (state.pickaxe.scorchDrillState === 'slamming') {
                currentGravity = 0;
            }

            if (state.pickaxe.abilityActiveTimer > 0) {
                state.pickaxe.abilityActiveTimer -= dt;
                
                if (state.pickaxe.abilityActiveTimer <= 0) {
                    playSound('fire_out');
                } else {
                    currentPower = 25;
                    if (Math.random() < 0.4) {
                        // Emit smoke particles
                        state.particles.push({
                            x: state.pickaxe.x + (Math.random() - 0.5) * 20,
                            y: state.pickaxe.y + (Math.random() - 0.5) * 20,
                            vx: (Math.random() - 0.5) * 50,
                            vy: -50 - Math.random() * 50,
                            life: 0.5 + Math.random() * 0.5,
                            color: Math.random() > 0.5 ? '#333' : '#555',
                            size: Math.random() * 4 + 4
                        });
                    }
                }
            } else {
                state.pickaxe.abilityTimer -= dt;
                if (state.pickaxe.abilityTimer <= 0) {
                    playSound('fire_light');
                    state.pickaxe.abilityActiveTimer = 4.0 + Math.random() * 1.0; // 4-5 seconds
                    state.pickaxe.abilityTimer = 7.0 + Math.random() * 2.0; // 7-9 seconds
                    state.pickaxe.aVelocity *= 2; // Spin faster
                }
            }
        } else if (state.equippedPickaxe === 'diamond') {
            if (state.pickaxe.abilityActiveTimer > 0) {
                state.pickaxe.abilityActiveTimer -= dt;
                currentPower = 10;
                currentGravity = 0;
            } else {
                state.pickaxe.abilityTimer -= dt;
                if (state.pickaxe.abilityTimer <= 0) {
                    state.pickaxe.abilityActiveTimer = 1.0;
                    state.pickaxe.abilityTimer = 3 + Math.random() * 3;
                    state.pickaxe.aVelocity *= 3;
                }
            }
        } else if (state.equippedPickaxe === 'netherite') {
            currentGravity = 0;
            if (state.pickaxe.abilityState === 'idle') {
                state.pickaxe.abilityTimer -= dt;
                if (state.pickaxe.abilityTimer <= 0) {
                    state.pickaxe.abilityState = 'going_up';
                    state.pickaxe.abilityActiveTimer = 0.5;
                    state.pickaxe.vy = -700;
                    state.pickaxe.vx = 0;
                    state.pickaxe.aVelocity = 35;
                }
            } else if (state.pickaxe.abilityState === 'going_up') {
                currentGravity = 0;
                state.pickaxe.abilityActiveTimer -= dt;
                if (state.pickaxe.abilityActiveTimer <= 0) {
                    state.pickaxe.abilityState = 'slamming';
                    state.pickaxe.vy = 1200;
                    state.pickaxe.aVelocity = 0;
                }
            } else if (state.pickaxe.abilityState === 'slamming') {
                currentGravity = 0;
            }
        } else if (state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') {
            currentGravity = 0;
            if (state.pickaxe.vy > 0) {
                const startY = state.pickaxe.fallStartY || state.pickaxe.y;
                const blocksFallen = (state.pickaxe.y - startY) / blockSize;
                if (blocksFallen > 5 && state.pickaxe.vy > 600) {
                    currentGravity += blocksFallen * 2; // Accelerate faster the longer it's falling
                }
            }
            if (state.pickaxe.ricochetTimer > 0) {
                state.pickaxe.ricochetTimer -= dt;
                currentGravity = 0;
                currentPower = state.equippedPickaxe === 'glorite' ? 54 : 40;
                const speed = Math.hypot(state.pickaxe.vx, state.pickaxe.vy);
                const maxSpeed = state.equippedPickaxe === 'glorite' ? 1440 : 1200;
                const accel = state.equippedPickaxe === 'glorite' ? 1.06 : 1.05;
                if (speed < maxSpeed) {
                    state.pickaxe.vx *= accel;
                    state.pickaxe.vy *= accel;
                }
            }
            
            if (!state.pickaxe.swishTimer) state.pickaxe.swishTimer = 3 + Math.random();
            state.pickaxe.swishTimer -= dt;
            if (state.pickaxe.swishTimer <= 0) {
                state.pickaxe.swishTimer = 3 + Math.random();
                playSound('spell_cast');
                let pr = Math.floor(state.pickaxe.y / blockSize);
                let pc = Math.floor((state.pickaxe.x - offsetX) / blockSize);
                for(let r = pr - 2; r <= pr + 2; r++) {
                    for(let c = pc - 2; c <= pc + 2; c++) {
                        if (Math.hypot(c-pc, r-pr) <= 2 && getBlock(c, r) && getBlock(c, r).type !== 'border') {
                            hitBlockExplosion(c, r, currentPower, true);
                        }
                    }
                }
                spawnParticles(state.pickaxe.x, state.pickaxe.y, '#fff', 20);
            }

            if (state.pickaxe.mithrilBlocksMined >= 200) {
                state.pickaxe.mithrilBlocksMined -= 200;
                if (!state.boulders) state.boulders = [];
                state.boulders.push({
                    x: state.pickaxe.x,
                    y: state.pickaxe.y,
                    timer: 10.0,
                    hp: state.equippedPickaxe === 'glorite' ? 5000 : 3000,
                    vx: 0,
                    vy: 25 * blockSize
                });
                playSound('ground_slam');
            }
        } else if (state.equippedPickaxe === 'clockwork') {
            state.pickaxe.abilityTimer -= dt;
            if (state.pickaxe.abilityTimer <= 0) {
                state.pickaxe.abilityTimer = 15 + Math.random() * 5;
                playSound('spell_cast');
                const spell = Math.floor(Math.random() * 4); // 0: butterify, 1: looting, 2: goldify, 3: freeze
                
                const pr = Math.floor(state.pickaxe.y / blockSize);
                const pc = Math.floor((state.pickaxe.x - offsetX) / blockSize);
                
                const radius = 7;
                for(let r = Math.floor(pr - radius); r <= Math.ceil(pr + radius); r++) {
                    for(let c = Math.floor(pc - radius); c <= Math.ceil(pc + radius); c++) {
                        if (Math.hypot(c + 0.5 - pc, r + 0.5 - pr) <= radius) {
                            let block = getBlock(c, r);
                            if(block && block.type !== 'border') {
                                if(spell === 0) {
                                    block.butterified = true;
                                } else if (spell === 1) {
                                    block.lootMultiplier = 1.1 + Math.random() * 1.9;
                                } else if (spell === 2) {
                                    state.grid[r][c] = { ...CONFIG.blockTypes.gold_block, currentHp: block.currentHp * 1.5, value: block.value * 3 };
                                } else if (spell === 3) {
                                    state.grid[r][c] = { ...CONFIG.blockTypes.ice, currentHp: block.currentHp, originalValue: block.value };
                                    if (!state.frozenBlocks) state.frozenBlocks = [];
                                    state.frozenBlocks.push({ c, r, timer: 1.0 });
                                }
                            }
                        }
                    }
                }
                if (spell === 3) playSound('ice_form');
            }
        }
        
        currentPower = currentPower * UPGRADES.power.getBonus(state.powerUpgradeLevel || 0);

        // Gravity (roughly 60 added to velocity per frame at 60fps)
        state.pickaxe.vy += currentGravity * 60 * dt; 

        if (state.equippedPickaxe === 'wood_scythe' || state.equippedPickaxe === 'stone_scythe' || state.equippedPickaxe === 'iron_scythe') {
            if (state.pickaxe.scytheSwipeActive > 0) {
                state.pickaxe.scytheSwipeActive -= dt;
                state.pickaxe.aVelocity = 21; // ~360 degrees in 0.3s
                
                // apply hitbox
                const radius = state.equippedPickaxe === 'iron_scythe' ? 6 : (state.equippedPickaxe === 'stone_scythe' ? 5 : 4);
                const pr = Math.floor(state.pickaxe.y / blockSize);
                const pc = Math.floor((state.pickaxe.x - offsetX) / blockSize);
                
                for(let r = Math.floor(pr - radius/2); r <= Math.ceil(pr + radius/2); r++) {
                    for(let c = Math.floor(pc - radius/2); c <= Math.ceil(pc + radius/2); c++) {
                        if (Math.hypot(c + 0.5 - pc, r + 0.5 - pr) <= radius/2) {
                            let block = getBlock(c, r);
                            if(block && block.type !== 'border') {
                                hitBlockExplosion(c, r, currentPower, false, 'scythe');
                            }
                        }
                    }
                }

                if (state.pickaxe.scytheSwipeActive <= 0) {
                    if (state.equippedPickaxe === 'iron_scythe') {
                        state.pickaxe.scytheSwipeTimer = 0.5 + Math.random() * 1.5;
                    } else {
                        state.pickaxe.scytheSwipeTimer = 1 + Math.random() * 2;
                    }
                }
            } else {
                state.pickaxe.scytheSwipeTimer -= dt;
                if (state.pickaxe.scytheSwipeTimer <= 0) {
                    state.pickaxe.scytheSwipeActive = 0.3;
                    playSound('spell_cast'); // Whoosh sound
                }
            }
        }

        // Mouse Follow Logic
        let isAbilityActive = false;
        if (state.equippedPickaxe === 'netherite' && state.pickaxe.abilityState !== 'idle') isAbilityActive = true;
        if (state.equippedPickaxe === 'scorching' && state.pickaxe.scorchDrillState !== 'idle') isAbilityActive = true;
        if ((state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') && state.pickaxe.ricochetTimer > 0) isAbilityActive = true;
        
        if (!isAbilityActive && state.mouseX !== undefined && state.mouseY !== undefined) {
            const targetX = state.mouseX;
            const targetY = state.mouseY + state.cameraY;
            const dx = targetX - state.pickaxe.x;
            const dy = targetY - state.pickaxe.y;
            
            let spring = 15 + 5 * (state.homingUpgradeLevel || 0);
            state.pickaxe.vx += dx * spring * dt;
            state.pickaxe.vy += dy * spring * dt;
            
            const friction = 0.94;
            state.pickaxe.vx *= Math.pow(friction, dt * 60);
            state.pickaxe.vy *= Math.pow(friction, dt * 60);

            const maxSpeed = 1500 + 500 * (state.homingUpgradeLevel || 0);
            const currentSpeed = Math.hypot(state.pickaxe.vx, state.pickaxe.vy);
            if (currentSpeed > maxSpeed) {
                state.pickaxe.vx = (state.pickaxe.vx / currentSpeed) * maxSpeed;
                state.pickaxe.vy = (state.pickaxe.vy / currentSpeed) * maxSpeed;
            }
            
            state.pickaxe.aVelocity += state.pickaxe.vx * 0.05 * dt;
            state.pickaxe.aVelocity *= Math.pow(0.98, dt * 60);
        }
        
        state.pickaxe.x += state.pickaxe.vx * dt;
        state.pickaxe.y += state.pickaxe.vy * dt;
        
        if (state.pickaxe.aVelocity) {
            state.pickaxe.angle += state.pickaxe.aVelocity * dt;
        }

        if (state.pickaxe.eAbilityTimer > 0) {
            state.pickaxe.eAbilityTimer -= dt;
        }
        
        const overlay = document.getElementById('ability-cooldown-overlay');
        if (overlay && (state.equippedPickaxe === 'scorching' || state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite' || state.equippedPickaxe === 'iron_scythe')) {
            const maxTime = state.equippedPickaxe === 'scorching' ? 10 : 20;
            if (state.equippedPickaxe === 'iron_scythe') {
                const spearsOut = state.spears ? state.spears.length : 0;
                overlay.style.transform = `scaleY(${spearsOut / 3})`;
            } else {
                if (state.pickaxe.eAbilityTimer > 0) {
                    overlay.style.transform = `scaleY(${state.pickaxe.eAbilityTimer / maxTime})`;
                } else {
                    overlay.style.transform = `scaleY(0)`;
                }
            }
        }

        if (state.pickaxe.qAbilityTimer > 0) {
            state.pickaxe.qAbilityTimer -= dt;
        }
        const qOverlay = document.getElementById('ability-q-cooldown-overlay');
        if (qOverlay && state.equippedPickaxe === 'glorite') {
            if (state.pickaxe.qAbilityTimer > 0) {
                qOverlay.style.transform = `scaleY(${state.pickaxe.qAbilityTimer / 25})`;
            } else {
                qOverlay.style.transform = `scaleY(0)`;
            }
        }

        // Wall bounces
        const minX = offsetX + 1 * blockSize + blockSize/2;
        const maxX = offsetX + CONFIG.cols * blockSize + blockSize/2;
        if (state.pickaxe.x < minX) {
            state.pickaxe.x = minX;
            state.pickaxe.vx = Math.abs(state.pickaxe.vx) * (state.pickaxe.ricochetTimer > 0 ? 1 : 0.8);
            state.pickaxe.aVelocity = (Math.random() - 0.5) * (state.pickaxe.ricochetTimer > 0 ? 80 : 20);
        } else if (state.pickaxe.x > maxX) {
            state.pickaxe.x = maxX;
            state.pickaxe.vx = -Math.abs(state.pickaxe.vx) * (state.pickaxe.ricochetTimer > 0 ? 1 : 0.8);
            state.pickaxe.aVelocity = (Math.random() - 0.5) * (state.pickaxe.ricochetTimer > 0 ? 80 : 20);
        }

        // Block collision
        const col = Math.floor((state.pickaxe.x - offsetX) / blockSize);
        const row = Math.floor(state.pickaxe.y / blockSize);
        let pr = blockSize * 0.4;
        let maxHits = 1;
        
        if (state.equippedPickaxe === 'scorching' || state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite' || state.equippedPickaxe === 'wood_scythe') {
            pr = blockSize * 0.7; // Larger hitbox
            maxHits = ((state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') && state.pickaxe.ricochetTimer > 0) ? Infinity : 3; 
        } else if (state.equippedPickaxe === 'stone_scythe' || state.equippedPickaxe === 'iron_scythe') {
            pr = blockSize * 0.84; // 1.2x bigger than wood scythe
            maxHits = 3;
        }
        
        const searchRad = Math.ceil(pr / blockSize);
        let hitCount = 0;
        let avgNx = 0;
        let avgNy = 0;
        let didSlam = false;
        
        for (let r = row - searchRad; r <= row + searchRad; r++) {
            for (let c = col - searchRad; c <= col + searchRad; c++) {
                const block = getBlock(c, r);
                if (block && block.type !== 'border') {
                    const bx = offsetX + c * blockSize;
                    const by = r * blockSize;
                    
                    const closestX = Math.max(bx, Math.min(state.pickaxe.x, bx + blockSize));
                    const closestY = Math.max(by, Math.min(state.pickaxe.y, by + blockSize));
                    
                    const dx = state.pickaxe.x - closestX;
                    const dy = state.pickaxe.y - closestY;
                    
                    if (dx*dx + dy*dy < pr*pr) {
                        if (block.butterified) {
                            hitBlockAuto(c, r, Infinity);
                            continue;
                        }
                        if (state.equippedPickaxe === 'netherite' && state.pickaxe.abilityState === 'slamming') {
                            playSound('ground_slam');
                            for (let r_ex = row - 6; r_ex <= row + 6; r_ex++) {
                                for (let c_ex = col - 6; c_ex <= col + 6; c_ex++) {
                                    let dist = Math.hypot(c_ex - col, r_ex - row);
                                    if (dist <= 6 && getBlock(c_ex, r_ex) && getBlock(c_ex, r_ex).type !== 'border') {
                                        hitBlockExplosion(c_ex, r_ex, 10);
                                    }
                                }
                            }
                            state.pickaxe.abilityState = 'idle';
                            state.pickaxe.abilityTimer = 5 + Math.random() * 5;
                            state.pickaxe.vy = -600;
                            state.pickaxe.vx = (Math.random() - 0.5) * 400;
                            state.pickaxe.aVelocity = (Math.random() - 0.5) * 40;
                            didSlam = true;
                            break;
                        } else if (state.equippedPickaxe === 'scorching' && state.pickaxe.scorchDrillState === 'slamming') {
                            playSound('ground_slam');
                            for (let r_ex = row - 6; r_ex <= row + 6; r_ex++) {
                                for (let c_ex = col - 6; c_ex <= col + 6; c_ex++) {
                                    let dist = Math.hypot(c_ex - col, r_ex - row);
                                    if (dist <= 6 && getBlock(c_ex, r_ex) && getBlock(c_ex, r_ex).type !== 'border') {
                                        hitBlockExplosion(c_ex, r_ex, 30);
                                    }
                                }
                            }
                            state.pickaxe.scorchDrillState = 'idle';
                            state.pickaxe.vy = -600;
                            state.pickaxe.vx = (Math.random() - 0.5) * 400;
                            state.pickaxe.aVelocity = (Math.random() - 0.5) * 40;
                            didSlam = true;
                            break;
                        } else if (state.equippedPickaxe === 'scorching' && state.pickaxe.scorchDrillState === 'drilling') {
                            hitBlockExplosion(c, r, 30);
                            didSlam = true;
                            break;
                        } else {
                            hitBlockAuto(c, r, currentPower);
                            hitCount++;
                            
                            const centerBx = bx + blockSize/2;
                            const centerBy = by + blockSize/2;
                            avgNx += state.pickaxe.x - centerBx;
                            avgNy += state.pickaxe.y - centerBy;
                            
                            if (hitCount >= maxHits) break;
                        }
                    }
                }
            }
            if (didSlam || hitCount >= maxHits) break;
        }
        
        if (hitCount > 0 && !didSlam) {
            if (state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') {
                const startY = state.pickaxe.fallStartY || state.pickaxe.y;
                const blocksFallen = (state.pickaxe.y - startY) / blockSize;
                if (blocksFallen >= 50 && state.pickaxe.vy > 0) {
                    let r_min, r_max, c_min, c_max;
                    if (blocksFallen >= 101) {
                        r_min = row - 4; r_max = row + 5;
                        c_min = col - 4; c_max = col + 5; // 10x10
                    } else if (blocksFallen >= 71) {
                        r_min = row - 3; r_max = row + 4;
                        c_min = col - 3; c_max = col + 4; // 8x8
                    } else if (blocksFallen >= 50) {
                        r_min = row - 2; r_max = row + 2;
                        c_min = col - 2; c_max = col + 2; // 5x5
                    }
                    
                    if (r_min !== undefined) {
                        playSound('ground_slam');
                        for (let r_ex = r_min; r_ex <= r_max; r_ex++) {
                            for (let c_ex = c_min; c_ex <= c_max; c_ex++) {
                                if (getBlock(c_ex, r_ex) && getBlock(c_ex, r_ex).type !== 'border') {
                                    hitBlockExplosion(c_ex, r_ex, 200, false, 'crater');
                                }
                            }
                        }
                    }
                }
            }

            if ((state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite') && state.pickaxe.ricochetTimer > 0) {
                // Pierce straight through, no bouncing off blocks
                state.pickaxe.aVelocity = (Math.random() - 0.5) * 120; // Keep spinning wildly
            } else {
                let len = Math.hypot(avgNx, avgNy);
                if (len > 0) {
                    avgNx /= len;
                    avgNy /= len;
                    
                    // Bounce away from the block
                    state.pickaxe.vy += avgNy * 300 + (Math.random() - 0.5) * 100;
                    state.pickaxe.vx += avgNx * 300 + (Math.random() - 0.5) * 100;
                    
                    // Apply rotation
                    let bounceRot = (Math.random() - 0.5) * 30;
                    if (state.equippedPickaxe === 'diamond' && state.pickaxe.abilityActiveTimer > 0) {
                        bounceRot *= 3;
                    } else if (state.equippedPickaxe === 'scorching' && state.pickaxe.abilityActiveTimer > 0) {
                        bounceRot *= 2; // spin 2x faster when ability is active
                    }
                    state.pickaxe.aVelocity = bounceRot;
                    
                    // Push out slightly to prevent sticking
                    state.pickaxe.x += avgNx * pr * 0.5;
                    state.pickaxe.y += avgNy * pr * 0.5;
                }
            }
        }
        state.targetCameraY = Math.max(0, state.pickaxe.y - canvas.height / 3);
    }

    // Smooth camera follow
    state.cameraY += (state.targetCameraY - state.cameraY) * 8 * dt;

    // Update altitude display
    const currentR = Math.floor(state.pickaxe.y / blockSize);
    const altitude = 5 - currentR;
    const altDisplay = document.getElementById('altitude-display');
    if (altDisplay) altDisplay.innerText = altitude;

    if (altitude <= -160 && !state.deepslateUnlocked) {
        state.deepslateUnlocked = true;
        addFloatingText(state.pickaxe.x, state.pickaxe.y - state.cameraY, "Checkpoint Unlocked!", "#ffca28");
        saveGame();
        updateUI();
    }

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const skyBottom = 5 * blockSize - state.cameraY;
    if (skyBottom > 0) {
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(0, 0, canvas.width, skyBottom);
    }

    const ugTop = Math.max(0, skyBottom);
    if (ugTop < canvas.height) {
        const playableLeft = offsetX;
        const playableRight = offsetX + 10 * blockSize;
        const bgSize = blockSize / 2;
        
        // Viewport culling ("chunking"): only calculate and draw tiles strictly visible on screen
        const startBgRow = Math.floor((state.cameraY + ugTop) / bgSize);
        const endBgRow = Math.floor((state.cameraY + canvas.height) / bgSize) + 1;
        const startBgCol = 0;
        const endBgCol = Math.ceil(canvas.width / bgSize) + 1;

        ctx.save();
        ctx.globalAlpha = 0.5; // Faded alpha instead of heavy blur to fix lag
        
        for (let r = startBgRow; r <= endBgRow; r++) {
            for (let c = startBgCol; c < endBgCol; c++) {
                const x = c * bgSize;
                const y = r * bgSize - state.cameraY;
                
                const normalR = r / 2;
                let img = images.stone;
                
                if (state.currentWorldId === 'world2') {
                    if (normalR < 5) {
                        img = null;
                    } else if (normalR < 9) {
                        img = images.sand;
                    } else {
                        img = images.sandstone;
                    }
                } else {
                    if (normalR < 5) {
                        img = images.dirt;
                    } else {
                        let isDeepslate = false;
                        // Calculate relative game column to align deepslate border properly
                        const gameCol = (x - offsetX) / blockSize;
                        const offset = Math.sin(gameCol * 0.8) * 5 + Math.cos(gameCol * 1.5) * 3;
                        const boundary = 125 + offset;
                        if (normalR >= boundary) {
                            isDeepslate = true;
                        }
                        if (isDeepslate) img = images.deepslate;
                    }
                }
                
                if (img && img.complete && img.naturalHeight !== 0) {
                    ctx.drawImage(img, x, y, bgSize + 1, bgSize + 1);
                    if (normalR >= 255) {
                        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
                        ctx.fillRect(x, y, bgSize + 1, bgSize + 1);
                    }
                } else {
                    ctx.fillStyle = (normalR >= 120) ? '#222' : '#555';
                    ctx.fillRect(x, y, bgSize + 1, bgSize + 1);
                }
            }
        }
        ctx.restore();
        
        if (state.currentWorldId === 'world1') {
            const currentDepthR = (state.cameraY + canvas.height/2) / blockSize;
            const depthDarkness = Math.max(0, Math.min(1, currentDepthR / 400));
            const totalDarkness = 0.4 + depthDarkness * 0.6;
            
            if (totalDarkness > 0) {
                ctx.fillStyle = `rgba(0, 0, 0, ${totalDarkness})`;
                // Extend darkness across the entire screen
                ctx.fillRect(0, ugTop, canvas.width, canvas.height - ugTop);
            }
        }
    }

    const startRow = Math.max(0, Math.floor(state.cameraY / blockSize));
    const endRow = startRow + Math.ceil(canvas.height / blockSize) + 1;

    for (let r = startRow; r <= endRow; r++) {
        for (let c = 0; c < CONFIG.totalCols; c++) {
            const x = offsetX + c * blockSize;
            const y = r * blockSize - state.cameraY;

            if (c === 0 || c === CONFIG.totalCols - 1) {
                // Unbreakable border walls
                ctx.fillStyle = '#333';
                ctx.fillRect(x, y, blockSize, blockSize);
                ctx.strokeStyle = '#222';
                ctx.strokeRect(x, y, blockSize, blockSize);
                
                const depthDarkness = Math.max(0, Math.min(1, r / 400));
                if (depthDarkness > 0) {
                    ctx.fillStyle = `rgba(0, 0, 0, ${depthDarkness})`;
                    ctx.fillRect(x, y, blockSize, blockSize);
                }
                continue;
            }

            const block = getBlock(c, r);
            if (block) {
                let img;
                if (block.type === 0) img = images.grass;
                else if (block.type === 1) img = images.dirt;
                else if (block.type === 2) img = images.stone;
                else if (block.type === 3) img = images.coal;
                else if (block.type === 4) img = images.iron_ore;
                else if (block.type === 5) img = images.gold_ore;
                else if (block.type === 6) img = images.deepslate;
                else if (block.type === 7) img = images.deepslate_coal;
                else if (block.type === 8) img = images.deepslate_iron;
                else if (block.type === 9) img = images.deepslate_gold;
                else if (block.type === 10) img = images.diamond_ore;
                else if (block.type === 11) img = images.deepslate_diamond;
                else if (block.type === 12) img = images.gold_block;
                else if (block.type === 13) img = images.ice;
                else if (block.type === 14) img = images.ruby_ore;
                else if (block.type === 15) img = images.deepslate_ruby_ore;
                else if (block.type === 16) img = images.sand;
                else if (block.type === 17) img = images.sandstone;
                else if (block.type === 18) img = images.sand_coal;
                else if (block.type === 19) img = images.sand_diamond;
                else if (block.type === 20) img = images.sand_iron;
                else if (block.type === 21) img = images.sand_sapphire;
                else if (block.type === 22) img = images.sandstone; // Stiff sandstone uses base texture with overlay

                if (img && img.complete && img.naturalHeight !== 0) {
                    ctx.drawImage(img, x, y, blockSize, blockSize);
                    if (state.currentWorldId === 'world2' && r >= 25) {
                        const darkFactor = Math.min(0.25, (r - 25) * 0.015);
                        ctx.fillStyle = `rgba(0, 0, 0, ${darkFactor})`;
                        ctx.fillRect(x, y, blockSize, blockSize);
                    }
                    if (r >= 255) {
                        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
                        ctx.fillRect(x, y, blockSize, blockSize);
                    }
                } else {
                    ctx.fillStyle = block.type === 0 ? '#4CAF50' : block.type === 1 ? '#795548' : (block.type === 3 || block.type === 7 || block.type === 18) ? '#111111' : (block.type === 4 || block.type === 8 || block.type === 20) ? '#E0E0E0' : (block.type === 5 || block.type === 9 || block.type === 12) ? '#FFD700' : (block.type === 6) ? '#424242' : (block.type === 10 || block.type === 11 || block.type === 19) ? '#00FFFF' : (block.type === 13) ? '#A5F2F3' : (block.type === 14 || block.type === 15) ? '#E0115F' : (block.type === 16) ? '#EEDD82' : (block.type === 17) ? '#D2B48C' : (block.type === 21) ? '#0f52ba' : (block.type === 22) ? '#b09472' : '#9E9E9E';
                    ctx.fillRect(x, y, blockSize, blockSize);
                }

                if (block.butterified) {
                    ctx.fillStyle = 'rgba(255, 255, 0, 0.4)';
                    ctx.fillRect(x, y, blockSize, blockSize);
                }
                if (block.lootMultiplier) {
                    ctx.fillStyle = 'rgba(0, 255, 0, 0.3)';
                    ctx.fillRect(x, y, blockSize, blockSize);
                }

                if (block.currentHp < block.hp && block.type !== 13) {
                    const damageRatio = 1 - (block.currentHp / block.hp);
                    const crackIndex = Math.max(0, Math.min(9, Math.floor(damageRatio * 10)));
                    const crackImg = images[`crack_${crackIndex}`];
                    
                    if (crackImg && crackImg.complete && crackImg.naturalHeight !== 0) {
                        ctx.drawImage(crackImg, x, y, blockSize, blockSize);
                    } else {
                        // Fallback if images are loading
                        ctx.fillStyle = `rgba(0, 0, 0, ${damageRatio * 0.5})`;
                        ctx.fillRect(x, y, blockSize, blockSize);
                    }
                }
                
                if (isBlockExposed(c, r)) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                    ctx.fillRect(x, y, blockSize, blockSize);
                }
            }
        }
    }

    // Render Pickaxe
    if (state.pickaxe.mode !== 'BROKEN') {
        ctx.save();
        
        let drawY = state.pickaxe.y;
        if (state.pickaxe.mode === 'SWEEPING') {
            drawY += Math.sin(time / 200) * 10;
        }
        
        ctx.translate(state.pickaxe.x, drawY - state.cameraY);
        
        let angle = 0;
        
        if (state.pickaxe.mode === 'PHYSICS') {
            angle = state.pickaxe.angle;
        } else if (state.pickaxe.mode === 'SWEEPING') {
            angle = Math.sin(time / 300) * 0.2; // idle wiggle
        }
        
        ctx.rotate(angle);
        
        let imgKey = state.equippedPickaxe === 'wood' ? 'pickaxe' : state.equippedPickaxe + '_pickaxe';
        if (state.equippedPickaxe === 'scorching') {
            imgKey = state.pickaxe.abilityActiveTimer > 0 ? 'scorch_pickaxe_ability' : 'scorch_pickaxe';
        } else if (state.equippedPickaxe === 'mithril') {
            imgKey = 'mithril_pickaxe';
        } else if (state.equippedPickaxe === 'glorite') {
            imgKey = 'glorite_pickaxe';
        } else if (state.equippedPickaxe === 'wood_scythe') {
            imgKey = 'wood_scythe';
        } else if (state.equippedPickaxe === 'stone_scythe') {
            imgKey = 'stone_scythe';
        } else if (state.equippedPickaxe === 'iron_scythe') {
            imgKey = 'iron_scythe';
        }
        
        let img = images[imgKey];
        
        if (state.equippedPickaxe === 'diamond' && state.pickaxe.mode === 'PHYSICS' && state.pickaxe.abilityActiveTimer > 0) {
            ctx.filter = 'drop-shadow(0 0 5px cyan)';
        } else if (state.equippedPickaxe === 'scorching' && state.pickaxe.mode === 'PHYSICS' && state.pickaxe.abilityActiveTimer > 0) {
            ctx.filter = 'drop-shadow(0 0 10px orange)';
        } else if (state.equippedPickaxe === 'mithril' && state.pickaxe.mode === 'PHYSICS' && state.pickaxe.ricochetTimer > 0) {
            ctx.filter = 'drop-shadow(0 0 10px #2196F3)';
        } else if (state.equippedPickaxe === 'glorite' && state.pickaxe.mode === 'PHYSICS' && state.pickaxe.ricochetTimer > 0) {
            ctx.filter = 'drop-shadow(0 0 12px #e040fb)';
        }
        
        let pSize = blockSize;
        if (state.equippedPickaxe === 'scorching' || state.equippedPickaxe === 'mithril' || state.equippedPickaxe === 'glorite' || state.equippedPickaxe === 'wood_scythe') {
            pSize = blockSize * 1.5; // Slightly larger pickaxe
        } else if (state.equippedPickaxe === 'stone_scythe' || state.equippedPickaxe === 'iron_scythe') {
            pSize = blockSize * 1.8;
        }
        
        if (img && img.complete && img.naturalHeight !== 0) {
            ctx.drawImage(img, -pSize/2, -pSize/2, pSize, pSize);
        } else {
            ctx.fillStyle = '#795548';
            ctx.fillRect(-4, -blockSize/2, 8, blockSize);
            ctx.fillStyle = '#9E9E9E';
            ctx.fillRect(-blockSize/2, -blockSize/2, blockSize, 10);
        }
        ctx.filter = 'none';
        ctx.restore();
    }

    // Render Boulders
    if (state.boulders) {
        ctx.fillStyle = '#5D4037'; // Dark brown boulder color
        for (let i = 0; i < state.boulders.length; i++) {
            let b = state.boulders[i];
            ctx.beginPath();
            ctx.arc(b.x, b.y - state.cameraY, blockSize * 1.5, 0, Math.PI * 2);
            ctx.fill();
            
            // Add some texture to boulder
            ctx.fillStyle = '#3E2723';
            ctx.beginPath();
            ctx.arc(b.x - blockSize*0.5, b.y - state.cameraY - blockSize*0.5, blockSize * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#5D4037'; // Reset
        }
    }

    // Spears rendering
    if (state.spears) {
        for (let s of state.spears) {
            ctx.save();
            ctx.translate(s.x, s.y - state.cameraY);
            if (s.angle) ctx.rotate(s.angle);
            if (images.spear && images.spear.complete) {
                const spSize = blockSize * 1.2; // smaller than the scythe
                ctx.drawImage(images.spear, -spSize/2, -spSize/2, spSize, spSize);
            } else {
                ctx.fillStyle = '#ccc';
                ctx.fillRect(-blockSize/4, -blockSize/2, blockSize/2, blockSize);
            }
            ctx.restore();
        }
    }

    // Minions rendering
    if (state.minions) {
        for (let m of state.minions) {
            ctx.save();
            ctx.translate(m.x, m.y - state.cameraY);
            if (m.angle) ctx.rotate(m.angle);
            ctx.filter = 'drop-shadow(0 0 5px cyan)';
            if (images.diamond_pickaxe && images.diamond_pickaxe.complete) {
                ctx.drawImage(images.diamond_pickaxe, -blockSize/2, -blockSize/2, blockSize, blockSize);
            }
            ctx.filter = 'none';
            ctx.restore();
        }
    }

    // Particles rendering
    for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 600 * dt; // gravity
        p.life -= dt * 2;
        
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y - state.cameraY, p.size, p.size);
        
        if (p.life <= 0) state.particles.splice(i, 1);
    }
    ctx.globalAlpha = 1.0;

    // World 2 Flashlight Darkness
    if (state.currentWorldId === 'world2') {
        const pickaxeR = state.pickaxe.y / blockSize;
        let w2Darkness = 0;
        if (pickaxeR >= 305) { // Altitude -300
            w2Darkness = Math.min(1, (pickaxeR - 305) / 20); // Reaches 1.0 at R=325 (Alt -320)
        }
        
        if (w2Darkness >= 1 && !state.flashlightOn) {
            state.flashlightOn = true;
            playFlashlightClick();
        } else if (w2Darkness < 0.9 && state.flashlightOn) {
            state.flashlightOn = false;
            playFlashlightClick();
        }

        if (w2Darkness > 0) {
            ctx.save();
            if (state.flashlightOn) {
                ctx.fillStyle = 'rgba(0, 0, 0, 1)';
                ctx.beginPath();
                ctx.rect(0, 0, canvas.width, canvas.height);
                
                const px = state.pickaxe.x;
                const py = state.pickaxe.y - state.cameraY;
                ctx.arc(px, py, 5 * blockSize, 0, Math.PI * 2, true); // Create a hole
                ctx.fill();
                
                const grad = ctx.createRadialGradient(px, py, 3 * blockSize, px, py, 5 * blockSize);
                grad.addColorStop(0, 'rgba(0,0,0,0)');
                grad.addColorStop(1, 'rgba(0,0,0,1)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(px, py, 5 * blockSize, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillStyle = `rgba(0, 0, 0, ${w2Darkness})`;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
            ctx.restore();
        }
    }

    // Global Announcement Rendering
    if (activeAnnouncement) {
        activeAnnouncement.timer -= dt;
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, canvas.height / 4 - 30, canvas.width, 60);
        
        ctx.fillStyle = '#ffca28';
        const fontSize = Math.max(16, Math.floor(canvas.width / 25));
        ctx.font = `${fontSize}px 'Minecraft Seven', monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'black';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        ctx.fillText(`[SERVER]: ${activeAnnouncement.text}`, canvas.width / 2, canvas.height / 4);
        ctx.restore();
        
        if (activeAnnouncement.timer <= 0) {
            activeAnnouncement = null;
        }
    }

    // Floating text rendering
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
        const ft = state.floatingTexts[i];
        ctx.fillStyle = ft.color;
        ctx.font = `${Math.floor(blockSize/2.8)}px 'Minecraft Seven', monospace`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 3;
        ctx.globalAlpha = ft.life;
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.globalAlpha = 1.0;

        ft.y += ft.vy;
        ft.life -= dt * 2;

        if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }

    requestAnimationFrame(render);
}

// --- Start System ---
async function start() {
    loadGame();
    await loadAssets();
    document.getElementById('loading').style.display = 'none';
    document.getElementById('start-overlay').style.display = 'flex';
}

document.getElementById('start-overlay').addEventListener('click', async (e) => {
    e.currentTarget.style.display = 'none';
    await initAudio();
    if (audioCtx && audioCtx.state === 'suspended') {
        await audioCtx.resume();
    }
    resize();
    state.cameraY = state.currentArea === 'deepslate' ? 164 * blockSize : 0;
    resetPickaxe();
    updateUI();
    playRandomBGM();
    requestAnimationFrame(render);
});

start();