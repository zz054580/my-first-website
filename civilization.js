(() => {
    const SAVE_KEY = "tinyCivilizationSaveV1";
    const SIZE = 8;
    const buildings = {
        house:  { name: "House", icon: "🏠", cost: { wood: 10 }, housing: 5 },
        farm:   { name: "Farm", icon: "🌾", cost: { wood: 8 }, food: 8 },
        lumber: { name: "Lumber Camp", icon: "🪓", cost: { wood: 6 }, wood: 6 },
        quarry: { name: "Quarry", icon: "⛏️", cost: { wood: 5, stone: 3 }, stone: 4 },
        market: { name: "Market", icon: "🏪", cost: { wood: 12, stone: 5 }, gold: 4 }
    };

    const terrainIcons = { meadow: "🌱", forest: "🌲", hills: "⛰️", water: "💧" };
    const defaultState = () => {
        const map = [];
        for (let i = 0; i < SIZE * SIZE; i++) {
            const r = Math.random();
            map.push({ terrain: r < .16 ? "forest" : r < .28 ? "hills" : r < .34 ? "water" : "meadow", building: null });
        }
        // Keep a small starting clearing around the settlement center.
        [27, 28, 35, 36].forEach(i => map[i] = { terrain: "meadow", building: null });
        map[27].building = "house";
        return { day: 1, food: 30, wood: 25, stone: 10, gold: 10, population: 5, happiness: 80, map };
    };

    let state = loadGame();
    let selectedBuilding = "house";

    const $ = id => document.getElementById(id);
    const mapEl = $("map");
    const messageEl = $("message");

    function loadGame() {
        try {
            const saved = localStorage.getItem(SAVE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && Array.isArray(parsed.map) && parsed.map.length === SIZE * SIZE) return parsed;
            }
        } catch (error) { console.warn("Could not load saved game", error); }
        return defaultState();
    }

    function saveGame() {
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
        catch (error) { console.warn("Could not save game", error); }
    }

    function countBuildings(type) {
        return state.map.filter(tile => tile.building === type).length;
    }
    function totalBuildings() {
        return state.map.filter(tile => tile.building).length;
    }
    function housing() {
        return 5 + countBuildings("house") * buildings.house.housing;
    }
    function costText(cost) {
        return Object.entries(cost).map(([key, amount]) => `${key}: ${amount}`).join(", ");
    }
    function canAfford(cost) {
        return Object.entries(cost).every(([key, amount]) => state[key] >= amount);
    }
    function spend(cost) {
        Object.entries(cost).forEach(([key, amount]) => state[key] -= amount);
    }
    function say(message) {
        messageEl.textContent = message;
    }

    function renderMap() {
        mapEl.innerHTML = "";
        state.map.forEach((tile, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = `tile ${tile.terrain}${tile.building ? " occupied" : ""}${!tile.building && selectedBuilding ? " selected-target" : ""}`;
            button.setAttribute("aria-label", tile.building ? buildings[tile.building].name : tile.terrain);
            button.textContent = tile.building ? buildings[tile.building].icon : terrainIcons[tile.terrain];
            button.title = tile.building ? buildings[tile.building].name : `${tile.terrain} — click to build`;
            button.addEventListener("click", () => placeBuilding(index));
            mapEl.appendChild(button);
        });
    }

    function render() {
        $("food").textContent = state.food;
        $("wood").textContent = state.wood;
        $("stone").textContent = state.stone;
        $("gold").textContent = state.gold;
        $("population").textContent = `${state.population} / ${housing()}`;
        $("day").textContent = state.day;
        $("happiness").textContent = `${state.happiness >= 65 ? "🙂" : state.happiness >= 35 ? "😐" : "☹️"} ${state.happiness}%`;
        $("housing").textContent = housing();
        $("building-count").textContent = totalBuildings();
        $("food-use").textContent = state.population;
        $("goal-text").textContent = state.food < state.population * 2
            ? "Your food stores are running low. Build a farm before ending another day."
            : state.population >= housing()
                ? "Your homes are full. Build another house to welcome more citizens."
                : "Keep food production ahead of consumption, then build homes to grow your settlement.";
        document.querySelectorAll(".building-option").forEach(button => {
            button.classList.toggle("selected", button.dataset.building === selectedBuilding);
        });
        renderMap();
        saveGame();
    }

    function placeBuilding(index) {
        const tile = state.map[index];
        if (tile.building) {
            say(`This tile already contains a ${buildings[tile.building].name.toLowerCase()}.`);
            return;
        }
        if (tile.terrain === "water") {
            say("You cannot build on water. Choose a meadow, forest, or hill tile.");
            return;
        }
        const building = buildings[selectedBuilding];
        if (!canAfford(building.cost)) {
            say(`Not enough resources for a ${building.name}. Required: ${costText(building.cost)}.`);
            return;
        }
        spend(building.cost);
        tile.building = selectedBuilding;
        say(`${building.name} constructed!`);
        render();
    }

    function endDay() {
        let producedFood = countBuildings("farm") * buildings.farm.food;
        let producedWood = countBuildings("lumber") * buildings.lumber.wood;
        let producedStone = countBuildings("quarry") * buildings.quarry.stone;
        let producedGold = countBuildings("market") * buildings.market.gold;

        state.food += producedFood - state.population;
        state.wood += producedWood;
        state.stone += producedStone;
        state.gold += producedGold;

        if (state.food < 0) {
            state.food = 0;
            state.happiness = Math.max(0, state.happiness - 15);
            say("Your settlement ran out of food! Happiness has fallen.");
        } else {
            state.happiness = Math.min(100, state.happiness + 2);
            say(`Day ${state.day} complete. Your buildings produced resources.`);
        }

        if (state.food >= 12 && state.population < housing() && state.happiness >= 40 && state.day % 2 === 0) {
            state.population += 1;
            state.food -= 5;
            say("A new family has joined your settlement!");
        }
        state.day += 1;
        render();
    }

    document.querySelectorAll(".building-option").forEach(button => {
        button.addEventListener("click", () => {
            selectedBuilding = button.dataset.building;
            $("instruction").textContent = `Selected: ${buildings[selectedBuilding].name}. Choose an empty tile on the map.`;
            say(`${buildings[selectedBuilding].name} selected. Choose a tile to construct it.`);
            render();
        });
    });

    $("cancel-build").addEventListener("click", () => {
        selectedBuilding = null;
        $("instruction").textContent = "Building selection cancelled. Choose a building to continue.";
        document.querySelectorAll(".building-option").forEach(button => button.classList.remove("selected"));
        say("Build selection cancelled.");
        renderMap();
    });

    $("next-day").addEventListener("click", endDay);

    $("reset-button").addEventListener("click", () => {
        if (!window.confirm("Start a new civilization? Your current settlement save will be replaced.")) return;
        state = defaultState();
        selectedBuilding = "house";
        $("instruction").textContent = "Choose a building, then select an empty tile.";
        say("A new settlement has begun. Good luck, founder!");
        render();
    });

    render();
})();