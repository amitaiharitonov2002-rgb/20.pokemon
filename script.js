// Pokemon Fire Red Battle Game

const pokemonList = {
    charizard: {
        name: "Charizard",
        emoji: "🔥",
        maxHP: 200,
        attack: 85,
        defense: 78,
        type: "Fire",
    },
    venusaur: {
        name: "Venusaur",
        emoji: "🌿",
        maxHP: 180,
        attack: 80,
        defense: 83,
        type: "Grass",
    },
    blastoise: {
        name: "Blastoise",
        emoji: "💧",
        maxHP: 190,
        attack: 82,
        defense: 80,
        type: "Water",
    },
    pikachu: {
        name: "Pikachu",
        emoji: "⚡",
        maxHP: 150,
        attack: 75,
        defense: 60,
        type: "Electric",
    },
    dragonite: {
        name: "Dragonite",
        emoji: "🐉",
        maxHP: 220,
        attack: 134,
        defense: 95,
        type: "Dragon",
    },
    gyarados: {
        name: "Gyarados",
        emoji: "🐉",
        maxHP: 210,
        attack: 125,
        defense: 79,
        type: "Water",
    },
    arcanine: {
        name: "Arcanine",
        emoji: "🐕",
        maxHP: 190,
        attack: 110,
        defense: 80,
        type: "Fire",
    },
    lapras: {
        name: "Lapras",
        emoji: "🦕",
        maxHP: 220,
        attack: 85,
        defense: 80,
        type: "Water",
    },
    snorlax: {
        name: "Snorlax",
        emoji: "🦘",
        maxHP: 250,
        attack: 110,
        defense: 65,
        type: "Normal",
    },
    machamp: {
        name: "Machamp",
        emoji: "💪",
        maxHP: 180,
        attack: 130,
        defense: 80,
        type: "Fighting",
    },
    alakazam: {
        name: "Alakazam",
        emoji: "🧠",
        maxHP: 155,
        attack: 65,
        defense: 95,
        type: "Electric",
    },
    articuno: {
        name: "Articuno",
        emoji: "🦅",
        maxHP: 215,
        attack: 85,
        defense: 100,
        type: "Ice",
    },
    zapdos: {
        name: "Zapdos",
        emoji: "⚡",
        maxHP: 215,
        attack: 90,
        defense: 85,
        type: "Electric",
    },
    moltres: {
        name: "Moltres",
        emoji: "🔥",
        maxHP: 215,
        attack: 100,
        defense: 90,
        type: "Fire",
    },
    mewtwo: {
        name: "Mewtwo",
        emoji: "👾",
        maxHP: 230,
        attack: 110,
        defense: 90,
        type: "Electric",
    },
};

