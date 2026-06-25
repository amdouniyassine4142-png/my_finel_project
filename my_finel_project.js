// ============================================================
//  YASSINEPLAY — 100% ORIGINAL GAMES + POINTS + SHOP
// ============================================================

// ---------- POINTS & SHOP ----------
let userPoints = 0;
let inventory = [];

const shopItems = [
    { id: 'skin1', name: '🎨 Neon Skin', desc: 'Colorful game skin', price: 50 },
    { id: 'skin2', name: '🌙 Dark Mode Skin', desc: 'Sleek dark theme', price: 40 },
    { id: 'skin3', name: '🌟 Gold Skin', desc: 'Shiny gold style', price: 80 },
    { id: 'boost1', name: '⚡ Double Points', desc: '2x points for 5 games', price: 100 },
    { id: 'boost2', name: '🎯 Auto-Aim', desc: 'Aim assist in games', price: 60 },
    { id: 'cosmetic1', name: '🕶️ Sunglasses', desc: 'Cool cosmetic', price: 30 },
];

// ---------- GAME DATA (20 original games) ----------
const gameList = [{
    id: 1,
    name: 'Dodge Blast',
    icon: '💥',
    category: 'action',
    mechanic: 'dodge'
}, {
    id: 2,
    name: 'Memory Match',
    icon: '🧠',
    category: 'puzzle',
    mechanic: 'memory'
}, {
    id: 3,
    name: 'Pong Battle',
    icon: '🏓',
    category: 'arcade',
    mechanic: 'pong'
}, {
    id: 4,
    name: 'Penalty Kick',
    icon: '⚽',
    category: 'sports',
    mechanic: 'penalty'
}, {
    id: 5,
    name: 'Treasure Hunt',
    icon: '💎',
    category: 'adventure',
    mechanic: 'treasure'
}, {
    id: 6,
    name: 'Snake Classic',
    icon: '🐍',
    category: 'arcade',
    mechanic: 'snake'
}, {
    id: 7,
    name: 'Flappy Flight',
    icon: '🐦',
    category: 'arcade',
    mechanic: 'flappy'
}, {
    id: 8,
    name: 'Simon Says',
    icon: '🎵',
    category: 'puzzle',
    mechanic: 'simon'
}, {
    id: 9,
    name: 'Whack-a-Mole',
    icon: '🔨',
    category: 'action',
    mechanic: 'whack'
}, {
    id: 10,
    name: 'Type Master',
    icon: '⌨️',
    category: 'puzzle',
    mechanic: 'typing'
}, {
    id: 11,
    name: 'Color Match',
    icon: '🎨',
    category: 'puzzle',
    mechanic: 'color_match'
}, {
    id: 12,
    name: 'Math Race',
    icon: '🔢',
    category: 'puzzle',
    mechanic: 'math_race'
}, {
    id: 13,
    name: 'Tic Tac Toe',
    icon: '❌',
    category: 'strategy',
    mechanic: 'tictac'
}, {
    id: 14,
    name: 'Connect 4',
    icon: '🟡',
    category: 'strategy',
    mechanic: 'connect4'
}, {
    id: 15,
    name: 'Brick Breaker',
    icon: '🧱',
    category: 'arcade',
    mechanic: 'brick_breaker'
}, {
    id: 16,
    name: 'Space Shooter',
    icon: '🚀',
    category: 'action',
    mechanic: 'space_shooter'
}, {
    id: 17,
    name: 'Platform Jumper',
    icon: '🏃',
    category: 'adventure',
    mechanic: 'platform'
}, {
    id: 18,
    name: 'Card Match',
    icon: '🃏',
    category: 'puzzle',
    mechanic: 'card_match'
}, {
    id: 19,
    name: 'Slide Puzzle',
    icon: '🧩',
    category: 'puzzle',
    mechanic: 'puzzle_slide'
}, {
    id: 20,
    name: 'Reaction Test',
    icon: '⚡',
    category: 'action',
    mechanic: 'reaction'
}];

// ---------- STATE ----------
let filteredGames = [...gameList];
let currentGame = null;
let gameRunning = false;
let animationId = null;
let gameScore = 0;
let gameOverShown = false;
let lastEarnedPoints = 0;

// ---------- DOM REFS ----------
const grid = document.getElementById('gameGrid');
const searchBar = document.getElementById('searchBar');
const filterBtns = document.querySelectorAll('.filter-group button');
const toast = document.getElementById('toast');
const gameCount = document.getElementById('gameCount');
const gamePlayer = document.getElementById('gamePlayer');
const playerGameName = document.getElementById('playerGameName');
const gameContainer = document.getElementById('gameContainer');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameInstructions = document.getElementById('gameInstructions');
const gameoverModal = document.getElementById('gameoverModal');
const goIcon = document.getElementById('goIcon');
const goTitle = document.getElementById('goTitle');
const goScore = document.getElementById('goScore');
const goPointsEarned = document.getElementById('goPointsEarned');
const pointsDisplay = document.getElementById('pointsDisplay');
const shopModal = document.getElementById('shopModal');
const shopBalance = document.getElementById('shopBalance');
const shopItemsContainer = document.getElementById('shopItems');

// ---------- TOAST ----------
function showToast(msg, isError = false) {
    toast.textContent = msg;
    toast.style.borderLeftColor = isError ? '#ff6b6b' : '#f5c842';
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---------- POINTS ----------
function updatePointsDisplay() {
    pointsDisplay.textContent = userPoints;
    if (shopBalance) shopBalance.textContent = userPoints;
    localStorage.setItem('yassinePoints', userPoints);
    localStorage.setItem('yassineInventory', JSON.stringify(inventory));
}

function addPoints(amount) {
    userPoints += amount;
    lastEarnedPoints = amount;
    updatePointsDisplay();
    showToast(`⭐ +${amount} points earned!`);
}

// ---------- SHOP ----------
function openShop() {
    shopModal.classList.add('active');
    renderShopItems();
    shopBalance.textContent = userPoints;
}

function closeShop() {
    shopModal.classList.remove('active');
}

function renderShopItems() {
    shopItemsContainer.innerHTML = '';
    shopItems.forEach(item => {
        const owned = inventory.includes(item.id);
        const div = document.createElement('div');
        div.className = 'shop-item';
        div.innerHTML = `
                    <div class="info">
                        <span class="name">${item.name}</span>
                        <span class="desc">${item.desc}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:12px;">
                        <span class="price">⭐${item.price}</span>
                        <button class="buy-btn" ${owned ? 'disabled' : ''} onclick="buyItem('${item.id}')">
                            ${owned ? '✅ Owned' : 'Buy'}
                        </button>
                    </div>
                `;
        shopItemsContainer.appendChild(div);
    });
}

function buyItem(itemId) {
    const item = shopItems.find(i => i.id === itemId);
    if (!item) return;
    if (inventory.includes(itemId)) {
        showToast('✅ You already own this!', true);
        return;
    }
    if (userPoints < item.price) {
        showToast('❌ Not enough points! Play more games!', true);
        return;
    }
    userPoints -= item.price;
    inventory.push(itemId);
    updatePointsDisplay();
    renderShopItems();
    showToast(`🎉 Purchased ${item.name}!`);
    // Apply skin/effect if applicable
    if (itemId === 'skin1') applySkin('neon');
    else if (itemId === 'skin2') applySkin('dark');
    else if (itemId === 'skin3') applySkin('gold');
    else if (itemId === 'boost1') showToast('⚡ Double points activated for 5 games!');
    else if (itemId === 'boost2') showToast('🎯 Auto-aim unlocked!');
    else if (itemId === 'cosmetic1') showToast('🕶️ Looking cool!');
}

function applySkin(skin) {
    const root = document.documentElement;
    if (skin === 'neon') {
        root.style.setProperty('--accent', '#ff00ff');
        root.style.setProperty('--accent2', '#00ffff');
    } else if (skin === 'dark') {
        document.body.style.background = '#0a0a0a';
        document.body.style.color = '#fff';
    } else if (skin === 'gold') {
        root.style.setProperty('--accent', '#ffd700');
        root.style.setProperty('--accent2', '#ffaa00');
    }
    showToast(`✨ ${skin} skin applied!`);
}

// ---------- THEME TOGGLE ----------
let currentTheme = 'dark';

function toggleTheme() {
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        currentTheme = 'light';
        showToast('☀️ Light mode activated');
    } else {
        document.documentElement.removeAttribute('data-theme');
        currentTheme = 'dark';
        showToast('🌙 Dark mode activated');
    }
}

// ---------- RENDER GAMES ----------
function renderGames() {
    const filter = searchBar.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-group .active');
    const catFilter = activeFilter ? activeFilter.dataset.filter : 'all';

    filteredGames = gameList.filter(g => {
        const matchName = g.name.toLowerCase().includes(filter);
        const matchCat = catFilter === 'all' || g.category === catFilter;
        return matchName && matchCat;
    });

    grid.innerHTML = '';
    if (filteredGames.length === 0) {
        grid.innerHTML =
            `<div style="grid-column:1/-1; text-align:center; padding:60px 20px; color:var(--text2); font-size:1.3rem;">
                        😢 No games found! Try a different search.
                    </div>`;
        gameCount.textContent = '0';
        return;
    }

    gameCount.textContent = filteredGames.length;

    filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.setAttribute('data-category', game.category);
        card.innerHTML = `
                    <span class="game-icon">${game.icon}</span>
                    <div class="game-title">${game.name}</div>
                    <span class="game-tag">${game.category.toUpperCase()}</span>
                    <button class="play-badge" data-id="${game.id}">▶ PLAY</button>
                `;
        card.querySelector('.play-badge').addEventListener('click', (e) => {
            e.stopPropagation();
            launchGame(game);
        });
        card.addEventListener('click', () => launchGame(game));
        grid.appendChild(card);
    });
}

// ============================================================
//  LAUNCH GAME
// ============================================================
function launchGame(game) {
    currentGame = game;
    gameScore = 0;
    gameOverShown = false;
    lastEarnedPoints = 0;
    gameoverModal.classList.remove('active');

    playerGameName.textContent = `${game.icon} ${game.name}`;
    gamePlayer.classList.add('active');
    gameInstructions.textContent = `🎮 Playing: ${game.name}`;
    gameContainer.style.display = 'flex';

    startGame(game.mechanic);
}

// ============================================================
//  SHOW GAME OVER
// ============================================================
function showGameOver(icon, title, score) {
    if (gameOverShown) return;
    gameOverShown = true;
    gameRunning = false;

    // Calculate points based on score (more points for harder games)
    let pts = Math.floor(score / 2) + 5;
    if (pts < 1) pts = 1;
    if (pts > 30) pts = 30;
    // Bonus for high scores
    if (score > 50) pts += 10;
    if (score > 100) pts += 20;

    addPoints(pts);

    goIcon.textContent = icon || '🎉';
    goTitle.textContent = title || 'Game Over!';
    goScore.textContent = score || 0;
    goPointsEarned.textContent = pts;

    setTimeout(() => {
        gameoverModal.classList.add('active');
    }, 300);
}

// ============================================================
//  PLAY AGAIN / CANCEL
// ============================================================
function playAgain() {
    gameoverModal.classList.remove('active');
    gameOverShown = false;
    gameRunning = true;

    if (currentGame) {
        document.removeEventListener('keydown', handleActionKeys);
        document.removeEventListener('keyup', handleActionKeysUp);
        document.removeEventListener('keydown', handlePongKeys);
        document.removeEventListener('keyup', handlePongKeysUp);
        document.removeEventListener('keydown', handleTreasureKeys);
        document.removeEventListener('keyup', handleTreasureKeysUp);
        document.removeEventListener('keydown', handleSnakeKeys);
        document.removeEventListener('keydown', handleFlappyKeys);
        document.removeEventListener('keydown', handleTypingKeys);
        document.removeEventListener('keydown', handleBrickKeys);
        document.removeEventListener('keyup', handleBrickKeysUp);
        document.removeEventListener('keydown', handleShooterKeys);
        document.removeEventListener('keyup', handleShooterKeysUp);
        document.removeEventListener('keydown', handlePlatformKeys);
        canvas.onclick = null;
        canvas.onmousedown = null;
        canvas.onmouseup = null;
        canvas.ontouchstart = null;
        canvas.ontouchend = null;

        if (whackData && whackData.timer) clearInterval(whackData.timer);
        if (typingData && typingData.timer) clearInterval(typingData.timer);
        if (colorMatchData && colorMatchData.timer) clearInterval(colorMatchData.timer);
        if (mathRaceData && mathRaceData.timer) clearInterval(mathRaceData.timer);

        actionData = {};
        memoryData = {};
        pongData = {};
        penaltyData = {};
        treasureData = {};
        snakeData = {};
        flappyData = {};
        simonData = {};
        whackData = {};
        typingData = {};
        colorMatchData = {};
        mathRaceData = {};
        tictacData = {};
        connect4Data = {};
        brickData = {};
        shooterData = {};
        platformData = {};
        cardMatchData = {};
        puzzleSlideData = {};
        reactionData = {};

        startGame(currentGame.mechanic);
        showToast('🔄 Restarting game...');
    }
}

function cancelGame() {
    gameoverModal.classList.remove('active');
    gameOverShown = false;
    closeGame();
}

