(function (KW) {
  "use strict";

  var SAVE_KEY = "hangul_maeul_save_v1";
  var RESPAWN_MS = 15000;
  var DEFAULT_BLUEPRINTS_PER_WORLD = 12;
  var KNOWN_WORLD_IDS = ["world1", "world2", "world3", "world4"];
  var VALID_SETTING_KEYS = {
    showRomanization: true,
    showEnglish: true,
    audioEnabled: true,
    musicEnabled: true
  };

  var _debugUnlockAll = false;

  // Persistent object reference exposed as KW.state
  var state = {
    activeWorldId: "world1",
    selectedBlueprintId: null,
    placingDecorId: null,
    inventory: {},
    builtBlueprints: {},
    collectedNodes: {},
    placedDecors: {},
    discoveredWords: {},
    settings: {
      showRomanization: true,
      showEnglish: true,
      audioEnabled: true,
      musicEnabled: false
    }
  };

  KW.state = state;

  function createDefaultSettings() {
    return {
      showRomanization: true,
      showEnglish: true,
      audioEnabled: true,
      musicEnabled: false
    };
  }

  function ensureWorldBuckets(worldId) {
    if (!worldId || typeof worldId !== "string") {
      return;
    }
    if (!state.inventory[worldId] || typeof state.inventory[worldId] !== "object") {
      state.inventory[worldId] = {};
    }
    if (!state.builtBlueprints[worldId] || typeof state.builtBlueprints[worldId] !== "object") {
      state.builtBlueprints[worldId] = {};
    }
    if (!state.collectedNodes[worldId] || typeof state.collectedNodes[worldId] !== "object") {
      state.collectedNodes[worldId] = {};
    }
    if (!Array.isArray(state.placedDecors[worldId])) {
      state.placedDecors[worldId] = [];
    }
  }

  function ensureAllKnownWorldBuckets() {
    var i;
    for (i = 0; i < KNOWN_WORLD_IDS.length; i++) {
      ensureWorldBuckets(KNOWN_WORLD_IDS[i]);
    }
    if (Array.isArray(KW.WORLDS)) {
      for (i = 0; i < KW.WORLDS.length; i++) {
        if (KW.WORLDS[i] && KW.WORLDS[i].id) {
          ensureWorldBuckets(KW.WORLDS[i].id);
        }
      }
    }
    if (state.activeWorldId) {
      ensureWorldBuckets(state.activeWorldId);
    }
  }

  function applyDefaults() {
    state.activeWorldId = "world1";
    state.selectedBlueprintId = null;
    state.placingDecorId = null;
    state.inventory = {};
    state.builtBlueprints = {};
    state.collectedNodes = {};
    state.placedDecors = {};
    state.discoveredWords = {};
    state.settings = createDefaultSettings();
    ensureAllKnownWorldBuckets();
  }

  function readStorageRaw() {
    try {
      if (typeof localStorage === "undefined" || !localStorage) {
        return null;
      }
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
    } catch (err) {
      return null;
    }
  }

  function hydrateFromParsed(saved) {
    applyDefaults();
    if (!saved) {
      return;
    }

    if (typeof saved.activeWorldId === "string" && saved.activeWorldId) {
      state.activeWorldId = saved.activeWorldId;
    }

    var wId;
    if (saved.inventory && typeof saved.inventory === "object") {
      var invWorlds = Object.keys(saved.inventory);
      for (var i = 0; i < invWorlds.length; i++) {
        wId = invWorlds[i];
        var invSrc = saved.inventory[wId];
        if (!invSrc || typeof invSrc !== "object") continue;
        ensureWorldBuckets(wId);
        var itemKeys = Object.keys(invSrc);
        for (var j = 0; j < itemKeys.length; j++) {
          var itemId = itemKeys[j];
          var cnt = Math.floor(Number(invSrc[itemId]));
          if (cnt > 0 && isFinite(cnt)) {
            state.inventory[wId][itemId] = cnt;
          }
        }
      }
    }

    if (saved.builtBlueprints && typeof saved.builtBlueprints === "object") {
      var bpWorlds = Object.keys(saved.builtBlueprints);
      for (var bi = 0; bi < bpWorlds.length; bi++) {
        wId = bpWorlds[bi];
        var bpSrc = saved.builtBlueprints[wId];
        if (!bpSrc || typeof bpSrc !== "object") continue;
        ensureWorldBuckets(wId);
        var bpKeys = Object.keys(bpSrc);
        for (var bj = 0; bj < bpKeys.length; bj++) {
          var bpId = bpKeys[bj];
          if (bpSrc[bpId]) {
            state.builtBlueprints[wId][bpId] = true;
          }
        }
      }
    }

    if (saved.collectedNodes && typeof saved.collectedNodes === "object") {
      var nodeWorlds = Object.keys(saved.collectedNodes);
      for (var ni = 0; ni < nodeWorlds.length; ni++) {
        wId = nodeWorlds[ni];
        var nodeSrc = saved.collectedNodes[wId];
        if (!nodeSrc || typeof nodeSrc !== "object") continue;
        ensureWorldBuckets(wId);
        var nodeKeys = Object.keys(nodeSrc);
        for (var nj = 0; nj < nodeKeys.length; nj++) {
          var nodeId = nodeKeys[nj];
          var ts = Number(nodeSrc[nodeId]);
          if (ts > 0 && isFinite(ts)) {
            state.collectedNodes[wId][nodeId] = ts;
          }
        }
      }
    }

    if (saved.placedDecors && typeof saved.placedDecors === "object") {
      var decWorlds = Object.keys(saved.placedDecors);
      for (var di = 0; di < decWorlds.length; di++) {
        wId = decWorlds[di];
        var decList = saved.placedDecors[wId];
        if (!Array.isArray(decList)) continue;
        ensureWorldBuckets(wId);
        for (var dj = 0; dj < decList.length; dj++) {
          var entry = decList[dj];
          if (!entry || typeof entry !== "object") continue;
          if (typeof entry.decorId !== "string" || !entry.decorId) continue;
          var x = Number(entry.x);
          var y = Number(entry.y);
          if (!isFinite(x) || !isFinite(y)) continue;
          var entryUid = typeof entry.uid === "string" && entry.uid
            ? entry.uid
            : (KW.utils && KW.utils.uid ? KW.utils.uid("dec") : "dec_" + dj);
          state.placedDecors[wId].push({
            uid: entryUid,
            decorId: entry.decorId,
            x: x,
            y: y
          });
        }
      }
    }

    if (saved.discoveredWords && typeof saved.discoveredWords === "object") {
      var discKeys = Object.keys(saved.discoveredWords);
      for (var wi = 0; wi < discKeys.length; wi++) {
        var dk = discKeys[wi];
        if (saved.discoveredWords[dk]) {
          state.discoveredWords[dk] = true;
        }
      }
    }

    if (saved.settings && typeof saved.settings === "object") {
      var settingKeys = Object.keys(VALID_SETTING_KEYS);
      for (var si = 0; si < settingKeys.length; si++) {
        var sk = settingKeys[si];
        if (typeof saved.settings[sk] === "boolean") {
          state.settings[sk] = saved.settings[sk];
        }
      }
    }

    ensureAllKnownWorldBuckets();

    // If worlds are already registered, ensure activeWorldId points to a valid unlocked world.
    if (Array.isArray(KW.WORLDS) && KW.WORLDS.length > 0) {
      if (!KW.WORLD_MAP[state.activeWorldId] || !KW.store.isWorldUnlocked(state.activeWorldId)) {
        state.activeWorldId = KW.WORLDS[0].id || "world1";
      }
    }
  }

  function countBuiltForWorld(worldId, world) {
    var builtMap = state.builtBlueprints[worldId];
    if (!builtMap || typeof builtMap !== "object") {
      return 0;
    }
    if (world && Array.isArray(world.blueprints)) {
      var count = 0;
      for (var i = 0; i < world.blueprints.length; i++) {
        var bp = world.blueprints[i];
        if (bp && bp.id && builtMap[bp.id]) {
          count += 1;
        }
      }
      return count;
    }
    var keys = Object.keys(builtMap);
    var rawCount = 0;
    for (var j = 0; j < keys.length; j++) {
      if (builtMap[keys[j]]) {
        rawCount += 1;
      }
    }
    return rawCount;
  }

  function getPreviousWorldId(worldId) {
    var world = KW.WORLD_MAP ? KW.WORLD_MAP[worldId] : null;
    if (world && Array.isArray(KW.WORLDS) && KW.WORLDS.length > 0) {
      var targetOrder = (Number(world.order) || 1) - 1;
      if (targetOrder < 1) {
        return null;
      }
      for (var i = 0; i < KW.WORLDS.length; i++) {
        if (KW.WORLDS[i] && Number(KW.WORLDS[i].order) === targetOrder) {
          return KW.WORLDS[i].id;
        }
      }
    }
    var fallbackPrev = {
      world2: "world1",
      world3: "world2",
      world4: "world3"
    };
    return fallbackPrev[worldId] || null;
  }

  function findBlueprint(world, bpId) {
    if (!world || !Array.isArray(world.blueprints) || !bpId) {
      return null;
    }
    for (var i = 0; i < world.blueprints.length; i++) {
      if (world.blueprints[i] && world.blueprints[i].id === bpId) {
        return world.blueprints[i];
      }
    }
    return null;
  }

  function findDecor(world, decorId) {
    if (!world || !Array.isArray(world.decorations) || !decorId) {
      return null;
    }
    for (var i = 0; i < world.decorations.length; i++) {
      if (world.decorations[i] && world.decorations[i].id === decorId) {
        return world.decorations[i];
      }
    }
    return null;
  }

  function findResourceNode(world, nodeId) {
    if (!world || !Array.isArray(world.resourceNodes) || !nodeId) {
      return null;
    }
    for (var i = 0; i < world.resourceNodes.length; i++) {
      if (world.resourceNodes[i] && world.resourceNodes[i].id === nodeId) {
        return world.resourceNodes[i];
      }
    }
    return null;
  }

  function hasRecipeItems(worldId, recipe) {
    if (!recipe || typeof recipe !== "object") {
      return true;
    }
    var itemIds = Object.keys(recipe);
    for (var i = 0; i < itemIds.length; i++) {
      var itemId = itemIds[i];
      var required = Number(recipe[itemId]) || 0;
      if (required > 0 && KW.store.getItemCount(worldId, itemId) < required) {
        return false;
      }
    }
    return true;
  }

  function deductRecipeItems(worldId, recipe) {
    if (!recipe || typeof recipe !== "object") {
      return;
    }
    ensureWorldBuckets(worldId);
    var itemIds = Object.keys(recipe);
    for (var i = 0; i < itemIds.length; i++) {
      var itemId = itemIds[i];
      var required = Number(recipe[itemId]) || 0;
      if (required > 0) {
        var current = KW.store.getItemCount(worldId, itemId);
        state.inventory[worldId][itemId] = Math.max(0, current - required);
      }
    }
  }

  function processRespawnsInternal(nowMs, emitEvents) {
    var now = typeof nowMs === "number" && !isNaN(nowMs) ? nowMs : Date.now();
    var changed = false;
    var respawnedCount = 0;
    var affectedWorlds = Object.create(null);

    // 1. Restore collected nodes whose cooldown expired.
    var collectedWorldIds = Object.keys(state.collectedNodes);
    for (var wi = 0; wi < collectedWorldIds.length; wi++) {
      var wId = collectedWorldIds[wi];
      var collectedMap = state.collectedNodes[wId];
      if (!collectedMap || typeof collectedMap !== "object") continue;

      var nodeIds = Object.keys(collectedMap);
      for (var ni = 0; ni < nodeIds.length; ni++) {
        var nId = nodeIds[ni];
        var respawnAt = collectedMap[nId];
        if (typeof respawnAt !== "number" || !isFinite(respawnAt) || respawnAt <= now) {
          delete collectedMap[nId];
          changed = true;
          respawnedCount += 1;
          affectedWorlds[wId] = true;
        }
      }
    }

    // 2. Smart anti-softlock check across registered worlds.
    var worlds = Array.isArray(KW.WORLDS) ? KW.WORLDS : [];
    for (var i = 0; i < worlds.length; i++) {
      var world = worlds[i];
      if (!world || !world.id) continue;
      var worldId = world.id;
      var worldCollected = state.collectedNodes[worldId];
      if (!worldCollected || Object.keys(worldCollected).length === 0) {
        continue;
      }

      var blueprints = Array.isArray(world.blueprints) ? world.blueprints : [];
      var maxNeededByItem = Object.create(null);
      for (var bi = 0; bi < blueprints.length; bi++) {
        var bp = blueprints[bi];
        if (!bp || !bp.id || KW.store.isBlueprintBuilt(worldId, bp.id)) {
          continue;
        }
        var recipe = bp.recipe || {};
        var rItems = Object.keys(recipe);
        for (var ri = 0; ri < rItems.length; ri++) {
          var rItemId = rItems[ri];
          var reqQty = Number(recipe[rItemId]) || 0;
          if (reqQty > (maxNeededByItem[rItemId] || 0)) {
            maxNeededByItem[rItemId] = reqQty;
          }
        }
      }

      var neededItemIds = Object.keys(maxNeededByItem);
      if (neededItemIds.length === 0) {
        continue;
      }

      var activeCountByItem = Object.create(null);
      var collectedListByItem = Object.create(null);
      var nodes = Array.isArray(world.resourceNodes) ? world.resourceNodes : [];
      for (var idx = 0; idx < nodes.length; idx++) {
        var node = nodes[idx];
        if (!node || !node.id || !node.itemId) continue;
        if (Object.prototype.hasOwnProperty.call(worldCollected, node.id)) {
          if (!collectedListByItem[node.itemId]) {
            collectedListByItem[node.itemId] = [];
          }
          collectedListByItem[node.itemId].push({
            id: node.id,
            respawnAt: worldCollected[node.id]
          });
        } else {
          activeCountByItem[node.itemId] = (activeCountByItem[node.itemId] || 0) + 1;
        }
      }

      for (var ki = 0; ki < neededItemIds.length; ki++) {
        var itemId = neededItemIds[ki];
        var needed = maxNeededByItem[itemId];
        var playerCount = KW.store.getItemCount(worldId, itemId);
        var activeMapNodes = activeCountByItem[itemId] || 0;

        if (playerCount + activeMapNodes < needed) {
          var candidates = collectedListByItem[itemId];
          if (candidates && candidates.length > 0) {
            // Respawn the collected node closest to finishing its cooldown.
            var bestIdx = 0;
            for (var ci = 1; ci < candidates.length; ci++) {
              if (candidates[ci].respawnAt < candidates[bestIdx].respawnAt) {
                bestIdx = ci;
              }
            }
            var chosen = candidates[bestIdx];
            delete worldCollected[chosen.id];
            changed = true;
            respawnedCount += 1;
            affectedWorlds[worldId] = true;
          }
        }
      }
    }

    if (changed) {
      KW.store.save();
      if (emitEvents && KW.events) {
        KW.events.emit("nodes:respawned", {
          worldIds: Object.keys(affectedWorlds),
          count: respawnedCount
        });
        KW.events.emit("state:changed", { state: state });
      }
    }

    return respawnedCount;
  }

  // Initialize default structure immediately so store calls before init() never crash.
  applyDefaults();

  KW.store = {
    /**
     * Load saved progress from localStorage or initialize defaults.
     */
    init: function () {
      _debugUnlockAll = false;
      var saved = readStorageRaw();
      hydrateFromParsed(saved);
      processRespawnsInternal(Date.now(), false);
      if (KW.events) {
        KW.events.emit("state:changed", { state: state });
      }
      return state;
    },

    /**
     * Persist current game state to localStorage safely.
     */
    save: function () {
      try {
        if (typeof localStorage === "undefined" || !localStorage) {
          return false;
        }
        var payload = {
          activeWorldId: state.activeWorldId,
          inventory: state.inventory,
          builtBlueprints: state.builtBlueprints,
          collectedNodes: state.collectedNodes,
          placedDecors: state.placedDecors,
          discoveredWords: state.discoveredWords,
          settings: state.settings
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
        return true;
      } catch (err) {
        return false;
      }
    },

    /**
     * Reset all progress cleanly, persist, and emit 'state:changed'.
     */
    reset: function () {
      _debugUnlockAll = false;
      applyDefaults();
      try {
        if (typeof localStorage !== "undefined" && localStorage) {
          localStorage.removeItem(SAVE_KEY);
        }
      } catch (err) {
        // Ignore storage errors
      }
      KW.store.save();
      if (KW.player && typeof KW.player.initForWorld === "function") {
        var firstWorld = KW.store.getActiveWorld();
        if (firstWorld) {
          KW.player.initForWorld(firstWorld);
        }
      }
      if (KW.events) {
        KW.events.emit("state:changed", { state: state });
      }
      return state;
    },

    /**
     * Return the active worldDef (or first registered world, or null).
     */
    getActiveWorld: function () {
      if (KW.WORLD_MAP && KW.WORLD_MAP[state.activeWorldId]) {
        return KW.WORLD_MAP[state.activeWorldId];
      }
      if (Array.isArray(KW.WORLDS) && KW.WORLDS.length > 0) {
        return KW.WORLDS[0];
      }
      return null;
    },

    /**
     * Return worldDef by worldId, or null if not registered.
     */
    getWorldById: function (worldId) {
      if (!worldId || !KW.WORLD_MAP) {
        return null;
      }
      return KW.WORLD_MAP[worldId] || null;
    },

    /**
     * Return whether a world is unlocked.
     * world1 is always unlocked; world N unlocks when world N-1 has all blueprints built (>= 12).
     */
    isWorldUnlocked: function (worldId) {
      if (!worldId || typeof worldId !== "string") {
        return false;
      }
      var isKnown = Boolean(
        (KW.WORLD_MAP && KW.WORLD_MAP[worldId]) ||
        KNOWN_WORLD_IDS.indexOf(worldId) !== -1
      );
      if (!isKnown) {
        return false;
      }
      if (_debugUnlockAll) {
        return true;
      }
      if (worldId === "world1") {
        return true;
      }
      var world = KW.store.getWorldById(worldId);
      if (world && Number(world.order) === 1) {
        return true;
      }

      var prevId = getPreviousWorldId(worldId);
      if (!prevId) {
        return false;
      }
      var prevWorld = KW.store.getWorldById(prevId);
      var required = (prevWorld && Array.isArray(prevWorld.blueprints) && prevWorld.blueprints.length > 0)
        ? prevWorld.blueprints.length
        : DEFAULT_BLUEPRINTS_PER_WORLD;

      var builtCount = countBuiltForWorld(prevId, prevWorld);
      return builtCount >= required;
    },

    /**
     * Return progress summary { built, total, percent, portalOpen } for worldId.
     */
    getWorldProgress: function (worldId) {
      var world = KW.store.getWorldById(worldId);
      var built = countBuiltForWorld(worldId, world);
      var total = 0;

      if (world && Array.isArray(world.blueprints)) {
        total = world.blueprints.length;
      } else if (KNOWN_WORLD_IDS.indexOf(worldId) !== -1) {
        total = DEFAULT_BLUEPRINTS_PER_WORLD;
      }

      var percent = total > 0 ? Math.min(100, Math.round((built / total) * 100)) : 0;
      var portalOpen = total > 0 && built >= total;

      return {
        built: built,
        total: total,
        percent: percent,
        portalOpen: portalOpen
      };
    },

    /**
     * Return integer count of itemId in player's inventory for worldId.
     */
    getItemCount: function (worldId, itemId) {
      if (!worldId || !itemId || !state.inventory[worldId]) {
        return 0;
      }
      var val = state.inventory[worldId][itemId];
      return typeof val === "number" && isFinite(val) ? val : 0;
    },

    /**
     * Return whether blueprint bpId is built in worldId.
     */
    isBlueprintBuilt: function (worldId, bpId) {
      if (!worldId || !bpId || !state.builtBlueprints[worldId]) {
        return false;
      }
      return Boolean(state.builtBlueprints[worldId][bpId]);
    },

    /**
     * Return whether blueprint bpId can currently be built in worldId.
     */
    canBuildBlueprint: function (worldId, bpId) {
      var world = KW.store.getWorldById(worldId);
      if (!world) {
        return false;
      }
      if (KW.store.isBlueprintBuilt(worldId, bpId)) {
        return false;
      }
      var bp = findBlueprint(world, bpId);
      if (!bp) {
        return false;
      }
      return hasRecipeItems(worldId, bp.recipe);
    },

    /**
     * Return whether decoration decorId can currently be crafted in worldId.
     */
    canCraftDecor: function (worldId, decorId) {
      var world = KW.store.getWorldById(worldId);
      if (!world) {
        return false;
      }
      var decor = findDecor(world, decorId);
      if (!decor) {
        return false;
      }
      return hasRecipeItems(worldId, decor.recipe);
    },

    /**
     * Return true if nodeId is currently collected and still on respawn cooldown.
     */
    isNodeCollected: function (worldId, nodeId, nowMs) {
      if (!worldId || !nodeId || !state.collectedNodes[worldId]) {
        return false;
      }
      var respawnAt = state.collectedNodes[worldId][nodeId];
      if (typeof respawnAt !== "number" || !isFinite(respawnAt)) {
        return false;
      }
      var now = typeof nowMs === "number" && !isNaN(nowMs) ? nowMs : Date.now();
      return respawnAt > now;
    },

    /**
     * Collect a resource node, add +1 to satchel inventory, record codex discovery, and emit events.
     */
    collectNode: function (worldId, nodeId) {
      var world = KW.store.getWorldById(worldId);
      if (!world) {
        return { ok: false, item: null };
      }
      var node = findResourceNode(world, nodeId);
      if (!node) {
        return { ok: false, item: null };
      }

      var now = Date.now();
      ensureWorldBuckets(worldId);

      var existingRespawn = state.collectedNodes[worldId][nodeId];
      if (typeof existingRespawn === "number" && existingRespawn > now) {
        return { ok: false, item: null };
      }

      var item = world.collectibles && world.collectibles[node.itemId];
      if (!item) {
        return { ok: false, item: null };
      }

      state.collectedNodes[worldId][nodeId] = now + RESPAWN_MS;
      var newCount = KW.store.getItemCount(worldId, node.itemId) + 1;
      state.inventory[worldId][node.itemId] = newCount;

      var discKey = worldId + ":" + node.itemId;
      var isNewDiscovery = !state.discoveredWords[discKey];
      state.discoveredWords[discKey] = true;

      KW.store.save();

      if (KW.events) {
        KW.events.emit("item:collected", {
          worldId: worldId,
          nodeId: nodeId,
          node: node,
          item: item,
          itemId: node.itemId,
          count: newCount,
          isNewDiscovery: isNewDiscovery
        });
        KW.events.emit("state:changed", { state: state });
      }

      return {
        ok: true,
        item: item,
        count: newCount,
        isNewDiscovery: isNewDiscovery
      };
    },

    /**
     * Build a blueprint, deduct recipe items, check for next-world unlock, save, and emit events.
     */
    buildBlueprint: function (worldId, bpId) {
      var world = KW.store.getWorldById(worldId);
      var bp = findBlueprint(world, bpId);
      if (!world || !bp || !KW.store.canBuildBlueprint(worldId, bpId)) {
        return { ok: false, blueprint: bp || null, unlockedWorld: null };
      }

      var wasComplete = KW.store.getWorldProgress(worldId).portalOpen;

      ensureWorldBuckets(worldId);
      deductRecipeItems(worldId, bp.recipe);
      state.builtBlueprints[worldId][bpId] = true;

      if (state.selectedBlueprintId === bpId) {
        state.selectedBlueprintId = null;
      }

      var progress = KW.store.getWorldProgress(worldId);
      var unlockedWorld = null;
      if (!wasComplete && progress.portalOpen && Array.isArray(KW.WORLDS)) {
        var nextOrder = (Number(world.order) || 0) + 1;
        for (var i = 0; i < KW.WORLDS.length; i++) {
          var candidate = KW.WORLDS[i];
          if (candidate && Number(candidate.order) === nextOrder) {
            if (KW.store.isWorldUnlocked(candidate.id)) {
              unlockedWorld = candidate;
            }
            break;
          }
        }
      }

      KW.store.save();

      if (KW.events) {
        KW.events.emit("blueprint:built", {
          worldId: worldId,
          blueprint: bp,
          progress: progress,
          unlockedWorld: unlockedWorld
        });
        if (unlockedWorld) {
          KW.events.emit("world:unlocked", {
            worldId: unlockedWorld.id,
            world: unlockedWorld,
            fromWorldId: worldId
          });
        }
        KW.events.emit("state:changed", { state: state });
      }

      return {
        ok: true,
        blueprint: bp,
        unlockedWorld: unlockedWorld
      };
    },

    /**
     * Craft and place a decoration at (x, y), deduct recipe items, save, and emit events.
     */
    placeDecor: function (worldId, decorId, x, y) {
      var world = KW.store.getWorldById(worldId);
      var decor = findDecor(world, decorId);
      var nx = Number(x);
      var ny = Number(y);

      if (!world || !decor || !isFinite(nx) || !isFinite(ny) || !KW.store.canCraftDecor(worldId, decorId)) {
        return { ok: false, decor: decor || null };
      }

      ensureWorldBuckets(worldId);
      deductRecipeItems(worldId, decor.recipe);

      var entry = {
        uid: KW.utils && KW.utils.uid ? KW.utils.uid("dec") : "dec_" + Date.now(),
        decorId: decorId,
        x: nx,
        y: ny
      };
      state.placedDecors[worldId].push(entry);

      if (state.placingDecorId === decorId && !KW.store.canCraftDecor(worldId, decorId)) {
        state.placingDecorId = null;
      }

      KW.store.save();

      if (KW.events) {
        KW.events.emit("decor:placed", {
          worldId: worldId,
          decor: decor,
          placed: entry
        });
        KW.events.emit("state:changed", { state: state });
      }

      return {
        ok: true,
        decor: decor,
        placed: entry
      };
    },

    /**
     * Remove a placed decoration by uid.
     */
    removeDecor: function (worldId, uid) {
      if (!worldId || !uid || !Array.isArray(state.placedDecors[worldId])) {
        return false;
      }
      var list = state.placedDecors[worldId];
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].uid === uid) {
          list.splice(i, 1);
          KW.store.save();
          if (KW.events) {
            KW.events.emit("decor:removed", { worldId: worldId, uid: uid });
            KW.events.emit("state:changed", { state: state });
          }
          return true;
        }
      }
      return false;
    },

    /**
     * Switch active world if unlocked, reset player pos to world.startPos, and clear decor mode.
     */
    switchWorld: function (worldId) {
      var world = KW.store.getWorldById(worldId);
      if (!world || !KW.store.isWorldUnlocked(worldId)) {
        return false;
      }

      ensureWorldBuckets(worldId);
      state.activeWorldId = worldId;
      state.placingDecorId = null;
      state.selectedBlueprintId = null;

      if (KW.player) {
        if (typeof KW.player.initForWorld === "function") {
          KW.player.initForWorld(world);
        } else if (KW.player.pos && world.startPos) {
          KW.player.pos.x = world.startPos.x;
          KW.player.pos.y = world.startPos.y;
          KW.player.targetPath = [];
          KW.player.moving = false;
        }
      }

      KW.store.save();

      if (KW.events) {
        KW.events.emit("world:changed", { worldId: worldId, world: world });
        KW.events.emit("state:changed", { state: state });
      }

      return true;
    },

    /**
     * Select or clear the highlighted blueprint target.
     */
    selectBlueprint: function (bpId) {
      state.selectedBlueprintId = bpId || null;
      if (KW.events) {
        KW.events.emit("blueprint:selected", { blueprintId: state.selectedBlueprintId });
      }
    },

    /**
     * Enter or exit decoration placement mode.
     */
    setDecorMode: function (decorId) {
      state.placingDecorId = decorId || null;
      if (KW.events) {
        KW.events.emit("state:changed", { state: state });
      }
    },

    /**
     * Toggle a boolean setting key, save, and emit 'settings:changed' and 'state:changed'.
     */
    toggleSetting: function (key) {
      if (!Object.prototype.hasOwnProperty.call(VALID_SETTING_KEYS, key)) {
        return false;
      }
      state.settings[key] = !state.settings[key];
      KW.store.save();
      if (KW.events) {
        KW.events.emit("settings:changed", {
          key: key,
          value: state.settings[key],
          settings: state.settings
        });
        KW.events.emit("state:changed", { state: state });
      }
      return state.settings[key];
    },

    /**
     * Restore expired nodes (15000ms cooldown) and respawn missing nodes if an unbuilt blueprint
     * would otherwise be short of needed items on the map + player inventory.
     */
    updateRespawns: function (nowMs) {
      return processRespawnsInternal(nowMs, true);
    },

    /**
     * Return discovered collectible words across all registered worlds.
     */
    getDiscoveredWords: function () {
      var results = [];
      var worlds = Array.isArray(KW.WORLDS) ? KW.WORLDS : [];
      for (var i = 0; i < worlds.length; i++) {
        var world = worlds[i];
        if (!world || !world.id || !world.collectibles) continue;
        var itemKeys = Object.keys(world.collectibles);
        for (var j = 0; j < itemKeys.length; j++) {
          var itemId = itemKeys[j];
          if (state.discoveredWords[world.id + ":" + itemId]) {
            results.push({
              worldId: world.id,
              worldNameKo: world.nameKo,
              item: world.collectibles[itemId]
            });
          }
        }
      }
      return results;
    },

    /**
     * Return learned reward phrases from all built blueprints across all registered worlds.
     */
    getLearnedPhrases: function () {
      var results = [];
      var worlds = Array.isArray(KW.WORLDS) ? KW.WORLDS : [];
      for (var i = 0; i < worlds.length; i++) {
        var world = worlds[i];
        if (!world || !world.id || !Array.isArray(world.blueprints)) continue;
        for (var j = 0; j < world.blueprints.length; j++) {
          var bp = world.blueprints[j];
          if (!bp || !bp.id) continue;
          if (KW.store.isBlueprintBuilt(world.id, bp.id) && bp.rewardPhrase) {
            results.push({
              worldId: world.id,
              blueprintKo: bp.ko,
              blueprintEn: bp.en,
              phrase: bp.rewardPhrase
            });
          }
        }
      }
      return results;
    },

    /**
     * Debug/QA helper: unlock all worlds without altering actual blueprint build counts.
     */
    unlockAllWorldsForDebug: function () {
      _debugUnlockAll = true;
      if (KW.events) {
        KW.events.emit("state:changed", { state: state });
      }
      return true;
    },

    /**
     * Return aggregate statistics across all registered worlds.
     */
    getTotalStats: function () {
      var worlds = Array.isArray(KW.WORLDS) ? KW.WORLDS : [];
      var totalBuilt = 0;
      var totalBlueprints = 0;
      var worldsUnlocked = 0;
      var worldsCompleted = 0;
      var totalWords = 0;
      var decorsPlaced = 0;

      for (var i = 0; i < worlds.length; i++) {
        var world = worlds[i];
        if (!world || !world.id) continue;
        var prog = KW.store.getWorldProgress(world.id);
        totalBuilt += prog.built;
        totalBlueprints += prog.total;
        if (KW.store.isWorldUnlocked(world.id)) {
          worldsUnlocked += 1;
        }
        if (prog.portalOpen) {
          worldsCompleted += 1;
        }
        if (world.collectibles && typeof world.collectibles === "object") {
          totalWords += Object.keys(world.collectibles).length;
        }
        if (Array.isArray(state.placedDecors[world.id])) {
          decorsPlaced += state.placedDecors[world.id].length;
        }
      }

      var wordsDiscovered = KW.store.getDiscoveredWords().length;
      var phrasesLearned = KW.store.getLearnedPhrases().length;
      var percentComplete = totalBlueprints > 0
        ? Math.round((totalBuilt / totalBlueprints) * 100)
        : 0;

      return {
        totalBuilt: totalBuilt,
        totalBlueprints: totalBlueprints,
        worldsUnlocked: worldsUnlocked,
        worldsCompleted: worldsCompleted,
        totalWorlds: worlds.length,
        wordsDiscovered: wordsDiscovered,
        totalWords: totalWords,
        phrasesLearned: phrasesLearned,
        decorsPlaced: decorsPlaced,
        percentComplete: percentComplete
      };
    }
  };
})(window.KW = window.KW || {});