// התקפות לפי סוג פוקימון
const movesByType = {
    Fire: [
        { name: "Flamethrower", power: 90, type: "Fire", accuracy: 100 },
        { name: "Ember", power: 40, type: "Fire", accuracy: 100 },
        { name: "Fire Punch", power: 75, type: "Fire", accuracy: 100 },
        { name: "Flame Burst", power: 70, type: "Fire", accuracy: 100 },
    ],
    Water: [
        { name: "Hydro Pump", power: 110, type: "Water", accuracy: 80 },
        { name: "Water Gun", power: 40, type: "Water", accuracy: 100 },
        { name: "Aqua Jet", power: 60, type: "Water", accuracy: 100 },
        { name: "Bubble Beam", power: 65, type: "Water", accuracy: 100 },
    ],
    Grass: [
        { name: "Solar Beam", power: 120, type: "Grass", accuracy: 100 },
        { name: "Razor Leaf", power: 55, type: "Grass", accuracy: 95 },
        { name: "Vine Whip", power: 45, type: "Grass", accuracy: 100 },
        { name: "Leaf Storm", power: 130, type: "Grass", accuracy: 90 },
    ],
    Electric: [
        { name: "Thunderbolt", power: 90, type: "Electric", accuracy: 100 },
        { name: "Thunder Wave", power: 0, type: "Electric", accuracy: 100 },
        { name: "Thunder Shock", power: 40, type: "Electric", accuracy: 100 },
        { name: "Discharge", power: 80, type: "Electric", accuracy: 100 },
    ],
    Dragon: [
        { name: "Outrage", power: 120, type: "Dragon", accuracy: 100 },
        { name: "Dragon Claw", power: 80, type: "Dragon", accuracy: 100 },
        { name: "Dragon Breath", power: 60, type: "Dragon", accuracy: 100 },
        { name: "Dragon Dance", power: 0, type: "Dragon", accuracy: 100 },
    ],
    Normal: [
        { name: "Hyper Beam", power: 150, type: "Normal", accuracy: 90 },
        { name: "Double-Edge", power: 120, type: "Normal", accuracy: 100 },
        { name: "Body Slam", power: 85, type: "Normal", accuracy: 100 },
        { name: "Take Down", power: 90, type: "Normal", accuracy: 85 },
    ],
    Fighting: [
        { name: "Close Combat", power: 120, type: "Fighting", accuracy: 100 },
        { name: "Dynamic Punch", power: 100, type: "Fighting", accuracy: 50 },
        { name: "Focus Blast", power: 120, type: "Fighting", accuracy: 70 },
        { name: "Stone Edge", power: 100, type: "Rock", accuracy: 80 },
    ],
    Ice: [
        { name: "Blizzard", power: 110, type: "Ice", accuracy: 70 },
        { name: "Ice Beam", power: 90, type: "Ice", accuracy: 100 },
        { name: "Ice Shard", power: 40, type: "Ice", accuracy: 100 },
        { name: "Avalanche", power: 60, type: "Ice", accuracy: 100 },
    ],
};

// מערכת יעילות סוגים - Rock-Paper-Scissors של פוקימונים
const typeMatchups = {
    Fire: { strong: ["Grass", "Bug", "Steel"], weak: ["Water", "Ground", "Rock"] },
    Water: { strong: ["Fire", "Ground", "Rock"], weak: ["Electric", "Grass"] },
    Grass: { strong: ["Water", "Ground", "Rock"], weak: ["Fire", "Ice", "Poison", "Flying", "Bug"] },
    Electric: { strong: ["Water", "Flying"], weak: ["Ground"] },
    Dragon: { strong: ["Dragon"], weak: ["Ice", "Dragon"] },
    Normal: { strong: [], weak: ["Fighting"] },
    Fighting: { strong: ["Normal", "Ice", "Rock"], weak: ["Flying", "Electric"] },
    Ice: { strong: ["Flying", "Ground", "Grass", "Dragon"], weak: ["Fire", "Fighting", "Rock", "Steel"] },
};

const movesList = {
    0: { name: "Flamethrower", power: 90, type: "Fire", accuracy: 100 },
    1: { name: "Ember", power: 40, type: "Fire", accuracy: 100 },
    2: { name: "Wing Attack", power: 60, type: "Normal", accuracy: 100 },
    3: { name: "Dragon Claw", power: 80, type: "Dragon", accuracy: 100 },
};

class Pokemon {
    constructor(name, maxHP, attack, defense, type, emoji) {
        this.name = name;
        this.maxHP = maxHP;
        this.currentHP = maxHP;
        this.attack = attack;
        this.defense = defense;
        this.type = type;
        this.emoji = emoji;
    }

    takeDamage(damage) {
        this.currentHP = Math.max(0, this.currentHP - damage);
    }

    heal(amount) {
        this.currentHP = Math.min(this.maxHP, this.currentHP + amount);
    }

    getHPPercentage() {
        return (this.currentHP / this.maxHP) * 100;
    }

    isAlive() {
        return this.currentHP > 0;
    }
}