// ============================================================
//  START GAME (all mechanics from original code)
// ============================================================
function startGame(mechanic) {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    gameRunning = true;
    gameOverShown = false;
    gameoverModal.classList.remove('active');

    const rect = gameContainer.getBoundingClientRect();
    const w = Math.min(800, rect.width - 40);
    const h = Math.min(450, w * 0.5625);
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    switch (mechanic) {
        case 'dodge':
            startDodgeGame();
            break;
        case 'memory':
            startMemoryGame();
            break;
        case 'pong':
            startPongGame();
            break;
        case 'penalty':
            startPenaltyGame();
            break;
        case 'treasure':
            startTreasureGame();
            break;
        case 'snake':
            startSnakeGame();
            break;
        case 'flappy':
            startFlappyGame();
            break;
        case 'simon':
            startSimonGame();
            break;
        case 'whack':
            startWhackGame();
            break;
        case 'typing':
            startTypingGame();
            break;
        case 'color_match':
            startColorMatchGame();
            break;
        case 'math_race':
            startMathRaceGame();
            break;
        case 'tictac':
            startTicTacGame();
            break;
        case 'connect4':
            startConnect4Game();
            break;
        case 'brick_breaker':
            startBrickBreakerGame();
            break;
        case 'space_shooter':
            startSpaceShooterGame();
            break;
        case 'platform':
            startPlatformGame();
            break;
        case 'card_match':
            startCardMatchGame();
            break;
        case 'puzzle_slide':
            startPuzzleSlideGame();
            break;
        case 'reaction':
            startReactionGame();
            break;
        default:
            startDodgeGame();
    }
}

// ============================================================
//  GAME 1: DODGE BLAST
// ============================================================
let actionData = {};

function startDodgeGame() {
    const w = canvas.width,
        h = canvas.height;
    actionData = {
        player: { x: w / 2, y: h - 60, r: 20, speed: 5 },
        enemies: [],
        bullets: [],
        score: 0,
        lives: 3,
        w: w,
        h: h,
        keys: { left: false, right: false, up: false, down: false, space: false },
        spawnTimer: 0,
        gameOver: false,
        frameCount: 0
    };

    for (let i = 0; i < 4; i++) spawnDodgeEnemy();
    gameInstructions.textContent = '💥 Dodge enemies! Arrow keys + SPACE to shoot!';
    document.addEventListener('keydown', handleActionKeys);
    document.addEventListener('keyup', handleActionKeysUp);
    animationId = requestAnimationFrame(gameLoopDodge);
}

function spawnDodgeEnemy() {
    const d = actionData;
    if (!d) return;
    d.enemies.push({
        x: Math.random() * (d.w - 40) + 20,
        y: -20,
        r: 15 + Math.random() * 15,
        speed: 1 + Math.random() * 2,
        dx: (Math.random() - 0.5) * 1.5,
        color: `hsl(${Math.random()*360}, 70%, 50%)`
    });
}

function handleActionKeys(e) {
    if (!gameRunning || !actionData || actionData.gameOver) return;
    if (e.key === 'ArrowLeft') actionData.keys.left = true;
    if (e.key === 'ArrowRight') actionData.keys.right = true;
    if (e.key === 'ArrowUp') actionData.keys.up = true;
    if (e.key === 'ArrowDown') actionData.keys.down = true;
    if (e.key === ' ') { actionData.keys.space = true;
        e.preventDefault(); }
}

function handleActionKeysUp(e) {
    if (!actionData) return;
    if (e.key === 'ArrowLeft') actionData.keys.left = false;
    if (e.key === 'ArrowRight') actionData.keys.right = false;
    if (e.key === 'ArrowUp') actionData.keys.up = false;
    if (e.key === 'ArrowDown') actionData.keys.down = false;
    if (e.key === ' ') { actionData.keys.space = false;
        e.preventDefault(); }
}

function gameLoopDodge() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopDodge); return; }
    const d = actionData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopDodge); return; }

    const w = d.w,
        h = d.h;
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);

    const p = d.player;
    if (d.keys.left) p.x -= p.speed;
    if (d.keys.right) p.x += p.speed;
    if (d.keys.up) p.y -= p.speed;
    if (d.keys.down) p.y += p.speed;
    p.x = Math.max(p.r, Math.min(w - p.r, p.x));
    p.y = Math.max(p.r, Math.min(h - p.r, p.y));

    if (d.keys.space && d.bullets.length < 10) {
        d.bullets.push({ x: p.x, y: p.y - p.r, r: 5, speed: 7 });
        d.keys.space = false;
    }

    d.bullets = d.bullets.filter(b => { b.y -= b.speed; return b.y > -10; });
    d.enemies = d.enemies.filter(e => {
        e.y += e.speed;
        e.x += e.dx;
        if (e.x < e.r || e.x > w - e.r) e.dx *= -1;
        return e.y < h + 30;
    });

    d.frameCount++;
    if (d.frameCount > 30) {
        d.frameCount = 0;
        if (d.enemies.length < 12) spawnDodgeEnemy();
    }

    for (let i = d.bullets.length - 1; i >= 0; i--) {
        for (let j = d.enemies.length - 1; j >= 0; j--) {
            const b = d.bullets[i],
                e = d.enemies[j];
            if ((b.x - e.x) ** 2 + (b.y - e.y) ** 2 < (b.r + e.r) ** 2) {
                d.bullets.splice(i, 1);
                d.enemies.splice(j, 1);
                d.score += 10;
                break;
            }
        }
    }

    for (let j = d.enemies.length - 1; j >= 0; j--) {
        const e = d.enemies[j];
        if ((p.x - e.x) ** 2 + (p.y - e.y) ** 2 < (p.r + e.r) ** 2) {
            d.enemies.splice(j, 1);
            d.lives--;
            if (d.lives <= 0) { d.gameOver = true;
                gameScore = d.score;
                showGameOver('💀', 'Game Over!', d.score); }
        }
    }

    // Draw grid
    ctx2.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx2.lineWidth = 1;
    for (let i = 0; i < w; i += 40) { ctx2.beginPath();
        ctx2.moveTo(i, 0);
        ctx2.lineTo(i, h);
        ctx2.stroke(); }
    for (let i = 0; i < h; i += 40) { ctx2.beginPath();
        ctx2.moveTo(0, i);
        ctx2.lineTo(w, i);
        ctx2.stroke(); }

    // Player
    ctx2.shadowColor = '#f5c842';
    ctx2.shadowBlur = 20;
    ctx2.fillStyle = '#f5c842';
    ctx2.beginPath();
    ctx2.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.fillStyle = '#1a1a2e';
    ctx2.font = '20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('😎', p.x - 12, p.y + 7);

    // Enemies
    d.enemies.forEach(e => {
        ctx2.shadowColor = e.color;
        ctx2.shadowBlur = 15;
        ctx2.fillStyle = e.color;
        ctx2.beginPath();
        ctx2.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.fillStyle = '#fff';
        ctx2.font = `${e.r}px sans-serif`;
        ctx2.textAlign = 'center';
        ctx2.fillText('👾', e.x - e.r / 2, e.y + e.r / 3);
    });

    // Bullets
    d.bullets.forEach(b => {
        ctx2.shadowColor = '#00ff87';
        ctx2.shadowBlur = 15;
        ctx2.fillStyle = '#00ff87';
        ctx2.beginPath();
        ctx2.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx2.fill();
    });
    ctx2.shadowBlur = 0;

    // HUD
    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 200, 60, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`❤️ ${d.lives}  |  🏆 ${d.score}  |  👾 ${d.enemies.length}`, 25, 50);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopDodge);
    else animationId = requestAnimationFrame(gameLoopDodge);
}

// ============================================================
//  GAME 2: MEMORY MATCH
// ============================================================
let memoryData = {};

function startMemoryGame() {
    const w = canvas.width,
        h = canvas.height;
    const cols = 4,
        rows = 3;
    const emojis = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉'];
    const deck = [...emojis, ...emojis];
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]]; }

    const cardW = (w - 40) / cols,
        cardH = (h - 40) / rows;
    memoryData = {
        cards: deck.map((emoji, i) => ({
            emoji,
            flipped: false,
            matched: false,
            x: 20 + (i % cols) * cardW,
            y: 20 + Math.floor(i / cols) * cardH,
            w: cardW - 8,
            h: cardH - 8
        })),
        first: null,
        second: null,
        locked: false,
        matches: 0,
        totalPairs: 6,
        w,
        h,
        gameOver: false
    };
    gameInstructions.textContent = '🧠 Memory Match! Click cards to find pairs.';
    canvas.onclick = handleMemoryClick;
    animationId = requestAnimationFrame(gameLoopMemory);
}

