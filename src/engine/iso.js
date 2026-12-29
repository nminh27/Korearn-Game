(function (KW) {
  "use strict";

  var WALKABLE_TILES = {
    ".": true,
    "p": true,
    "s": true,
    "b": true
  };

  var WALKABLE_BUILT_SPRITES = {
    bridge_arch: true,
    bamboo_grove: true,
    garden: true,
    dining_plaza: true,
    canola_hill: true,
    pine_garden: true,
    royal_bridge: true,
    sky_bridge: true
  };

  function getCamDims(cam) {
    return {
      cx: cam && typeof cam.x === "number" ? cam.x : 0,
      cy: cam && typeof cam.y === "number" ? cam.y : 0,
      zoom: cam && typeof cam.zoom === "number" && cam.zoom > 0 ? cam.zoom : 1,
      w: cam && typeof cam.width === "number" && cam.width > 0 ? cam.width : 800,
      h: cam && typeof cam.height === "number" && cam.height > 0 ? cam.height : 600
    };
  }

  function isBlueprintBuilt(worldId, bpId, state) {
    if (KW.store && typeof KW.store.isBlueprintBuilt === "function") {
      return KW.store.isBlueprintBuilt(worldId, bpId);
    }
    return !!(
      state &&
      state.builtBlueprints &&
      state.builtBlueprints[worldId] &&
      state.builtBlueprints[worldId][bpId]
    );
  }

  function isNodeCollected(worldId, nodeId, state, nowMs) {
    if (KW.store && typeof KW.store.isNodeCollected === "function") {
      return KW.store.isNodeCollected(worldId, nodeId, nowMs);
    }
    if (!state || !state.collectedNodes || !state.collectedNodes[worldId]) {
      return false;
    }
    var respawnAt = state.collectedNodes[worldId][nodeId];
    return typeof respawnAt === "number" && respawnAt > (nowMs || Date.now());
  }

  KW.iso = {
    TILE_W: 68,
    TILE_H: 34,

    tileToScreen: function (tx, ty, cam) {
      var d = getCamDims(cam);
      var dx = tx - d.cx;
      var dy = ty - d.cy;
      var halfW = (KW.iso.TILE_W / 2) * d.zoom;
      var halfH = (KW.iso.TILE_H / 2) * d.zoom;
      return {
        x: d.w * 0.5 + (dx - dy) * halfW,
        y: d.h * 0.5 + (dx + dy) * halfH
      };
    },

    screenToTile: function (sx, sy, cam) {
      var d = getCamDims(cam);
      var halfW = (KW.iso.TILE_W / 2) * d.zoom;
      var halfH = (KW.iso.TILE_H / 2) * d.zoom;
      var rx = (sx - d.w * 0.5) / halfW;
      var ry = (sy - d.h * 0.5) / halfH;
      var dx = (rx + ry) * 0.5;
      var dy = (ry - rx) * 0.5;
      var tx = d.cx + dx;
      var ty = d.cy + dy;
      return {
        x: Math.round(tx),
        y: Math.round(ty),
        tx: tx,
        ty: ty
      };
    },

    getTile: function (world, tx, ty) {
      if (!world || !Array.isArray(world.tiles)) {
        return null;
      }
      var gx = Math.round(tx);
      var gy = Math.round(ty);
      if (gy < 0 || gy >= world.tiles.length) {
        return null;
      }
      var row = world.tiles[gy];
      if (typeof row !== "string" || gx < 0 || gx >= row.length) {
        return null;
      }
      return row.charAt(gx);
    },

    isWalkable: function (world, tx, ty, state, ignorePos) {
      if (!world) {
        return false;
      }
      var gx = Math.round(tx);
      var gy = Math.round(ty);
      var ch = KW.iso.getTile(world, gx, gy);
      if (!ch || !WALKABLE_TILES[ch]) {
        return false;
      }

      if (ignorePos && Math.round(ignorePos.x) === gx && Math.round(ignorePos.y) === gy) {
        return true;
      }

      if (Array.isArray(world.npcs)) {
        for (var i = 0; i < world.npcs.length; i++) {
          var npc = world.npcs[i];
          if (npc && npc.x === gx && npc.y === gy) {
            return false;
          }
        }
      }

      if (Array.isArray(world.blueprints)) {
        for (var j = 0; j < world.blueprints.length; j++) {
          var bp = world.blueprints[j];
          if (bp && bp.x === gx && bp.y === gy) {
            if (isBlueprintBuilt(world.id, bp.id, state) && !WALKABLE_BUILT_SPRITES[bp.spriteType]) {
              return false;
            }
          }
        }
      }

      return true;
    },

    canPlaceDecorAt: function (world, tx, ty, state) {
      if (!world) {
        return false;
      }
      var gx = Math.round(tx);
      var gy = Math.round(ty);
      var ch = KW.iso.getTile(world, gx, gy);
      if (ch !== "." && ch !== "p" && ch !== "s") {
        return false;
      }
      if (world.startPos && world.startPos.x === gx && world.startPos.y === gy) {
        return false;
      }
      if (world.portalPos && world.portalPos.x === gx && world.portalPos.y === gy) {
        return false;
      }
      if (Array.isArray(world.blueprints)) {
        for (var i = 0; i < world.blueprints.length; i++) {
          if (world.blueprints[i].x === gx && world.blueprints[i].y === gy) {
            return false;
          }
        }
      }
      if (Array.isArray(world.npcs)) {
        for (var j = 0; j < world.npcs.length; j++) {
          if (world.npcs[j].x === gx && world.npcs[j].y === gy) {
            return false;
          }
        }
      }
      if (Array.isArray(world.resourceNodes)) {
        for (var k = 0; k < world.resourceNodes.length; k++) {
          if (world.resourceNodes[k].x === gx && world.resourceNodes[k].y === gy) {
            return false;
          }
        }
      }
      var placed = state && state.placedDecors && state.placedDecors[world.id];
      if (Array.isArray(placed)) {
        for (var m = 0; m < placed.length; m++) {
          if (placed[m].x === gx && placed[m].y === gy) {
            return false;
          }
        }
      }
      return true;
    },

    getNearbyInteractable: function (world, px, py, state) {
      if (!world) {
        return null;
      }
      var now = Date.now();
      var radius = 1.68;
      var best = null;
      var bestScore = Infinity;

      function consider(type, id, target, x, y, priorityBias) {
        var d = Math.hypot(px - x, py - y);
        if (d <= radius) {
          var score = d + priorityBias;
          if (score < bestScore) {
            bestScore = score;
            best = {
              type: type,
              id: id,
              target: target,
              x: x,
              y: y,
              dist: d
            };
          }
        }
      }

      if (Array.isArray(world.resourceNodes)) {
        for (var i = 0; i < world.resourceNodes.length; i++) {
          var node = world.resourceNodes[i];
          if (!isNodeCollected(world.id, node.id, state, now)) {
            consider("node", node.id, node, node.x, node.y, -0.35);
          }
        }
      }

      if (Array.isArray(world.blueprints)) {
        for (var j = 0; j < world.blueprints.length; j++) {
          var bp = world.blueprints[j];
          var built = isBlueprintBuilt(world.id, bp.id, state);
          if (!built) {
            var canBuild = KW.store && KW.store.canBuildBlueprint ? KW.store.canBuildBlueprint(world.id, bp.id) : false;
            consider("blueprint", bp.id, bp, bp.x, bp.y, canBuild ? -0.28 : 0.05);
          } else {
            consider("blueprint", bp.id, bp, bp.x, bp.y, 0.45);
          }
        }
      }

      if (world.portalPos) {
        var prog = KW.store && KW.store.getWorldProgress ? KW.store.getWorldProgress(world.id) : { portalOpen: false };
        consider("portal", "portal", world.portalPos, world.portalPos.x, world.portalPos.y, prog.portalOpen ? -0.25 : 0.35);
      }

      if (Array.isArray(world.npcs)) {
        for (var k = 0; k < world.npcs.length; k++) {
          var npc = world.npcs[k];
          consider("npc", npc.id, npc, npc.x, npc.y, 0.12);
        }
      }

      return best;
    }
  };
})(window.KW = window.KW || {});