class BattleGame {
    constructor(playerPokemonName) {
        this.playerPokemon = this.createPokemon(playerPokemonName);
        this.playerMoves = movesByType[this.playerPokemon.type];
        this.enemyPokemon = this.createRandomPokemon(true);
        this.enemyMoves = movesByType[this.enemyPokemon.type];
        this.battleLog = document.getElementById("battleText");
        this.gameStatus = document.getElementById("gameStatus");
        this.gameOver = false;
        this.lastDamage = 0;
        this.effectivenessMessage = "";
        this.initializeUI();
    }

    createPokemon(pokemonName) {
        const poke = pokemonList[pokemonName];
        return new Pokemon(poke.name, poke.maxHP, poke.attack, poke.defense, poke.type, poke.emoji);
    }

    createRandomPokemon(isEnemy = false) {
        const pokemonNames = Object.keys(pokemonList);
        const randomName = pokemonNames[Math.floor(Math.random() * pokemonNames.length)];
        const poke = pokemonList[randomName];
        return new Pokemon(poke.name, poke.maxHP, poke.attack, poke.defense, poke.type, poke.emoji);
    }

    initializeUI() {
        document.getElementById("playerName").textContent = this.playerPokemon.name;
        document.getElementById("enemyName").textContent = this.enemyPokemon.name;
        document.getElementById("playerSprite").textContent = this.playerPokemon.emoji;
        document.getElementById("enemySprite").textContent = this.enemyPokemon.emoji;
        this.updateHPBars();
        this.updateMoveButtons();
        this.battleLog.textContent = `${this.enemyPokemon.name} מופיע!`;
    }

    updateMoveButtons() {
        const buttons = document.querySelectorAll(".move-btn");
        buttons.forEach((btn, index) => {
            if (index < this.playerMoves.length) {
                const move = this.playerMoves[index];
                btn.style.display = "flex";
                btn.querySelector(".move-name").textContent = move.name;
                
                const typeEmoji = {
                    "Fire": "🔥",
                    "Water": "💧",
                    "Grass": "🌿",
                    "Electric": "⚡",
                    "Dragon": "🐉",
                    "Normal": "⚪",
                    "Fighting": "💪",
                    "Ice": "❄️"
                };
                
                const emoji = typeEmoji[move.type] || "⚪";
                btn.querySelector(".move-type").textContent = emoji + ` ${move.type}`;
                btn.querySelector(".move-type").className = `move-type ${move.type.toLowerCase()}`;
                btn.setAttribute("data-move", index);
            } else {
                btn.style.display = "none";
            }
        });
    }

    calculateDamage(attacker, defender, move) {
        const baseDamage = move.power;
        const attackModifier = attacker.attack / 100;
        const randomFactor = 0.8 + Math.random() * 0.4;
        
        let effectiveness = 1;
        let effectivenessMessage = "";
        
        // בדוק יעילות סוג התקפה נגד סוג ההגנה
        const matchup = typeMatchups[move.type];
        if (matchup) {
            if (matchup.strong.includes(defender.type)) {
                effectiveness = 1.5;
                effectivenessMessage = "💥 זה היתה התקפה יעילה מאוד!";
            } else if (matchup.weak.includes(defender.type)) {
                effectiveness = 0.5;
                effectivenessMessage = "⚠️ זה לא היתה כל כך יעילה...";
            }
        }
        
        const damage = Math.max(1, Math.round(baseDamage * attackModifier * effectiveness * randomFactor));
        return { damage, effectiveness, effectivenessMessage };
    }

    playerAttack(moveIndex) {
        if (this.gameOver) return;

        const move = this.playerMoves[moveIndex];
        const { damage, effectiveness, effectivenessMessage } = 
            this.calculateDamage(this.playerPokemon, this.enemyPokemon, move);
        
        this.enemyPokemon.takeDamage(damage);
        this.effectivenessMessage = effectivenessMessage;
        
        let message = `${this.playerPokemon.name} השתמש ב-${move.name}!\nנגרם ${damage} נזק!`;
        if (effectivenessMessage) {
            message += "\n" + effectivenessMessage;
        }
        this.battleLog.textContent = message;
        
        document.getElementById("enemySprite").classList.add("hit");
        setTimeout(() => document.getElementById("enemySprite").classList.remove("hit"), 300);

        this.updateHPBars();

        if (!this.enemyPokemon.isAlive()) {
            setTimeout(() => this.endGame(true), 1000);
            return;
        }

        setTimeout(() => this.enemyAttack(), 1500);
    }