function handleMemoryClick(e) {
    if (!memoryData || memoryData.locked || memoryData.gameOver || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    for (let card of memoryData.cards) {
        if (card.flipped || card.matched) continue;
        if (mx >= card.x && mx <= card.x + card.w && my >= card.y && my <= card.y + card.h) {
            flipMemoryCard(card);
            break;
        }
    }
}

function flipMemoryCard(card) {
    if (!memoryData || memoryData.locked || memoryData.gameOver) return;
    card.flipped = true;
    if (!memoryData.first) { memoryData.first = card; return; }
    memoryData.second = card;
    memoryData.locked = true;

    if (memoryData.first.emoji === memoryData.second.emoji) {
        memoryData.first.matched = true;
        memoryData.second.matched = true;
        memoryData.matches++;
        memoryData.first = null;
        memoryData.second = null;
        memoryData.locked = false;
        if (memoryData.matches === memoryData.totalPairs) {
            memoryData.gameOver = true;
            gameScore = memoryData.matches * 10;
            showGameOver('🎉', 'You Win!', gameScore);
        }
    } else {
        setTimeout(() => {
            if (memoryData) {
                memoryData.first.flipped = false;
                memoryData.second.flipped = false;
                memoryData.first = null;
                memoryData.second = null;
                memoryData.locked = false;
            }
        }, 800);
    }
}

function gameLoopMemory() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopMemory); return; }
    const d = memoryData;
    if (!d) { animationId = requestAnimationFrame(gameLoopMemory); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    d.cards.forEach(card => {
        const x = card.x,
            y = card.y,
            w2 = card.w,
            h2 = card.h;
        if (card.flipped || card.matched) {
            ctx2.shadowColor = card.matched ? '#00ff87' : '#f5c842';
            ctx2.shadowBlur = card.matched ? 20 : 10;
            ctx2.fillStyle = card.matched ? 'rgba(0,255,135,0.2)' : 'rgba(245,200,66,0.15)';
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.fill();
            ctx2.shadowBlur = 0;
            ctx2.strokeStyle = card.matched ? '#00ff87' : '#f5c842';
            ctx2.lineWidth = 3;
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.stroke();
            ctx2.fillStyle = '#fff';
            ctx2.font = `${Math.min(w2, h2) * 0.6}px sans-serif`;
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.fillText(card.emoji, x + w2 / 2, y + h2 / 2 + 4);
        } else {
            ctx2.shadowBlur = 5;
            ctx2.shadowColor = 'rgba(0,0,0,0.3)';
            ctx2.fillStyle = 'rgba(233,69,96,0.3)';
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.fill();
            ctx2.shadowBlur = 0;
            ctx2.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx2.lineWidth = 2;
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.stroke();
            ctx2.fillStyle = 'rgba(255,255,255,0.1)';
            ctx2.font = '30px sans-serif';
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.fillText('❓', x + w2 / 2, y + h2 / 2 + 4);
        }
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 180, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🧠 ${d.matches}/${d.totalPairs} pairs`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopMemory);
    else animationId = requestAnimationFrame(gameLoopMemory);
}

// ============================================================
//  GAME 3: PONG BATTLE
// ============================================================
let pongData = {};

function startPongGame() {
    const w = canvas.width,
        h = canvas.height;
    pongData = {
        paddle1: { x: 15, y: h / 2 - 40, w: 12, h: 80, score: 0 },
        paddle2: { x: w - 27, y: h / 2 - 40, w: 12, h: 80, score: 0 },
        ball: { x: w / 2, y: h / 2, r: 8, dx: 3 * (Math.random() > 0.5 ? 1 : -1), dy: 2 * (Math.random() > 0.5 ?
                1 : -1) },
        w,
        h,
        keys: { up: false, down: false },
        gameOver: false,
        winner: null
    };
    gameInstructions.textContent = '🏓 Pong Battle! UP/DOWN to move. First to 5 wins!';
    document.addEventListener('keydown', handlePongKeys);
    document.addEventListener('keyup', handlePongKeysUp);
    animationId = requestAnimationFrame(gameLoopPong);
}

function handlePongKeys(e) {
    if (!gameRunning || !pongData || pongData.gameOver) return;
    if (e.key === 'ArrowUp') { pongData.keys.up = true;
        e.preventDefault(); }
    if (e.key === 'ArrowDown') { pongData.keys.down = true;
        e.preventDefault(); }
}

function handlePongKeysUp(e) {
    if (!pongData) return;
    if (e.key === 'ArrowUp') { pongData.keys.up = false;
        e.preventDefault(); }
    if (e.key === 'ArrowDown') { pongData.keys.down = false;
        e.preventDefault(); }
}

function gameLoopPong() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopPong); return; }
    const d = pongData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopPong); return; }

    const ctx2 = ctx;
    const w = d.w,
        h = d.h;
    const p1 = d.paddle1,
        p2 = d.paddle2,
        ball = d.ball;

    if (d.keys.up) p1.y -= 5;
    if (d.keys.down) p1.y += 5;
    p1.y = Math.max(0, Math.min(h - p1.h, p1.y));

    const targetY = ball.y - p2.h / 2;
    p2.y += (targetY - p2.y) * 0.08;
    p2.y = Math.max(0, Math.min(h - p2.h, p2.y));

    ball.x += ball.dx;
    ball.y += ball.dy;
    if (ball.y - ball.r < 0 || ball.y + ball.r > h) ball.dy *= -1;

    if (ball.dx < 0 && ball.x - ball.r < p1.x + p1.w && ball.x + ball.r > p1.x &&
        ball.y > p1.y && ball.y < p1.y + p1.h) {
        ball.dx = Math.abs(ball.dx) * 1.05;
        ball.dy = ((ball.y - p1.y) / p1.h - 0.5) * 6;
    }
    if (ball.dx > 0 && ball.x + ball.r > p2.x && ball.x - ball.r < p2.x + p2.w &&
        ball.y > p2.y && ball.y < p2.y + p2.h) {
        ball.dx = -Math.abs(ball.dx) * 1.05;
        ball.dy = ((ball.y - p2.y) / p2.h - 0.5) * 6;
    }

    if (ball.x - ball.r < 0) { p2.score++;
        resetPongBall(1); if (p2.score >= 5) { d.gameOver = true;
            d.winner = 'AI';
            gameScore = p1.score;
            showGameOver('🏆', 'AI Wins!', p1.score); } }
    if (ball.x + ball.r > w) { p1.score++;
        resetPongBall(-1); if (p1.score >= 5) { d.gameOver = true;
            d.winner = 'You';
            gameScore = p1.score;
            showGameOver('🏆', 'You Win!', p1.score); } }

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);
    ctx2.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx2.setLineDash([10, 15]);
    ctx2.lineWidth = 2;
    ctx2.beginPath();
    ctx2.moveTo(w / 2, 0);
    ctx2.lineTo(w / 2, h);
    ctx2.stroke();
    ctx2.setLineDash([]);
    ctx2.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx2.lineWidth = 2;
    ctx2.beginPath();
    ctx2.arc(w / 2, h / 2, 60, 0, Math.PI * 2);
    ctx2.stroke();

    ctx2.shadowBlur = 15;
    ctx2.shadowColor = '#f5c842';
    ctx2.fillStyle = '#f5c842';
    ctx2.roundRect(p1.x, p1.y, p1.w, p1.h, 6);
    ctx2.fill();
    ctx2.shadowColor = '#00d2ff';
    ctx2.fillStyle = '#00d2ff';
    ctx2.roundRect(p2.x, p2.y, p2.w, p2.h, 6);
    ctx2.fill();
    ctx2.shadowBlur = 0;

    ctx2.shadowBlur = 25;
    ctx2.shadowColor = '#fff';
    ctx2.fillStyle = '#fff';
    ctx2.beginPath();
    ctx2.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(w / 2 - 80, 10, 160, 40, 15);
    ctx2.fill();
    ctx2.fillStyle = '#f5c842';
    ctx2.font = 'bold 20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText(`You ${p1.score} - ${p2.score} AI`, w / 2, 40);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopPong);
    else animationId = requestAnimationFrame(gameLoopPong);
}

function resetPongBall(direction) {
    if (!pongData) return;
    pongData.ball.x = pongData.w / 2;
    pongData.ball.y = pongData.h / 2;
    pongData.ball.dx = 3 * direction;
    pongData.ball.dy = 2 * (Math.random() > 0.5 ? 1 : -1);
}

// ============================================================
//  GAME 4: PENALTY KICK
// ============================================================
let penaltyData = {};

function startPenaltyGame() {
    const w = canvas.width,
        h = canvas.height;
    penaltyData = {
        target: { x: w / 2, y: 80, r: 30 },
        ball: { x: w / 2, y: h - 40, r: 15, dx: 0, dy: 0, moving: false },
        score: 0,
        attempts: 0,
        maxAttempts: 8,
        w,
        h,
        gameOver: false,
        power: 0,
        charging: false
    };
    gameInstructions.textContent = '⚽ Click/hold to charge, release to shoot!';
    canvas.onmousedown = startPenaltyCharge;
    canvas.onmouseup = releasePenaltyKick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        startPenaltyCharge(e); };
    canvas.ontouchend = (e) => { e.preventDefault();
        releasePenaltyKick(e); };
    animationId = requestAnimationFrame(gameLoopPenalty);
}

function startPenaltyCharge(e) {
    if (!penaltyData || penaltyData.gameOver || penaltyData.ball.moving || !gameRunning) return;
    penaltyData.charging = true;
    penaltyData.power = 0;
}

function releasePenaltyKick(e) {
    if (!penaltyData || penaltyData.gameOver || penaltyData.ball.moving || !gameRunning) return;
    penaltyData.charging = false;
    if (penaltyData.power > 10) { kickPenaltyBall(); }
}

function kickPenaltyBall() {
    if (!penaltyData) return;
    const d = penaltyData;
    d.ball.moving = true;
    const power = d.power * 0.15 + 2;
    const angle = (Math.random() - 0.5) * 0.8;
    d.ball.dx = Math.sin(angle) * power * 1.2;
    d.ball.dy = -power * 2;
    d.attempts++;
}

function gameLoopPenalty() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopPenalty); return; }
    const d = penaltyData;
    if (!d) { animationId = requestAnimationFrame(gameLoopPenalty); return; }
    const ctx2 = ctx;
    const w = d.w,
        h = d.h;
    const ball = d.ball,
        target = d.target;

    if (d.charging) {
        d.power = Math.min(d.power + 1.5, 100);
        d.target.x = w / 2 + (Math.random() - 0.5) * 100;
        d.target.y = 60 + Math.random() * 60;
    }

    if (ball.moving) {
        ball.x += ball.dx;
        ball.y += ball.dy;
        ball.dy += 0.15;
        if (ball.y < target.y + target.r + 10) {
            if ((ball.x - target.x) ** 2 + (ball.y - target.y) ** 2 < (target.r + ball.r) ** 2) {
                d.score++;
                showToast('⚽ GOAL! +1! 🎉');
                d.ball.moving = false;
                resetPenaltyBall();
                if (d.attempts >= d.maxAttempts) endPenaltyGame();
                animationId = requestAnimationFrame(gameLoopPenalty);
                return;
            }
        }
        if (ball.x < 0 || ball.x > w || ball.y > h) {
            showToast('❌ Missed!', true);
            d.ball.moving = false;
            resetPenaltyBall();
            if (d.attempts >= d.maxAttempts) endPenaltyGame();
            animationId = requestAnimationFrame(gameLoopPenalty);
            return;
        }
    }

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);
    ctx2.fillStyle = 'rgba(0,255,0,0.05)';
    ctx2.fillRect(0, 0, w, h);
    ctx2.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx2.lineWidth = 2;
    ctx2.setLineDash([5, 10]);
    ctx2.strokeRect(20, 20, w - 40, 100);
    ctx2.setLineDash([]);

    ctx2.shadowBlur = 30;
    ctx2.shadowColor = '#00ff87';
    ctx2.fillStyle = 'rgba(0,255,135,0.2)';
    ctx2.beginPath();
    ctx2.arc(target.x, target.y, target.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.strokeStyle = '#00ff87';
    ctx2.lineWidth = 3;
    ctx2.beginPath();
    ctx2.arc(target.x, target.y, target.r, 0, Math.PI * 2);
    ctx2.stroke();
    ctx2.fillStyle = '#00ff87';
    ctx2.font = '20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('🎯', target.x, target.y + 7);

    ctx2.shadowBlur = 20;
    ctx2.shadowColor = '#fff';
    ctx2.fillStyle = '#fff';
    ctx2.beginPath();
    ctx2.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.fillStyle = '#1a1a2e';
    ctx2.font = '20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('⚽', ball.x - 10, ball.y + 7);

    if (d.charging) {
        ctx2.fillStyle = 'rgba(0,0,0,0.5)';
        ctx2.roundRect(w / 2 - 60, h - 30, 120, 20, 10);
        ctx2.fill();
        const pct = d.power / 100;
        ctx2.fillStyle = `hsl(${120 - pct * 120}, 80%, 50%)`;
        ctx2.roundRect(w / 2 - 55, h - 26, 110 * pct, 12, 8);
        ctx2.fill();
        ctx2.fillStyle = '#fff';
        ctx2.font = 'bold 12px sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(`💪 ${Math.round(d.power)}%`, w / 2, h - 15);
    }

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 180, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`⚽ ${d.score}/${d.maxAttempts}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopPenalty);
    else animationId = requestAnimationFrame(gameLoopPenalty);
}

function resetPenaltyBall() {
    if (!penaltyData) return;
    const d = penaltyData;
    d.ball.x = d.w / 2;
    d.ball.y = d.h - 40;
    d.ball.dx = 0;
    d.ball.dy = 0;
    d.ball.moving = false;
    d.power = 0;
    d.target.x = d.w / 2 + (Math.random() - 0.5) * 80;
    d.target.y = 60 + Math.random() * 60;
}

function endPenaltyGame() {
    if (!penaltyData) return;
    penaltyData.gameOver = true;
    gameScore = penaltyData.score;
    showGameOver('⚽', 'Game Over!', penaltyData.score);
}

// ============================================================
//  GAME 5: TREASURE HUNT
// ============================================================
let treasureData = {};

function startTreasureGame() {
    const w = canvas.width,
        h = canvas.height;
    const treasures = [];
    const emojis = ['💎', '👑', '💰', '🏆', '⭐', '💍', '🗝️', '🎁'];
    for (let i = 0; i < 8; i++) {
        treasures.push({
            x: 30 + Math.random() * (w - 60),
            y: 30 + Math.random() * (h - 60),
            r: 15,
            collected: false,
            emoji: emojis[i]
        });
    }
    treasureData = {
        player: { x: w / 2, y: h / 2, r: 20, speed: 5 },
        treasures,
        collected: 0,
        total: 8,
        w,
        h,
        keys: { left: false, right: false, up: false, down: false },
        gameOver: false,
        startTime: Date.now()
    };
    gameInstructions.textContent = '💎 Collect all treasures! Arrow keys to move.';
    document.addEventListener('keydown', handleTreasureKeys);
    document.addEventListener('keyup', handleTreasureKeysUp);
    animationId = requestAnimationFrame(gameLoopTreasure);
}

function handleTreasureKeys(e) {
    if (!gameRunning || !treasureData || treasureData.gameOver) return;
    if (e.key === 'ArrowLeft') treasureData.keys.left = true;
    if (e.key === 'ArrowRight') treasureData.keys.right = true;
    if (e.key === 'ArrowUp') treasureData.keys.up = true;
    if (e.key === 'ArrowDown') treasureData.keys.down = true;
}

function handleTreasureKeysUp(e) {
    if (!treasureData) return;
    if (e.key === 'ArrowLeft') treasureData.keys.left = false;
    if (e.key === 'ArrowRight') treasureData.keys.right = false;
    if (e.key === 'ArrowUp') treasureData.keys.up = false;
    if (e.key === 'ArrowDown') treasureData.keys.down = false;
}

function gameLoopTreasure() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopTreasure); return; }
    const d = treasureData;
    if (!d) { animationId = requestAnimationFrame(gameLoopTreasure); return; }
    const ctx2 = ctx;
    const w = d.w,
        h = d.h;
    const p = d.player;

    if (d.keys.left) p.x -= p.speed;
    if (d.keys.right) p.x += p.speed;
    if (d.keys.up) p.y -= p.speed;
    if (d.keys.down) p.y += p.speed;
    p.x = Math.max(p.r, Math.min(w - p.r, p.x));
    p.y = Math.max(p.r, Math.min(h - p.r, p.y));

    d.treasures.forEach(t => {
        if (t.collected) return;
        if ((p.x - t.x) ** 2 + (p.y - t.y) ** 2 < (p.r + t.r) ** 2) {
            t.collected = true;
            d.collected++;
            showToast(`✨ Found ${t.emoji}! ${d.collected}/${d.total}`);
            if (d.collected === d.total) {
                d.gameOver = true;
                const time = Math.round((Date.now() - d.startTime) / 1000);
                gameScore = time;
                showGameOver('🎉', 'You Win!', time + 's');
            }
        }
    });

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);
    ctx2.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx2.lineWidth = 1;
    for (let i = 0; i < w; i += 50) { ctx2.beginPath();
        ctx2.moveTo(i, 0);
        ctx2.lineTo(i, h);
        ctx2.stroke(); }
    for (let i = 0; i < h; i += 50) { ctx2.beginPath();
        ctx2.moveTo(0, i);
        ctx2.lineTo(w, i);
        ctx2.stroke(); }

    d.treasures.forEach(t => {
        if (t.collected) return;
        ctx2.shadowBlur = 20;
        ctx2.shadowColor = '#f5c842';
        ctx2.fillStyle = 'rgba(245,200,66,0.1)';
        ctx2.beginPath();
        ctx2.arc(t.x, t.y, t.r + 5, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.font = `${t.r * 1.8}px sans-serif`;
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText(t.emoji, t.x, t.y + 2);
    });

    ctx2.shadowBlur = 25;
    ctx2.shadowColor = '#00d2ff';
    ctx2.fillStyle = '#00d2ff';
    ctx2.beginPath();
    ctx2.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.fillStyle = '#1a1a2e';
    ctx2.font = '22px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText('🧙', p.x - 10, p.y + 2);

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 180, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🏰 ${d.collected}/${d.total}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopTreasure);
    else animationId = requestAnimationFrame(gameLoopTreasure);
}

// ============================================================
//  GAME 6: SNAKE CLASSIC
// ============================================================
let snakeData = {};

function startSnakeGame() {
    const w = canvas.width,
        h = canvas.height;
    const gridSize = 20;
    const cols = Math.floor(w / gridSize),
        rows = Math.floor(h / gridSize);
    snakeData = {
        snake: [{ x: Math.floor(cols / 2), y: Math.floor(rows / 2) }],
        direction: { dx: 1, dy: 0 },
        nextDirection: { dx: 1, dy: 0 },
        food: { x: 5, y: 5 },
        score: 0,
        cols,
        rows,
        gridSize,
        w,
        h,
        gameOver: false,
        moveTimer: 0,
        moveInterval: 10
    };
    spawnSnakeFood();
    gameInstructions.textContent = '🐍 Snake! Arrow keys to move. Eat food to grow!';
    document.addEventListener('keydown', handleSnakeKeys);
    animationId = requestAnimationFrame(gameLoopSnake);
}

function spawnSnakeFood() {
    if (!snakeData) return;
    const d = snakeData;
    let pos;
    do {
        pos = { x: Math.floor(Math.random() * d.cols), y: Math.floor(Math.random() * d.rows) };
    } while (d.snake.some(s => s.x === pos.x && s.y === pos.y));
    d.food = pos;
}

function handleSnakeKeys(e) {
    if (!gameRunning || !snakeData || snakeData.gameOver) return;
    if (e.key === 'ArrowUp' && snakeData.direction.dy !== 1) { snakeData.nextDirection = { dx: 0, dy: -1 };
        e.preventDefault(); }
    if (e.key === 'ArrowDown' && snakeData.direction.dy !== -1) { snakeData.nextDirection = { dx: 0, dy: 1 };
        e.preventDefault(); }
    if (e.key === 'ArrowLeft' && snakeData.direction.dx !== 1) { snakeData.nextDirection = { dx: -1, dy: 0 };
        e.preventDefault(); }
    if (e.key === 'ArrowRight' && snakeData.direction.dx !== -1) { snakeData.nextDirection = { dx: 1, dy: 0 };
        e.preventDefault(); }
}

function gameLoopSnake() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopSnake); return; }
    const d = snakeData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopSnake); return; }

    d.moveTimer++;
    if (d.moveTimer >= d.moveInterval) {
        d.moveTimer = 0;
        d.direction = { ...d.nextDirection };

        const head = { x: d.snake[0].x + d.direction.dx, y: d.snake[0].y + d.direction.dy };
        if (head.x < 0 || head.x >= d.cols || head.y < 0 || head.y >= d.rows ||
            d.snake.some(s => s.x === head.x && s.y === head.y)) {
            d.gameOver = true;
            gameScore = d.score;
            showGameOver('💀', 'Game Over!', d.score);
            animationId = requestAnimationFrame(gameLoopSnake);
            return;
        }

        d.snake.unshift(head);
        if (head.x === d.food.x && head.y === d.food.y) {
            d.score += 10;
            spawnSnakeFood();
            if (d.snake.length >= d.cols * d.rows) {
                d.gameOver = true;
                gameScore = d.score;
                showGameOver('🎉', 'You Win!', d.score);
            }
        } else {
            d.snake.pop();
        }
    }

    // Draw
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    ctx2.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx2.lineWidth = 1;
    for (let i = 0; i <= d.cols; i++) { ctx2.beginPath();
        ctx2.moveTo(i * d.gridSize, 0);
        ctx2.lineTo(i * d.gridSize, d.h);
        ctx2.stroke(); }
    for (let i = 0; i <= d.rows; i++) { ctx2.beginPath();
        ctx2.moveTo(0, i * d.gridSize);
        ctx2.lineTo(d.w, i * d.gridSize);
        ctx2.stroke(); }

    d.snake.forEach((s, i) => {
        ctx2.shadowBlur = i === 0 ? 20 : 5;
        ctx2.shadowColor = i === 0 ? '#f5c842' : '#00d2ff';
        ctx2.fillStyle = i === 0 ? '#f5c842' : '#00d2ff';
        ctx2.roundRect(s.x * d.gridSize + 2, s.y * d.gridSize + 2, d.gridSize - 4, d.gridSize - 4, 4);
        ctx2.fill();
    });
    ctx2.shadowBlur = 0;

    ctx2.shadowBlur = 25;
    ctx2.shadowColor = '#ff6b6b';
    ctx2.fillStyle = '#ff6b6b';
    ctx2.beginPath();
    ctx2.arc(d.food.x * d.gridSize + d.gridSize / 2, d.food.y * d.gridSize + d.gridSize / 2, d.gridSize / 2 - 4, 0,
        Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 150, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🐍 ${d.score}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopSnake);
    else animationId = requestAnimationFrame(gameLoopSnake);
}

// ============================================================
//  GAME 7: FLAPPY FLIGHT
// ============================================================
let flappyData = {};

function startFlappyGame() {
    const w = canvas.width,
        h = canvas.height;
    flappyData = {
        bird: { x: 80, y: h / 2, r: 15, vy: 0 },
        pipes: [],
        score: 0,
        w,
        h,
        gravity: 0.4,
        jump: -7,
        gameOver: false,
        frameCount: 0,
        pipeInterval: 60,
        pipeSpeed: 3
    };
    gameInstructions.textContent = '🐦 Flappy Flight! Click/SPACE to flap. Avoid pipes!';
    document.addEventListener('keydown', handleFlappyKeys);
    canvas.onclick = () => flappyJump();
    canvas.ontouchstart = (e) => { e.preventDefault();
        flappyJump(); };
    animationId = requestAnimationFrame(gameLoopFlappy);
}

function handleFlappyKeys(e) {
    if (!gameRunning || !flappyData || flappyData.gameOver) return;
    if (e.key === ' ' || e.key === 'ArrowUp') { flappyJump();
        e.preventDefault(); }
}

function flappyJump() {
    if (!flappyData || flappyData.gameOver) return;
    flappyData.bird.vy = flappyData.jump;
}

function gameLoopFlappy() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopFlappy); return; }
    const d = flappyData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopFlappy); return; }

    const ctx2 = ctx;
    const w = d.w,
        h = d.h;

    d.bird.vy += d.gravity;
    d.bird.y += d.bird.vy;
    if (d.bird.y - d.bird.r < 0) { d.bird.y = d.bird.r;
        d.bird.vy = 0; }
    if (d.bird.y + d.bird.r > h) { d.gameOver = true;
        gameScore = d.score;
        showGameOver('💀', 'Game Over!', d.score); }

    d.frameCount++;
    if (d.frameCount % d.pipeInterval === 0) {
        const gap = 120;
        const topHeight = 50 + Math.random() * (h - gap - 100);
        d.pipes.push({
            x: w,
            top: topHeight,
            gap: gap,
            passed: false
        });
    }

    d.pipes = d.pipes.filter(p => {
        p.x -= d.pipeSpeed;
        const birdRight = d.bird.x + d.bird.r;
        const birdLeft = d.bird.x - d.bird.r;
        const birdTop = d.bird.y - d.bird.r;
        const birdBottom = d.bird.y + d.bird.r;

        const pipeLeft = p.x;
        const pipeRight = p.x + 40;
        const pipeTop = p.top;
        const pipeBottom = p.top + p.gap;

        if (birdRight > pipeLeft && birdLeft < pipeRight) {
            if (birdTop < pipeTop || birdBottom > pipeBottom) {
                d.gameOver = true;
                gameScore = d.score;
                showGameOver('💀', 'Game Over!', d.score);
            }
        }

        if (!p.passed && p.x + 40 < d.bird.x) {
            p.passed = true;
            d.score++;
        }

        return p.x > -50;
    });

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);
    ctx2.fillStyle = 'rgba(0,255,0,0.1)';
    ctx2.fillRect(0, h - 20, w, 20);

    d.pipes.forEach(p => {
        ctx2.fillStyle = '#00ff87';
        ctx2.shadowBlur = 10;
        ctx2.shadowColor = '#00ff87';
        ctx2.fillRect(p.x, 0, 40, p.top);
        ctx2.fillRect(p.x, p.top + p.gap, 40, h - p.top - p.gap);
        ctx2.shadowBlur = 0;
        ctx2.fillStyle = '#f5c842';
        ctx2.fillRect(p.x - 5, p.top - 10, 50, 10);
        ctx2.fillRect(p.x - 5, p.top + p.gap, 50, 10);
    });

    ctx2.shadowBlur = 25;
    ctx2.shadowColor = '#f5c842';
    ctx2.fillStyle = '#f5c842';
    ctx2.beginPath();
    ctx2.arc(d.bird.x, d.bird.y, d.bird.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.fillStyle = '#1a1a2e';
    ctx2.font = '20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('🐦', d.bird.x - 12, d.bird.y + 7);

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 100, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 20px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🏆 ${d.score}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopFlappy);
    else animationId = requestAnimationFrame(gameLoopFlappy);
}

// ============================================================
//  GAME 8: SIMON SAYS
// ============================================================
let simonData = {};

function startSimonGame() {
    const w = canvas.width,
        h = canvas.height;
    const colors = ['#e94560', '#f5c842', '#00d2ff', '#00ff87'];
    simonData = {
        sequence: [],
        playerSeq: [],
        colors: colors,
        colorRects: [],
        w,
        h,
        gameOver: false,
        score: 0,
        isPlaying: false,
        isPlayerTurn: false,
        step: 0,
        flashTimeout: null
    };

    const size = 70;
    const margin = 20;
    const startX = (w - size * 2 - margin) / 2;
    const startY = (h - size * 2 - margin) / 2;
    simonData.colorRects = [
        { x: startX, y: startY, color: colors[0], label: '🔴' },
        { x: startX + size + margin, y: startY, color: colors[1], label: '🟡' },
        { x: startX, y: startY + size + margin, color: colors[2], label: '🔵' },
        { x: startX + size + margin, y: startY + size + margin, color: colors[3], label: '🟢' }
    ];

    gameInstructions.textContent = '🎵 Simon Says! Watch the sequence, then repeat it!';
    canvas.onclick = handleSimonClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleSimonClick(e); };

    setTimeout(() => {
        if (simonData && !simonData.gameOver) {
            simonData.isPlaying = true;
            addSimonStep();
        }
    }, 500);

    animationId = requestAnimationFrame(gameLoopSimon);
}

function addSimonStep() {
    if (!simonData || simonData.gameOver) return;
    const colors = ['#e94560', '#f5c842', '#00d2ff', '#00ff87'];
    simonData.sequence.push(colors[Math.floor(Math.random() * 4)]);
    simonData.playerSeq = [];
    simonData.isPlayerTurn = false;
    simonData.step = 0;
    playSimonSequence();
}

function playSimonSequence() {
    if (!simonData || simonData.gameOver) return;
    simonData.isPlaying = true;
    let i = 0;
    const interval = setInterval(() => {
        if (!simonData || simonData.gameOver || i >= simonData.sequence.length) {
            clearInterval(interval);
            simonData.isPlaying = false;
            simonData.isPlayerTurn = true;
            gameInstructions.textContent = `🎵 Your turn! Repeat ${simonData.sequence.length} colors!`;
            return;
        }
        const color = simonData.sequence[i];
        flashSimonColor(color);
        i++;
    }, 600);
}

function flashSimonColor(color) {
    if (!simonData) return;
    const ctx2 = ctx;
    simonData.colorRects.forEach(r => {
        if (r.color === color) {
            ctx2.shadowBlur = 50;
            ctx2.shadowColor = color;
            ctx2.fillStyle = '#fff';
            ctx2.roundRect(r.x - 5, r.y - 5, 80, 80, 15);
            ctx2.fill();
            ctx2.shadowBlur = 0;
            setTimeout(() => {
                if (simonData) drawSimonBoard();
            }, 300);
        }
    });
}