    enemyAttack() {
        const moveIndex = Math.floor(Math.random() * this.enemyMoves.length);
        const move = this.enemyMoves[moveIndex];
        const { damage, effectiveness, effectivenessMessage } = 
            this.calculateDamage(this.enemyPokemon, this.playerPokemon, move);
        
        this.playerPokemon.takeDamage(damage);
        
        let message = `${this.enemyPokemon.name} השתמש ב-${move.name}!\nנגרם ${damage} נזק!`;
        if (effectivenessMessage) {
            message += "\n" + effectivenessMessage;
        }
        this.battleLog.textContent = message;
        
        document.getElementById("playerSprite").classList.add("hit");
        setTimeout(() => document.getElementById("playerSprite").classList.remove("hit"), 300);

        this.updateHPBars();

        if (!this.playerPokemon.isAlive()) {
            setTimeout(() => this.endGame(false), 1000);
            return;
        }

        this.enableMoves(true);
    }

    updateHPBars() {
        const playerHPPercent = this.playerPokemon.getHPPercentage();
        const enemyHPPercent = this.enemyPokemon.getHPPercentage();

        document.getElementById("playerHP").style.width = playerHPPercent + "%";
        document.getElementById("enemyHP").style.width = enemyHPPercent + "%";

        document.getElementById("playerHPText").textContent = 
            `${this.playerPokemon.currentHP}/${this.playerPokemon.maxHP}`;
        document.getElementById("enemyHPText").textContent = 
            `${this.enemyPokemon.currentHP}/${this.enemyPokemon.maxHP}`;
    }

    enableMoves(enable) {
        const buttons = document.querySelectorAll(".move-btn");
        buttons.forEach(btn => {
            btn.disabled = !enable;
        });
    }

    endGame(playerWon) {
        this.gameOver = true;
        this.enableMoves(false);

        if (playerWon) {
            this.gameStatus.classList.add("victory");
            this.gameStatus.textContent = `🎉 ניצחון! ${this.playerPokemon.name} ניצח!`;
            this.battleLog.textContent = `${this.enemyPokemon.name} אין יותר כוחות!`;
        } else {
            this.gameStatus.classList.add("defeat");
            this.gameStatus.textContent = `💔 הפסד! ${this.playerPokemon.name} אין יותר כוחות!`;
            this.battleLog.textContent = `אתה צריך Pokémon נוסף!`;
        }
    }
}

// Initialize the game
let game;

document.addEventListener("DOMContentLoaded", function () {
    // Pokemon Selection
    const pokemonCards = document.querySelectorAll(".pokemon-card");
    const selectionScreen = document.getElementById("selectionScreen");
    const battleScreen = document.getElementById("battleScreen");

    pokemonCards.forEach(card => {
        card.addEventListener("click", function () {
            const selectedPokemon = this.getAttribute("data-pokemon");
            
            // הסתר מסך בחירה והצג מסך קרבות
            selectionScreen.style.display = "none";
            battleScreen.style.display = "block";
            
            // ערוך משחק חדש עם הפוקימון שנבחר
            game = new BattleGame(selectedPokemon);
            
            // הוסף event listeners להתקפות
            const moveButtons = document.querySelectorAll(".move-btn");
            moveButtons.forEach(button => {
                button.addEventListener("click", function () {
                    const moveIndex = this.getAttribute("data-move");
                    game.enableMoves(false);
                    game.playerAttack(parseInt(moveIndex));
                });
            });
        });
    });
});