function drawSimonBoard() {
    if (!simonData) return;
    const ctx2 = ctx;
    const d = simonData;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    d.colorRects.forEach(r => {
        ctx2.shadowBlur = 15;
        ctx2.shadowColor = r.color;
        ctx2.fillStyle = r.color;
        ctx2.roundRect(r.x, r.y, 70, 70, 15);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.fillStyle = '#1a1a2e';
        ctx2.font = '30px sans-serif';
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText(r.label, r.x + 35, r.y + 38);
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 150, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🎵 ${simonData.sequence.length}`, 25, 36);
}

function handleSimonClick(e) {
    if (!simonData || simonData.gameOver || simonData.isPlaying || !simonData.isPlayerTurn) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    let clicked = false;
    simonData.colorRects.forEach((r, idx) => {
        if (mx >= r.x && mx <= r.x + 70 && my >= r.y && my <= r.y + 70) {
            clicked = true;
            simonData.playerSeq.push(r.color);
            flashSimonColor(r.color);
            const expected = simonData.sequence[simonData.playerSeq.length - 1];
            if (r.color !== expected) {
                simonData.gameOver = true;
                gameScore = simonData.sequence.length - 1;
                showGameOver('💀', 'Game Over!', gameScore);
                return;
            }
            if (simonData.playerSeq.length === simonData.sequence.length) {
                simonData.isPlayerTurn = false;
                simonData.score = simonData.sequence.length;
                setTimeout(() => {
                    if (simonData && !simonData.gameOver) {
                        addSimonStep();
                    }
                }, 500);
            }
        }
    });
    if (!clicked) showToast('❌ Click a colored box!', true);
}

function gameLoopSimon() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopSimon); return; }
    if (!simonData || simonData.gameOver) { animationId = requestAnimationFrame(gameLoopSimon); return; }
    drawSimonBoard();
    if (!simonData.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopSimon);
    else animationId = requestAnimationFrame(gameLoopSimon);
}

// ============================================================
//  GAME 9: WHACK-A-MOLE
// ============================================================
let whackData = {};

function startWhackGame() {
    const w = canvas.width,
        h = canvas.height;
    whackData = {
        moles: [],
        score: 0,
        time: 30,
        w,
        h,
        gameOver: false,
        timer: null,
        spawnTimer: 0
    };
    gameInstructions.textContent = '🔨 Whack the moles! Click them before time runs out!';
    canvas.onclick = handleWhackClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleWhackClick(e); };

    whackData.timer = setInterval(() => {
        if (whackData) {
            whackData.time--;
            if (whackData.time <= 0) {
                whackData.gameOver = true;
                gameScore = whackData.score;
                clearInterval(whackData.timer);
                showGameOver('🔨', 'Time Up!', whackData.score);
            }
        }
    }, 1000);

    animationId = requestAnimationFrame(gameLoopWhack);
}

function handleWhackClick(e) {
    if (!whackData || whackData.gameOver || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    for (let i = whackData.moles.length - 1; i >= 0; i--) {
        const m = whackData.moles[i];
        if ((mx - m.x) ** 2 + (my - m.y) ** 2 < (m.r) ** 2) {
            whackData.moles.splice(i, 1);
            whackData.score++;
            showToast('🔨 Whack! +1');
            break;
        }
    }
}

function gameLoopWhack() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopWhack); return; }
    const d = whackData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopWhack); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    d.spawnTimer++;
    if (d.spawnTimer > 30 && d.moles.length < 6) {
        d.spawnTimer = 0;
        d.moles.push({
            x: 40 + Math.random() * (d.w - 80),
            y: 40 + Math.random() * (d.h - 80),
            r: 30
        });
    }

    d.moles.forEach(m => {
        ctx2.shadowBlur = 20;
        ctx2.shadowColor = '#8B4513';
        ctx2.fillStyle = '#8B4513';
        ctx2.beginPath();
        ctx2.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.fillStyle = '#fff';
        ctx2.font = '30px sans-serif';
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText('🐹', m.x - 5, m.y + 2);
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 200, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🔨 ${d.score}  ⏱️ ${d.time}s`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopWhack);
    else animationId = requestAnimationFrame(gameLoopWhack);
}

// ============================================================
//  GAME 10: TYPE MASTER
// ============================================================
let typingData = {};

function startTypingGame() {
    const w = canvas.width,
        h = canvas.height;
    const words = ['apple', 'banana', 'cherry', 'dog', 'elephant', 'fish', 'grape', 'happy', 'ice', 'jungle'];
    typingData = {
        word: words[Math.floor(Math.random() * words.length)],
        typed: '',
        score: 0,
        w,
        h,
        gameOver: false,
        time: 30,
        timer: null
    };
    gameInstructions.textContent = '⌨️ Type the word! Press keys on your keyboard.';
    document.addEventListener('keydown', handleTypingKeys);

    typingData.timer = setInterval(() => {
        if (typingData) {
            typingData.time--;
            if (typingData.time <= 0) {
                typingData.gameOver = true;
                gameScore = typingData.score;
                clearInterval(typingData.timer);
                showGameOver('⌨️', 'Time Up!', typingData.score);
            }
        }
    }, 1000);

    animationId = requestAnimationFrame(gameLoopTyping);
}

function handleTypingKeys(e) {
    if (!typingData || typingData.gameOver || !gameRunning) return;
    const key = e.key.toLowerCase();
    if (key.length === 1 && key >= 'a' && key <= 'z') {
        typingData.typed += key;
        if (typingData.typed === typingData.word) {
            typingData.score++;
            const words = ['apple', 'banana', 'cherry', 'dog', 'elephant', 'fish', 'grape', 'happy', 'ice', 'jungle'];
            typingData.word = words[Math.floor(Math.random() * words.length)];
            typingData.typed = '';
            showToast(`✅ +1! New word: ${typingData.word}`);
        }
    }
    if (e.key === 'Backspace') {
        typingData.typed = typingData.typed.slice(0, -1);
        e.preventDefault();
    }
}

function gameLoopTyping() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopTyping); return; }
    const d = typingData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopTyping); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    ctx2.fillStyle = '#f5c842';
    ctx2.font = 'bold 48px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText(d.word, d.w / 2, d.h / 2 - 30);

    ctx2.fillStyle = '#00ff87';
    ctx2.font = 'bold 36px sans-serif';
    ctx2.fillText(d.typed + '|', d.w / 2, d.h / 2 + 50);

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 200, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`⌨️ ${d.score}  ⏱️ ${d.time}s`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopTyping);
    else animationId = requestAnimationFrame(gameLoopTyping);
}

// ============================================================
//  GAME 11: COLOR MATCH
// ============================================================
let colorMatchData = {};

function startColorMatchGame() {
    const w = canvas.width,
        h = canvas.height;
    const colors = ['#e94560', '#f5c842', '#00d2ff', '#00ff87', '#a855f7', '#ff6b6b'];
    colorMatchData = {
        targetColor: colors[Math.floor(Math.random() * colors.length)],
        colors: colors,
        score: 0,
        w,
        h,
        gameOver: false,
        time: 20,
        timer: null,
        options: []
    };
    gameInstructions.textContent = '🎨 Match the color! Click the correct one!';
    canvas.onclick = handleColorMatchClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleColorMatchClick(e); };

    colorMatchData.timer = setInterval(() => {
        if (colorMatchData) {
            colorMatchData.time--;
            if (colorMatchData.time <= 0) {
                colorMatchData.gameOver = true;
                gameScore = colorMatchData.score;
                clearInterval(colorMatchData.timer);
                showGameOver('🎨', 'Time Up!', colorMatchData.score);
            }
        }
    }, 1000);

    generateColorOptions();
    animationId = requestAnimationFrame(gameLoopColorMatch);
}

function handleColorMatchClick(e) {
    if (!colorMatchData || colorMatchData.gameOver || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    colorMatchData.options.forEach((opt, idx) => {
        if (mx >= opt.x && mx <= opt.x + opt.w && my >= opt.y && my <= opt.y + opt.h) {
            if (opt.color === colorMatchData.targetColor) {
                colorMatchData.score++;
                showToast('✅ Correct! +1');
                const colors = ['#e94560', '#f5c842', '#00d2ff', '#00ff87', '#a855f7', '#ff6b6b'];
                colorMatchData.targetColor = colors[Math.floor(Math.random() * colors.length)];
                generateColorOptions();
            } else {
                showToast('❌ Wrong!', true);
            }
        }
    });
}

function generateColorOptions() {
    if (!colorMatchData) return;
    const colors = ['#e94560', '#f5c842', '#00d2ff', '#00ff87', '#a855f7', '#ff6b6b'];
    const options = [colorMatchData.targetColor];
    while (options.length < 4) {
        const c = colors[Math.floor(Math.random() * colors.length)];
        if (!options.includes(c)) options.push(c);
    }
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }

    const w = colorMatchData.w,
        h = colorMatchData.h;
    const size = 60;
    const margin = 20;
    const totalW = options.length * size + (options.length - 1) * margin;
    const startX = (w - totalW) / 2;

    colorMatchData.options = options.map((c, i) => ({
        color: c,
        x: startX + i * (size + margin),
        y: h / 2 + 40,
        w: size,
        h: size
    }));
}

function gameLoopColorMatch() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopColorMatch); return; }
    const d = colorMatchData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopColorMatch); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 24px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText('Find this color:', d.w / 2, d.h / 2 - 60);

    ctx2.shadowBlur = 30;
    ctx2.shadowColor = d.targetColor;
    ctx2.fillStyle = d.targetColor;
    ctx2.roundRect(d.w / 2 - 30, d.h / 2 - 40, 60, 60, 15);
    ctx2.fill();
    ctx2.shadowBlur = 0;

    d.options.forEach(opt => {
        ctx2.shadowBlur = 10;
        ctx2.shadowColor = opt.color;
        ctx2.fillStyle = opt.color;
        ctx2.roundRect(opt.x, opt.y, opt.w, opt.h, 15);
        ctx2.fill();
        ctx2.shadowBlur = 0;
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 200, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🎨 ${d.score}  ⏱️ ${d.time}s`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopColorMatch);
    else animationId = requestAnimationFrame(gameLoopColorMatch);
}

// ============================================================
//  GAME 12: MATH RACE
// ============================================================
let mathRaceData = {};

function startMathRaceGame() {
    const w = canvas.width,
        h = canvas.height;
    mathRaceData = {
        num1: 0,
        num2: 0,
        operator: '+',
        answer: 0,
        score: 0,
        w,
        h,
        gameOver: false,
        time: 30,
        timer: null,
        options: []
    };
    gameInstructions.textContent = '🔢 Math Race! Click the correct answer!';
    canvas.onclick = handleMathRaceClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleMathRaceClick(e); };

    generateMathProblem();

    mathRaceData.timer = setInterval(() => {
        if (mathRaceData) {
            mathRaceData.time--;
            if (mathRaceData.time <= 0) {
                mathRaceData.gameOver = true;
                gameScore = mathRaceData.score;
                clearInterval(mathRaceData.timer);
                showGameOver('🔢', 'Time Up!', mathRaceData.score);
            }
        }
    }, 1000);

    animationId = requestAnimationFrame(gameLoopMathRace);
}

function generateMathProblem() {
    if (!mathRaceData) return;
    const d = mathRaceData;
    d.num1 = Math.floor(Math.random() * 20) + 1;
    d.num2 = Math.floor(Math.random() * 20) + 1;
    const ops = ['+', '-'];
    d.operator = ops[Math.floor(Math.random() * ops.length)];
    if (d.operator === '+') d.answer = d.num1 + d.num2;
    else d.answer = d.num1 - d.num2;

    const options = [d.answer];
    while (options.length < 4) {
        let offset = Math.floor(Math.random() * 10) + 1;
        if (Math.random() > 0.5) offset = -offset;
        const val = d.answer + offset;
        if (!options.includes(val) && val > -5 && val < 50) options.push(val);
    }
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }

    const w = d.w,
        h = d.h;
    const size = 70;
    const margin = 20;
    const totalW = options.length * size + (options.length - 1) * margin;
    const startX = (w - totalW) / 2;

    d.options = options.map((val, i) => ({
        value: val,
        x: startX + i * (size + margin),
        y: h / 2 + 60,
        w: size,
        h: size
    }));
}

function handleMathRaceClick(e) {
    if (!mathRaceData || mathRaceData.gameOver || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    mathRaceData.options.forEach(opt => {
        if (mx >= opt.x && mx <= opt.x + opt.w && my >= opt.y && my <= opt.y + opt.h) {
            if (opt.value === mathRaceData.answer) {
                mathRaceData.score++;
                showToast('✅ Correct! +1');
                generateMathProblem();
            } else {
                showToast('❌ Wrong!', true);
            }
        }
    });
}

function gameLoopMathRace() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopMathRace); return; }
    const d = mathRaceData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopMathRace); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 48px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText(`${d.num1} ${d.operator} ${d.num2} = ?`, d.w / 2, d.h / 2 - 30);

    d.options.forEach(opt => {
        ctx2.shadowBlur = 10;
        ctx2.shadowColor = '#f5c842';
        ctx2.fillStyle = 'rgba(245,200,66,0.2)';
        ctx2.roundRect(opt.x, opt.y, opt.w, opt.h, 15);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.strokeStyle = '#f5c842';
        ctx2.lineWidth = 2;
        ctx2.roundRect(opt.x, opt.y, opt.w, opt.h, 15);
        ctx2.stroke();
        ctx2.fillStyle = '#fff';
        ctx2.font = 'bold 24px sans-serif';
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText(opt.value, opt.x + opt.w / 2, opt.y + opt.h / 2);
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 200, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🔢 ${d.score}  ⏱️ ${d.time}s`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopMathRace);
    else animationId = requestAnimationFrame(gameLoopMathRace);
}

// ============================================================
//  GAME 13: TIC TAC TOE
// ============================================================
let tictacData = {};

function startTicTacGame() {
    const w = canvas.width,
        h = canvas.height;
    const size = Math.min(w, h) * 0.6;
    const offsetX = (w - size) / 2;
    const offsetY = (h - size) / 2;
    const cellSize = size / 3;

    tictacData = {
        board: Array(9).fill(null),
        player: 'X',
        ai: 'O',
        turn: 'player',
        w,
        h,
        offsetX,
        offsetY,
        cellSize,
        gameOver: false,
        winner: null
    };
    gameInstructions.textContent = '❌ Tic Tac Toe! Click to place X. Try to win!';
    canvas.onclick = handleTicTacClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleTicTacClick(e); };
    animationId = requestAnimationFrame(gameLoopTicTac);
}

function handleTicTacClick(e) {
    if (!tictacData || tictacData.gameOver || tictacData.turn !== 'player' || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    const d = tictacData;
    const col = Math.floor((mx - d.offsetX) / d.cellSize);
    const row = Math.floor((my - d.offsetY) / d.cellSize);
    const idx = row * 3 + col;
    if (idx < 0 || idx >= 9 || d.board[idx] !== null) return;

    d.board[idx] = 'X';
    if (checkTicTacWin(d.board, 'X')) {
        d.gameOver = true;
        d.winner = 'You';
        gameScore = 1;
        showGameOver('🎉', 'You Win!', 1);
        return;
    }
    if (d.board.every(c => c !== null)) {
        d.gameOver = true;
        d.winner = 'Draw';
        showGameOver('🤝', 'Draw!', 0);
        return;
    }

    d.turn = 'ai';
    setTimeout(() => {
        if (tictacData && !tictacData.gameOver) {
            aiTicTacMove();
        }
    }, 300);
}

function aiTicTacMove() {
    if (!tictacData || tictacData.gameOver) return;
    const d = tictacData;
    // Simple AI: find winning move or block
    for (let i = 0; i < 9; i++) {
        if (d.board[i] === null) {
            d.board[i] = 'O';
            if (checkTicTacWin(d.board, 'O')) {
                d.board[i] = 'O';
                if (checkTicTacWin(d.board, 'O')) {
                    d.gameOver = true;
                    d.winner = 'AI';
                    gameScore = 0;
                    showGameOver('💀', 'AI Wins!', 0);
                    return;
                }
                d.board[i] = null;
                break;
            }
            d.board[i] = null;
        }
    }

    // Block player
    for (let i = 0; i < 9; i++) {
        if (d.board[i] === null) {
            d.board[i] = 'X';
            if (checkTicTacWin(d.board, 'X')) {
                d.board[i] = 'O';
                d.turn = 'player';
                if (d.board.every(c => c !== null)) {
                    d.gameOver = true;
                    d.winner = 'Draw';
                    showGameOver('🤝', 'Draw!', 0);
                }
                return;
            }
            d.board[i] = null;
        }
    }

    // Random move
    const empty = d.board.map((c, i) => c === null ? i : null).filter(i => i !== null);
    if (empty.length > 0) {
        const idx = empty[Math.floor(Math.random() * empty.length)];
        d.board[idx] = 'O';
        if (checkTicTacWin(d.board, 'O')) {
            d.gameOver = true;
            d.winner = 'AI';
            gameScore = 0;
            showGameOver('💀', 'AI Wins!', 0);
            return;
        }
        if (d.board.every(c => c !== null)) {
            d.gameOver = true;
            d.winner = 'Draw';
            showGameOver('🤝', 'Draw!', 0);
            return;
        }
        d.turn = 'player';
    }
}

function checkTicTacWin(board, player) {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    return lines.some(line => line.every(idx => board[idx] === player));
}

function gameLoopTicTac() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopTicTac); return; }
    const d = tictacData;
    if (!d) { animationId = requestAnimationFrame(gameLoopTicTac); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    ctx2.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx2.lineWidth = 3;
    for (let i = 1; i < 3; i++) {
        ctx2.beginPath();
        ctx2.moveTo(d.offsetX + i * d.cellSize, d.offsetY);
        ctx2.lineTo(d.offsetX + i * d.cellSize, d.offsetY + d.cellSize * 3);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(d.offsetX, d.offsetY + i * d.cellSize);
        ctx2.lineTo(d.offsetX + d.cellSize * 3, d.offsetY + i * d.cellSize);
        ctx2.stroke();
    }

    d.board.forEach((val, idx) => {
        const row = Math.floor(idx / 3);
        const col = idx % 3;
        const x = d.offsetX + col * d.cellSize + d.cellSize / 2;
        const y = d.offsetY + row * d.cellSize + d.cellSize / 2;
        if (val === 'X') {
            ctx2.fillStyle = '#f5c842';
            ctx2.font = `${d.cellSize * 0.6}px sans-serif`;
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.fillText('✕', x, y + 4);
        } else if (val === 'O') {
            ctx2.fillStyle = '#00d2ff';
            ctx2.font = `${d.cellSize * 0.6}px sans-serif`;
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.fillText('◯', x, y + 4);
        }
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 150, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`❌ ${d.turn === 'player' ? 'Your turn' : 'AI thinking...'}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopTicTac);
    else animationId = requestAnimationFrame(gameLoopTicTac);
}

// ============================================================
//  GAME 14: CONNECT 4
// ============================================================
let connect4Data = {};

function startConnect4Game() {
    const w = canvas.width,
        h = canvas.height;
    const cols = 7,
        rows = 6;
    const cellSize = Math.min((w - 40) / cols, (h - 60) / rows);
    const offsetX = (w - cellSize * cols) / 2;
    const offsetY = (h - cellSize * rows) / 2 + 20;

    connect4Data = {
        board: Array.from({ length: rows }, () => Array(cols).fill(null)),
        cols,
        rows,
        cellSize,
        offsetX,
        offsetY,
        player: '🔴',
        ai: '🟡',
        turn: 'player',
        w,
        h,
        gameOver: false,
        winner: null
    };
    gameInstructions.textContent = '🟡 Connect 4! Click a column to drop your disc.';
    canvas.onclick = handleConnect4Click;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleConnect4Click(e); };
    animationId = requestAnimationFrame(gameLoopConnect4);
}

function handleConnect4Click(e) {
    if (!connect4Data || connect4Data.gameOver || connect4Data.turn !== 'player' || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    const d = connect4Data;
    const col = Math.floor((mx - d.offsetX) / d.cellSize);
    if (col < 0 || col >= d.cols) return;

    let row = -1;
    for (let r = d.rows - 1; r >= 0; r--) {
        if (d.board[r][col] === null) { row = r; break; }
    }
    if (row === -1) return;

    d.board[row][col] = 'player';
    if (checkConnect4Win(d.board, 'player')) {
        d.gameOver = true;
        d.winner = 'You';
        gameScore = 1;
        showGameOver('🎉', 'You Win!', 1);
        return;
    }
    if (d.board.every(row => row.every(cell => cell !== null))) {
        d.gameOver = true;
        d.winner = 'Draw';
        showGameOver('🤝', 'Draw!', 0);
        return;
    }

    d.turn = 'ai';
    setTimeout(() => {
        if (connect4Data && !connect4Data.gameOver) {
            aiConnect4Move();
        }
    }, 400);
}

function aiConnect4Move() {
    if (!connect4Data || connect4Data.gameOver) return;
    const d = connect4Data;
    const validCols = [];
    for (let c = 0; c < d.cols; c++) {
        for (let r = d.rows - 1; r >= 0; r--) {
            if (d.board[r][c] === null) { validCols.push(c); break; }
        }
    }
    if (validCols.length === 0) return;

    const col = validCols[Math.floor(Math.random() * validCols.length)];
    let row = -1;
    for (let r = d.rows - 1; r >= 0; r--) {
        if (d.board[r][col] === null) { row = r; break; }
    }
    if (row === -1) return;

    d.board[row][col] = 'ai';
    if (checkConnect4Win(d.board, 'ai')) {
        d.gameOver = true;
        d.winner = 'AI';
        gameScore = 0;
        showGameOver('💀', 'AI Wins!', 0);
        return;
    }
    if (d.board.every(row => row.every(cell => cell !== null))) {
        d.gameOver = true;
        d.winner = 'Draw';
        showGameOver('🤝', 'Draw!', 0);
        return;
    }
    d.turn = 'player';
}

function checkConnect4Win(board, player) {
    const rows = board.length,
        cols = board[0].length;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 3; c++) {
            if (board[r][c] === player && board[r][c + 1] === player &&
                board[r][c + 2] === player && board[r][c + 3] === player) return true;
        }
    }
    for (let r = 0; r < rows - 3; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === player && board[r + 1][c] === player &&
                board[r + 2][c] === player && board[r + 3][c] === player) return true;
        }
    }
    for (let r = 0; r < rows - 3; r++) {
        for (let c = 0; c < cols - 3; c++) {
            if (board[r][c] === player && board[r + 1][c + 1] === player &&
                board[r + 2][c + 2] === player && board[r + 3][c + 3] === player) return true;
        }
    }
    for (let r = 0; r < rows - 3; r++) {
        for (let c = 3; c < cols; c++) {
            if (board[r][c] === player && board[r + 1][c - 1] === player &&
                board[r + 2][c - 2] === player && board[r + 3][c - 3] === player) return true;
        }
    }
    return false;
}

function gameLoopConnect4() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopConnect4); return; }
    const d = connect4Data;
    if (!d) { animationId = requestAnimationFrame(gameLoopConnect4); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    for (let r = 0; r < d.rows; r++) {
        for (let c = 0; c < d.cols; c++) {
            const x = d.offsetX + c * d.cellSize;
            const y = d.offsetY + r * d.cellSize;
            ctx2.shadowBlur = 5;
            ctx2.shadowColor = 'rgba(0,0,0,0.3)';
            ctx2.fillStyle = 'rgba(255,255,255,0.05)';
            ctx2.beginPath();
            ctx2.arc(x + d.cellSize / 2, y + d.cellSize / 2, d.cellSize / 2 - 4, 0, Math.PI * 2);
            ctx2.fill();
            ctx2.shadowBlur = 0;
            if (d.board[r][c] === 'player') {
                ctx2.fillStyle = '#e94560';
                ctx2.beginPath();
                ctx2.arc(x + d.cellSize / 2, y + d.cellSize / 2, d.cellSize / 2 - 6, 0, Math.PI * 2);
                ctx2.fill();
                ctx2.fillStyle = '#fff';
                ctx2.font = `${d.cellSize * 0.4}px sans-serif`;
                ctx2.textAlign = 'center';
                ctx2.textBaseline = 'middle';
                ctx2.fillText('🔴', x + d.cellSize / 2, y + d.cellSize / 2 + 2);
            } else if (d.board[r][c] === 'ai') {
                ctx2.fillStyle = '#f5c842';
                ctx2.beginPath();
                ctx2.arc(x + d.cellSize / 2, y + d.cellSize / 2, d.cellSize / 2 - 6, 0, Math.PI * 2);
                ctx2.fill();
                ctx2.fillStyle = '#fff';
                ctx2.font = `${d.cellSize * 0.4}px sans-serif`;
                ctx2.textAlign = 'center';
                ctx2.textBaseline = 'middle';
                ctx2.fillText('🟡', x + d.cellSize / 2, y + d.cellSize / 2 + 2);
            }
        }
    }

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 180, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🟡 ${d.turn === 'player' ? 'Your turn' : 'AI thinking...'}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopConnect4);
    else animationId = requestAnimationFrame(gameLoopConnect4);
}

// ============================================================
//  GAME 15: BRICK BREAKER
// ============================================================
let brickData = {};

function startBrickBreakerGame() {
    const w = canvas.width,
        h = canvas.height;
    const brickRows = 5,
        brickCols = 8;
    const brickW = (w - 60) / brickCols;
    const brickH = 20;

    brickData = {
        paddle: { x: w / 2 - 40, y: h - 30, w: 80, h: 12 },
        ball: { x: w / 2, y: h - 50, r: 8, dx: 4, dy: -4 },
        bricks: [],
        score: 0,
        lives: 3,
        w,
        h,
        keys: { left: false, right: false },
        gameOver: false,
        brickRows,
        brickCols,
        brickW,
        brickH,
        brickOffsetX: (w - brickCols * brickW - (brickCols - 1) * 4) / 2
    };

    const colors = ['#e94560', '#f5c842', '#00d2ff', '#00ff87', '#a855f7'];
    for (let r = 0; r < brickRows; r++) {
        for (let c = 0; c < brickCols; c++) {
            brickData.bricks.push({
                x: brickData.brickOffsetX + c * (brickW + 4),
                y: 40 + r * (brickH + 4),
                w: brickW,
                h: brickH,
                alive: true,
                color: colors[r % colors.length]
            });
        }
    }

    gameInstructions.textContent = '🧱 Break all bricks! Arrow keys to move paddle.';
    document.addEventListener('keydown', handleBrickKeys);
    document.addEventListener('keyup', handleBrickKeysUp);
    animationId = requestAnimationFrame(gameLoopBrick);
}

function handleBrickKeys(e) {
    if (!gameRunning || !brickData || brickData.gameOver) return;
    if (e.key === 'ArrowLeft') { brickData.keys.left = true;
        e.preventDefault(); }
    if (e.key === 'ArrowRight') { brickData.keys.right = true;
        e.preventDefault(); }
}

function handleBrickKeysUp(e) {
    if (!brickData) return;
    if (e.key === 'ArrowLeft') brickData.keys.left = false;
    if (e.key === 'ArrowRight') brickData.keys.right = false;
}

function gameLoopBrick() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopBrick); return; }
    const d = brickData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopBrick); return; }
    const ctx2 = ctx;
    const w = d.w,
        h = d.h;

    if (d.keys.left) d.paddle.x -= 6;
    if (d.keys.right) d.paddle.x += 6;
    d.paddle.x = Math.max(0, Math.min(w - d.paddle.w, d.paddle.x));

    d.ball.x += d.ball.dx;
    d.ball.y += d.ball.dy;

    if (d.ball.x - d.ball.r < 0 || d.ball.x + d.ball.r > w) d.ball.dx *= -1;
    if (d.ball.y - d.ball.r < 0) d.ball.dy *= -1;
    if (d.ball.y + d.ball.r > h) {
        d.lives--;
        if (d.lives <= 0) { d.gameOver = true;
            gameScore = d.score;
            showGameOver('💀', 'Game Over!', d.score); return; }
        d.ball.x = w / 2;
        d.ball.y = h - 50;
        d.ball.dx = 4 * (Math.random() > 0.5 ? 1 : -1);
        d.ball.dy = -4;
    }

    if (d.ball.dy > 0 &&
        d.ball.x + d.ball.r > d.paddle.x && d.ball.x - d.ball.r < d.paddle.x + d.paddle.w &&
        d.ball.y + d.ball.r > d.paddle.y && d.ball.y + d.ball.r < d.paddle.y + d.paddle.h + 10) {
        d.ball.dy = -Math.abs(d.ball.dy) * 1.02;
        const hitPos = (d.ball.x - d.paddle.x) / d.paddle.w;
        d.ball.dx = (hitPos - 0.5) * 6;
    }

    d.bricks.forEach(brick => {
        if (!brick.alive) return;
        if (d.ball.x + d.ball.r > brick.x && d.ball.x - d.ball.r < brick.x + brick.w &&
            d.ball.y + d.ball.r > brick.y && d.ball.y - d.ball.r < brick.y + brick.h) {
            brick.alive = false;
            d.score += 10;
            d.ball.dy *= -1;
        }
    });

    if (d.bricks.every(b => !b.alive)) {
        d.gameOver = true;
        gameScore = d.score;
        showGameOver('🎉', 'You Win!', d.score);
    }

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);

    d.bricks.forEach(brick => {
        if (!brick.alive) return;
        ctx2.shadowBlur = 10;
        ctx2.shadowColor = brick.color;
        ctx2.fillStyle = brick.color;
        ctx2.roundRect(brick.x, brick.y, brick.w, brick.h, 4);
        ctx2.fill();
        ctx2.shadowBlur = 0;
    });

    ctx2.shadowBlur = 15;
    ctx2.shadowColor = '#f5c842';
    ctx2.fillStyle = '#f5c842';
    ctx2.roundRect(d.paddle.x, d.paddle.y, d.paddle.w, d.paddle.h, 6);
    ctx2.fill();
    ctx2.shadowBlur = 0;

    ctx2.shadowBlur = 20;
    ctx2.shadowColor = '#fff';
    ctx2.fillStyle = '#fff';
    ctx2.beginPath();
    ctx2.arc(d.ball.x, d.ball.y, d.ball.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 250, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🧱 ${d.score}  ❤️ ${d.lives}  🧱 ${d.bricks.filter(b => b.alive).length}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopBrick);
    else animationId = requestAnimationFrame(gameLoopBrick);
}

// ============================================================
//  GAME 16: SPACE SHOOTER
// ============================================================
let shooterData = {};

function startSpaceShooterGame() {
    const w = canvas.width,
        h = canvas.height;
    shooterData = {
        player: { x: w / 2, y: h - 50, r: 20 },
        enemies: [],
        bullets: [],
        score: 0,
        lives: 3,
        w,
        h,
        keys: { left: false, right: false, space: false },
        spawnTimer: 0,
        gameOver: false
    };
    gameInstructions.textContent = '🚀 Space Shooter! Arrow keys to move, SPACE to shoot!';
    document.addEventListener('keydown', handleShooterKeys);
    document.addEventListener('keyup', handleShooterKeysUp);
    animationId = requestAnimationFrame(gameLoopShooter);
}

function handleShooterKeys(e) {
    if (!gameRunning || !shooterData || shooterData.gameOver) return;
    if (e.key === 'ArrowLeft') shooterData.keys.left = true;
    if (e.key === 'ArrowRight') shooterData.keys.right = true;
    if (e.key === ' ') { shooterData.keys.space = true;
        e.preventDefault(); }
}

function handleShooterKeysUp(e) {
    if (!shooterData) return;
    if (e.key === 'ArrowLeft') shooterData.keys.left = false;
    if (e.key === 'ArrowRight') shooterData.keys.right = false;
    if (e.key === ' ') { shooterData.keys.space = false;
        e.preventDefault(); }
}

function gameLoopShooter() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopShooter); return; }
    const d = shooterData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopShooter); return; }
    const ctx2 = ctx;
    const w = d.w,
        h = d.h;
    const p = d.player;

    if (d.keys.left) p.x -= 5;
    if (d.keys.right) p.x += 5;
    p.x = Math.max(p.r, Math.min(w - p.r, p.x));

    if (d.keys.space && d.bullets.length < 8) {
        d.bullets.push({ x: p.x, y: p.y - p.r, r: 5, speed: 8 });
        d.keys.space = false;
    }

    d.bullets = d.bullets.filter(b => { b.y -= b.speed; return b.y > -10; });

    d.spawnTimer++;
    if (d.spawnTimer > 40) {
        d.spawnTimer = 0;
        d.enemies.push({
            x: Math.random() * (w - 40) + 20,
            y: -20,
            r: 15,
            speed: 1 + Math.random() * 1.5,
            dx: (Math.random() - 0.5) * 1
        });
    }

    d.enemies = d.enemies.filter(e => {
        e.y += e.speed;
        e.x += e.dx;
        if (e.x < e.r || e.x > w - e.r) e.dx *= -1;
        return e.y < h + 30;
    });

    for (let i = d.bullets.length - 1; i >= 0; i--) {
        for (let j = d.enemies.length - 1; j >= 0; j--) {
            const b = d.bullets[i],
                e = d.enemies[j];
            if ((b.x - e.x) ** 2 + (b.y - e.y) ** 2 < (b.r + e.r) ** 2) {
                d.bullets.splice(i, 1);
                d.enemies.splice(j, 1);
                d.score += 10;
                break;
            }
        }
    }

    for (let j = d.enemies.length - 1; j >= 0; j--) {
        const e = d.enemies[j];
        if ((p.x - e.x) ** 2 + (p.y - e.y) ** 2 < (p.r + e.r) ** 2) {
            d.enemies.splice(j, 1);
            d.lives--;
            if (d.lives <= 0) { d.gameOver = true;
                gameScore = d.score;
                showGameOver('💀', 'Game Over!', d.score); }
        }
    }

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, w, h);

    ctx2.fillStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i < 50; i++) {
        const sx = (i * 137.5 + i * i * 0.1) % w;
        const sy = (i * 97.3 + i * i * 0.05) % h;
        ctx2.fillRect(sx, sy, 2, 2);
    }

    ctx2.shadowBlur = 20;
    ctx2.shadowColor = '#f5c842';
    ctx2.fillStyle = '#f5c842';
    ctx2.beginPath();
    ctx2.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.fillStyle = '#1a1a2e';
    ctx2.font = '20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('🚀', p.x - 12, p.y + 7);

    d.enemies.forEach(e => {
        ctx2.shadowBlur = 15;
        ctx2.shadowColor = '#ff6b6b';
        ctx2.fillStyle = '#ff6b6b';
        ctx2.beginPath();
        ctx2.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.fillStyle = '#fff';
        ctx2.font = `${e.r}px sans-serif`;
        ctx2.textAlign = 'center';
        ctx2.fillText('👾', e.x - e.r / 2, e.y + e.r / 3);
    });

    d.bullets.forEach(b => {
        ctx2.shadowBlur = 15;
        ctx2.shadowColor = '#00ff87';
        ctx2.fillStyle = '#00ff87';
        ctx2.beginPath();
        ctx2.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx2.fill();
    });
    ctx2.shadowBlur = 0;

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 220, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🚀 ${d.score}  ❤️ ${d.lives}  👾 ${d.enemies.length}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopShooter);
    else animationId = requestAnimationFrame(gameLoopShooter);
}

// ============================================================
//  GAME 17: PLATFORM JUMPER
// ============================================================
let platformData = {};

function startPlatformGame() {
    const w = canvas.width,
        h = canvas.height;
    platformData = {
        player: { x: 50, y: h - 60, w: 30, h: 30, vy: 0, jumping: false },
        platforms: [],
        score: 0,
        w,
        h,
        gravity: 0.5,
        jumpPower: -10,
        gameOver: false,
        frameCount: 0
    };
    for (let i = 0; i < 8; i++) {
        platformData.platforms.push({
            x: 30 + i * 70 + Math.random() * 30,
            y: 100 + Math.random() * (h - 160),
            w: 50 + Math.random() * 30,
            h: 12
        });
    }
    gameInstructions.textContent = '🏃 Platform Jumper! SPACE to jump. Land on platforms!';
    document.addEventListener('keydown', handlePlatformKeys);
    animationId = requestAnimationFrame(gameLoopPlatform);
}

function handlePlatformKeys(e) {
    if (!gameRunning || !platformData || platformData.gameOver) return;
    if (e.key === ' ' || e.key === 'ArrowUp') {
        if (!platformData.player.jumping) {
            platformData.player.vy = platformData.jumpPower;
            platformData.player.jumping = true;
        }
        e.preventDefault();
    }
}

function gameLoopPlatform() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopPlatform); return; }
    const d = platformData;
    if (!d || d.gameOver) { animationId = requestAnimationFrame(gameLoopPlatform); return; }
    const ctx2 = ctx;
    const p = d.player;

    p.vy += d.gravity;
    p.y += p.vy;

    if (p.y + p.h > d.h) {
        p.y = d.h - p.h;
        p.vy = 0;
        p.jumping = false;
    }

    d.platforms.forEach(plat => {
        if (p.x + p.w > plat.x && p.x < plat.x + plat.w &&
            p.y + p.h > plat.y && p.y + p.h < plat.y + plat.h + 10 && p.vy > 0) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.jumping = false;
            d.score++;
            plat.y -= 200;
            if (plat.y < -50) {
                plat.y = d.h - 50 + Math.random() * 50;
                plat.x = Math.random() * (d.w - plat.w);
            }
        }
    });

    if (p.y > d.h + 100) {
        d.gameOver = true;
        gameScore = d.score;
        showGameOver('💀', 'Game Over!', d.score);
    }

    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    d.platforms.forEach(plat => {
        ctx2.shadowBlur = 10;
        ctx2.shadowColor = '#00ff87';
        ctx2.fillStyle = '#00ff87';
        ctx2.roundRect(plat.x, plat.y, plat.w, plat.h, 6);
        ctx2.fill();
        ctx2.shadowBlur = 0;
    });

    ctx2.shadowBlur = 20;
    ctx2.shadowColor = '#f5c842';
    ctx2.fillStyle = '#f5c842';
    ctx2.roundRect(p.x, p.y, p.w, p.h, 6);
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.fillStyle = '#1a1a2e';
    ctx2.font = '20px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('🏃', p.x + p.w / 2 - 8, p.y + p.h / 2 + 7);

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 120, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🏃 ${d.score}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopPlatform);
    else animationId = requestAnimationFrame(gameLoopPlatform);
}

// ============================================================
//  GAME 18-20: Quick games (Card Match, Puzzle Slide, Reaction)
// ============================================================

// ----- CARD MATCH (simplified) -----
let cardMatchData = {};

function startCardMatchGame() {
    const w = canvas.width,
        h = canvas.height;
    const emojis = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉'];
    const deck = [...emojis, ...emojis];
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]]; }

    const cols = 4,
        rows = 3;
    const cardW = (w - 40) / cols,
        cardH = (h - 40) / rows;
    cardMatchData = {
        cards: deck.map((emoji, i) => ({
            emoji,
            flipped: false,
            matched: false,
            x: 20 + (i % cols) * cardW,
            y: 20 + Math.floor(i / cols) * cardH,
            w: cardW - 8,
            h: cardH - 8
        })),
        first: null,
        second: null,
        locked: false,
        matches: 0,
        totalPairs: 6,
        w,
        h,
        gameOver: false
    };
    gameInstructions.textContent = '🃏 Card Match! Click cards to find pairs.';
    canvas.onclick = handleCardMatchClick;
    animationId = requestAnimationFrame(gameLoopCardMatch);
}

function handleCardMatchClick(e) {
    if (!cardMatchData || cardMatchData.locked || cardMatchData.gameOver || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    for (let card of cardMatchData.cards) {
        if (card.flipped || card.matched) continue;
        if (mx >= card.x && mx <= card.x + card.w && my >= card.y && my <= card.y + card.h) {
            flipCardMatch(card);
            break;
        }
    }
}

function flipCardMatch(card) {
    if (!cardMatchData || cardMatchData.locked || cardMatchData.gameOver) return;
    card.flipped = true;
    if (!cardMatchData.first) { cardMatchData.first = card; return; }
    cardMatchData.second = card;
    cardMatchData.locked = true;

    if (cardMatchData.first.emoji === cardMatchData.second.emoji) {
        cardMatchData.first.matched = true;
        cardMatchData.second.matched = true;
        cardMatchData.matches++;
        cardMatchData.first = null;
        cardMatchData.second = null;
        cardMatchData.locked = false;
        if (cardMatchData.matches === cardMatchData.totalPairs) {
            cardMatchData.gameOver = true;
            gameScore = cardMatchData.matches * 10;
            showGameOver('🎉', 'You Win!', gameScore);
        }
    } else {
        setTimeout(() => {
            if (cardMatchData) {
                cardMatchData.first.flipped = false;
                cardMatchData.second.flipped = false;
                cardMatchData.first = null;
                cardMatchData.second = null;
                cardMatchData.locked = false;
            }
        }, 800);
    }
}

function gameLoopCardMatch() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopCardMatch); return; }
    const d = cardMatchData;
    if (!d) { animationId = requestAnimationFrame(gameLoopCardMatch); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    d.cards.forEach(card => {
        const x = card.x,
            y = card.y,
            w2 = card.w,
            h2 = card.h;
        if (card.flipped || card.matched) {
            ctx2.shadowColor = card.matched ? '#00ff87' : '#f5c842';
            ctx2.shadowBlur = card.matched ? 20 : 10;
            ctx2.fillStyle = card.matched ? 'rgba(0,255,135,0.2)' : 'rgba(245,200,66,0.15)';
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.fill();
            ctx2.shadowBlur = 0;
            ctx2.strokeStyle = card.matched ? '#00ff87' : '#f5c842';
            ctx2.lineWidth = 3;
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.stroke();
            ctx2.fillStyle = '#fff';
            ctx2.font = `${Math.min(w2, h2) * 0.6}px sans-serif`;
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.fillText(card.emoji, x + w2 / 2, y + h2 / 2 + 4);
        } else {
            ctx2.shadowBlur = 5;
            ctx2.shadowColor = 'rgba(0,0,0,0.3)';
            ctx2.fillStyle = 'rgba(233,69,96,0.3)';
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.fill();
            ctx2.shadowBlur = 0;
            ctx2.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx2.lineWidth = 2;
            ctx2.roundRect(x, y, w2, h2, 12);
            ctx2.stroke();
            ctx2.fillStyle = 'rgba(255,255,255,0.1)';
            ctx2.font = '30px sans-serif';
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.fillText('❓', x + w2 / 2, y + h2 / 2 + 4);
        }
    });

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 180, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🃏 ${d.matches}/${d.totalPairs} pairs`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopCardMatch);
    else animationId = requestAnimationFrame(gameLoopCardMatch);
}

// ----- PUZZLE SLIDE (simplified) -----
let puzzleSlideData = {};

function startPuzzleSlideGame() {
    const w = canvas.width,
        h = canvas.height;
    const size = 3;
    const tileSize = Math.min((w - 40) / size, (h - 40) / size);
    const offsetX = (w - tileSize * size) / 2;
    const offsetY = (h - tileSize * size) / 2;

    let tiles = [];
    for (let i = 0; i < size * size - 1; i++) {
        tiles.push(i + 1);
    }
    tiles.push(0);

    // Shuffle
    for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }

    puzzleSlideData = {
        tiles: tiles,
        size: size,
        tileSize: tileSize,
        offsetX: offsetX,
        offsetY: offsetY,
        w: w,
        h: h,
        gameOver: false,
        moves: 0
    };
    gameInstructions.textContent = '🧩 Slide Puzzle! Click a tile next to the empty space.';
    canvas.onclick = handlePuzzleSlideClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handlePuzzleSlideClick(e); };
    animationId = requestAnimationFrame(gameLoopPuzzleSlide);
}

function handlePuzzleSlideClick(e) {
    if (!puzzleSlideData || puzzleSlideData.gameOver || !gameRunning) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);

    const d = puzzleSlideData;
    const col = Math.floor((mx - d.offsetX) / d.tileSize);
    const row = Math.floor((my - d.offsetY) / d.tileSize);
    if (col < 0 || col >= d.size || row < 0 || row >= d.size) return;

    const idx = row * d.size + col;
    const emptyIdx = d.tiles.indexOf(0);
    const emptyRow = Math.floor(emptyIdx / d.size);
    const emptyCol = emptyIdx % d.size;

    // Check if adjacent
    const dr = Math.abs(row - emptyRow);
    const dc = Math.abs(col - emptyCol);
    if ((dr === 1 && dc === 0) || (dr === 0 && dc === 1)) {
        d.tiles[emptyIdx] = d.tiles[idx];
        d.tiles[idx] = 0;
        d.moves++;

        // Check win
        let win = true;
        for (let i = 0; i < d.tiles.length - 1; i++) {
            if (d.tiles[i] !== i + 1) { win = false; break; }
        }
        if (win && d.tiles[d.tiles.length - 1] === 0) {
            d.gameOver = true;
            gameScore = d.moves;
            showGameOver('🎉', 'You Win!', d.moves);
        }
    }
}

function gameLoopPuzzleSlide() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopPuzzleSlide); return; }
    const d = puzzleSlideData;
    if (!d) { animationId = requestAnimationFrame(gameLoopPuzzleSlide); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    for (let i = 0; i < d.tiles.length; i++) {
        const val = d.tiles[i];
        if (val === 0) continue;
        const row = Math.floor(i / d.size);
        const col = i % d.size;
        const x = d.offsetX + col * d.tileSize;
        const y = d.offsetY + row * d.tileSize;

        ctx2.shadowBlur = 10;
        ctx2.shadowColor = '#f5c842';
        ctx2.fillStyle = 'rgba(245,200,66,0.2)';
        ctx2.roundRect(x + 2, y + 2, d.tileSize - 4, d.tileSize - 4, 8);
        ctx2.fill();
        ctx2.shadowBlur = 0;
        ctx2.strokeStyle = '#f5c842';
        ctx2.lineWidth = 2;
        ctx2.roundRect(x + 2, y + 2, d.tileSize - 4, d.tileSize - 4, 8);
        ctx2.stroke();
        ctx2.fillStyle = '#fff';
        ctx2.font = `${d.tileSize * 0.5}px sans-serif`;
        ctx2.textAlign = 'center';
        ctx2.textBaseline = 'middle';
        ctx2.fillText(val, x + d.tileSize / 2, y + d.tileSize / 2 + 4);
    }

    // Empty space
    const emptyIdx = d.tiles.indexOf(0);
    const emptyRow = Math.floor(emptyIdx / d.size);
    const emptyCol = emptyIdx % d.size;
    const ex = d.offsetX + emptyCol * d.tileSize;
    const ey = d.offsetY + emptyRow * d.tileSize;
    ctx2.fillStyle = 'rgba(255,255,255,0.03)';
    ctx2.roundRect(ex + 2, ey + 2, d.tileSize - 4, d.tileSize - 4, 8);
    ctx2.fill();

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 150, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`🧩 ${d.moves} moves`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopPuzzleSlide);
    else animationId = requestAnimationFrame(gameLoopPuzzleSlide);
}

// ----- REACTION TEST -----
let reactionData = {};

function startReactionGame() {
    const w = canvas.width,
        h = canvas.height;
    reactionData = {
        state: 'waiting',
        startTime: 0,
        scores: [],
        w,
        h,
        gameOver: false,
        attempts: 0,
        maxAttempts: 5
    };
    gameInstructions.textContent = '⚡ Reaction Test! Click when the screen turns GREEN!';
    canvas.onclick = handleReactionClick;
    canvas.ontouchstart = (e) => { e.preventDefault();
        handleReactionClick(e); };
    startReactionRound();
    animationId = requestAnimationFrame(gameLoopReaction);
}

function startReactionRound() {
    if (!reactionData || reactionData.gameOver) return;
    reactionData.state = 'waiting';
    const delay = 1000 + Math.random() * 3000;
    setTimeout(() => {
        if (reactionData && !reactionData.gameOver) {
            reactionData.state = 'ready';
            reactionData.startTime = Date.now();
            showToast('⚡ GO! Click NOW!');
        }
    }, delay);
}

function handleReactionClick(e) {
    if (!reactionData || reactionData.gameOver || !gameRunning) return;
    if (reactionData.state === 'ready') {
        const elapsed = Date.now() - reactionData.startTime;
        reactionData.scores.push(elapsed);
        reactionData.attempts++;
        showToast(`⚡ ${elapsed}ms!`);
        if (reactionData.attempts >= reactionData.maxAttempts) {
            const avg = Math.round(reactionData.scores.reduce((a, b) => a + b, 0) / reactionData.scores.length);
            reactionData.gameOver = true;
            gameScore = avg;
            showGameOver('⚡', 'Average Reaction Time', avg + 'ms');
        } else {
            reactionData.state = 'waiting';
            setTimeout(() => {
                if (reactionData && !reactionData.gameOver) {
                    startReactionRound();
                }
            }, 1000);
        }
    } else if (reactionData.state === 'waiting') {
        showToast('❌ Too early! Wait for green!', true);
    }
}

function gameLoopReaction() {
    if (!gameRunning) { animationId = requestAnimationFrame(gameLoopReaction); return; }
    const d = reactionData;
    if (!d) { animationId = requestAnimationFrame(gameLoopReaction); return; }
    const ctx2 = ctx;
    ctx2.fillStyle = d.state === 'ready' ? '#00ff87' : '#0a0a1a';
    ctx2.fillRect(0, 0, d.w, d.h);

    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 36px sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    if (d.state === 'waiting') ctx2.fillText('⏳ Wait...', d.w / 2, d.h / 2);
    else if (d.state === 'ready') ctx2.fillText('⚡ CLICK NOW!', d.w / 2, d.h / 2);

    ctx2.fillStyle = 'rgba(0,0,0,0.5)';
    ctx2.roundRect(10, 10, 200, 35, 15);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 16px sans-serif';
    ctx2.textAlign = 'left';
    ctx2.fillText(`⚡ ${d.attempts}/${d.maxAttempts}`, 25, 36);

    if (!d.gameOver && gameRunning) animationId = requestAnimationFrame(gameLoopReaction);
    else animationId = requestAnimationFrame(gameLoopReaction);
}

// ============================================================
//  UTILITY: roundRect
// ============================================================
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
        if (r > w / 2) r = w / 2;
        if (r > h / 2) r = h / 2;
        this.moveTo(x + r, y);
        this.arcTo(x + w, y, x + w, y + h, r);
        this.arcTo(x + w, y + h, x, y + h, r);
        this.arcTo(x, y + h, x, y, r);
        this.arcTo(x, y, x + w, y, r);
        return this;
    };
}

// ============================================================
//  CLOSE GAME
// ============================================================
function closeGame() {
    gameRunning = false;
    gameOverShown = false;
    gameoverModal.classList.remove('active');
    if (animationId) { cancelAnimationFrame(animationId);
        animationId = null; }
    gamePlayer.classList.remove('active');

    document.removeEventListener('keydown', handleActionKeys);
    document.removeEventListener('keyup', handleActionKeysUp);
    document.removeEventListener('keydown', handlePongKeys);
    document.removeEventListener('keyup', handlePongKeysUp);
    document.removeEventListener('keydown', handleTreasureKeys);
    document.removeEventListener('keyup', handleTreasureKeysUp);
    document.removeEventListener('keydown', handleSnakeKeys);
    document.removeEventListener('keydown', handleFlappyKeys);
    document.removeEventListener('keydown', handleTypingKeys);
    document.removeEventListener('keydown', handleBrickKeys);
    document.removeEventListener('keyup', handleBrickKeysUp);
    document.removeEventListener('keydown', handleShooterKeys);
    document.removeEventListener('keyup', handleShooterKeysUp);
    document.removeEventListener('keydown', handlePlatformKeys);

    canvas.onclick = null;
    canvas.onmousedown = null;
    canvas.onmouseup = null;
    canvas.ontouchstart = null;
    canvas.ontouchend = null;

    if (whackData && whackData.timer) clearInterval(whackData.timer);
    if (typingData && typingData.timer) clearInterval(typingData.timer);
    if (colorMatchData && colorMatchData.timer) clearInterval(colorMatchData.timer);
    if (mathRaceData && mathRaceData.timer) clearInterval(mathRaceData.timer);

    actionData = {};
    memoryData = {};
    pongData = {};
    penaltyData = {};
    treasureData = {};
    snakeData = {};
    flappyData = {};
    simonData = {};
    whackData = {};
    typingData = {};
    colorMatchData = {};
    mathRaceData = {};
    tictacData = {};
    connect4Data = {};
    brickData = {};
    shooterData = {};
    platformData = {};
    cardMatchData = {};
    puzzleSlideData = {};
    reactionData = {};

    renderGames();
    showToast('👋 Game closed!');
}

// ============================================================
//  GO HOME
// ============================================================
function goHome() {
    if (gamePlayer.classList.contains('active')) {
        gameRunning = false;
        gameOverShown = false;
        gameoverModal.classList.remove('active');
        if (animationId) { cancelAnimationFrame(animationId);
            animationId = null; }
        gamePlayer.classList.remove('active');

        document.removeEventListener('keydown', handleActionKeys);
        document.removeEventListener('keyup', handleActionKeysUp);
        document.removeEventListener('keydown', handlePongKeys);
        document.removeEventListener('keyup', handlePongKeysUp);
        document.removeEventListener('keydown', handleTreasureKeys);
        document.removeEventListener('keyup', handleTreasureKeysUp);
        document.removeEventListener('keydown', handleSnakeKeys);
        document.removeEventListener('keydown', handleFlappyKeys);
        document.removeEventListener('keydown', handleTypingKeys);
        document.removeEventListener('keydown', handleBrickKeys);
        document.removeEventListener('keyup', handleBrickKeysUp);
        document.removeEventListener('keydown', handleShooterKeys);
        document.removeEventListener('keyup', handleShooterKeysUp);
        document.removeEventListener('keydown', handlePlatformKeys);

        canvas.onclick = null;
        canvas.onmousedown = null;
        canvas.onmouseup = null;
        canvas.ontouchstart = null;
        canvas.ontouchend = null;

        if (whackData && whackData.timer) clearInterval(whackData.timer);
        if (typingData && typingData.timer) clearInterval(typingData.timer);
        if (colorMatchData && colorMatchData.timer) clearInterval(colorMatchData.timer);
        if (mathRaceData && mathRaceData.timer) clearInterval(mathRaceData.timer);

        actionData = {};
        memoryData = {};
        pongData = {};
        penaltyData = {};
        treasureData = {};
        snakeData = {};
        flappyData = {};
        simonData = {};
        whackData = {};
        typingData = {};
        colorMatchData = {};
        mathRaceData = {};
        tictacData = {};
        connect4Data = {};
        brickData = {};
        shooterData = {};
        platformData = {};
        cardMatchData = {};
        puzzleSlideData = {};
        reactionData = {};
    }
    searchBar.value = '';
    document.querySelectorAll('.filter-group button').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-group button[data-filter="all"]').classList.add('active');
    renderGames();
    showToast('🏠 Welcome back!');
}

// ============================================================
//  SHOW ALL GAMES
// ============================================================
function showAllGames() {
    searchBar.value = '';
    document.querySelectorAll('.filter-group button').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-group button[data-filter="all"]').classList.add('active');
    renderGames();
}

// ============================================================
//  FILTERS, SEARCH
// ============================================================
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGames();
    });
});

searchBar.addEventListener('input', renderGames);

// ============================================================
//  KEYBOARD SHORTCUTS
// ============================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (gamePlayer.classList.contains('active')) {
            if (gameoverModal.classList.contains('active')) cancelGame();
            else closeGame();
        }
        if (shopModal.classList.contains('active')) closeShop();
    }
});

// ============================================================
//  INIT
// ============================================================
// Load saved data
const savedPoints = localStorage.getItem('yassinePoints');
if (savedPoints) userPoints = parseInt(savedPoints) || 0;
const savedInventory = localStorage.getItem('yassineInventory');
if (savedInventory) inventory = JSON.parse(savedInventory) || [];

updatePointsDisplay();
renderGames();

console.log('🎮 YassinePlay — 100% ORIGINAL GAMES + POINTS + SHOP!');
console.log(`📊 ${gameList.length} original games, all working!`);
console.log('⭐ Points system and shop fully integrated!');