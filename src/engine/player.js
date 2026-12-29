(function (KW) {
  "use strict";

  var MOVE_SPEED = 5.0; // tiles per second

  function computeFacing(dx, dy) {
    if (Math.abs(dx) + Math.abs(dy) < 0.001) {
      return KW.player.facing || "se";
    }
    if (dx >= 0 && dy >= 0) return "se";
    if (dx < 0 && dy >= 0) return "sw";
    if (dx >= 0 && dy < 0) return "ne";
    return "nw";
  }

  function findNearestWalkableGoal(world, gx, gy, state) {
    var best = null;
    var bestDist = Infinity;
    for (var r = 1; r <= 3; r++) {
      for (var dy = -r; dy <= r; dy++) {
        for (var dx = -r; dx <= r; dx++) {
          var nx = gx + dx;
          var ny = gy + dy;
          if (KW.iso.isWalkable(world, nx, ny, state)) {
            var d = Math.hypot(dx, dy);
            if (d < bestDist) {
              bestDist = d;
              best = { x: nx, y: ny };
            }
          }
        }
      }
      if (best) return best;
    }
    return null;
  }

  KW.player = {
    pos: { x: 11, y: 12 },
    targetPath: [],
    pendingInteract: null,
    facing: "se",
    moving: false,
    walkPhase: 0,
    _stepTimer: 0,

    initForWorld: function (world) {
      if (world && world.startPos) {
        KW.player.pos = { x: world.startPos.x, y: world.startPos.y };
      } else {
        KW.player.pos = { x: 11, y: 12 };
      }
      KW.player.targetPath = [];
      KW.player.pendingInteract = null;
      KW.player.moving = false;
      KW.player.walkPhase = 0;
      KW.player._stepTimer = 0;
    },

    findPath: function (world, sx, sy, gx, gy, state) {
      if (!world || !KW.iso) {
        return [];
      }
      var startX = Math.round(sx);
      var startY = Math.round(sy);
      var goalX = Math.round(gx);
      var goalY = Math.round(gy);

      if (!KW.iso.isWalkable(world, goalX, goalY, state)) {
        var alt = findNearestWalkableGoal(world, goalX, goalY, state);
        if (!alt) {
          return [];
        }
        goalX = alt.x;
        goalY = alt.y;
      }

      if (startX === goalX && startY === goalY) {
        return [];
      }

      var size = world.mapSize || 24;
      var queue = [{ x: startX, y: startY }];
      var cameFrom = {};
      var startKey = startX + "," + startY;
      cameFrom[startKey] = null;

      var dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
      var found = false;
      var head = 0;

      while (head < queue.length) {
        var cur = queue[head++];
        if (cur.x === goalX && cur.y === goalY) {
          found = true;
          break;
        }
        for (var i = 0; i < dirs.length; i++) {
          var nx = cur.x + dirs[i][0];
          var ny = cur.y + dirs[i][1];
          if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
          var key = nx + "," + ny;
          if (Object.prototype.hasOwnProperty.call(cameFrom, key)) continue;
          if (!KW.iso.isWalkable(world, nx, ny, state)) continue;
          cameFrom[key] = cur;
          queue.push({ x: nx, y: ny });
        }
      }

      if (!found) {
        return [];
      }

      var path = [];
      var step = { x: goalX, y: goalY };
      while (step && !(step.x === startX && step.y === startY)) {
        path.push({ x: step.x, y: step.y });
        step = cameFrom[step.x + "," + step.y];
      }
      path.reverse();
      return path;
    },

    setPathTo: function (tx, ty, interactTarget) {
      var world = KW.store ? KW.store.getActiveWorld() : null;
      if (!world) return;
      var gx = Math.round(tx);
      var gy = Math.round(ty);
      var path = KW.player.findPath(world, KW.player.pos.x, KW.player.pos.y, gx, gy, KW.state);
      KW.player.targetPath = path;
      KW.player.pendingInteract = interactTarget || null;

      if (path.length === 0 && interactTarget) {
        var dist = Math.hypot(KW.player.pos.x - interactTarget.x, KW.player.pos.y - interactTarget.y);
        if (dist <= 1.85) {
          KW.player.interactTarget(interactTarget, world, KW.state);
          KW.player.pendingInteract = null;
        }
      }
    },

    update: function (dt, keys, world, state) {
      if (!world || !KW.iso) return;
      var stepDt = Math.min(dt || 0.016, 0.05);

      // Screen-aligned isometric WASD / Arrow mapping
      var mx = 0;
      var my = 0;
      if (keys) {
        if (keys.KeyW || keys.ArrowUp) {
          mx -= 1;
          my -= 1;
        }
        if (keys.KeyS || keys.ArrowDown) {
          mx += 1;
          my += 1;
        }
        if (keys.KeyA || keys.ArrowLeft) {
          mx -= 1;
          my += 1;
        }
        if (keys.KeyD || keys.ArrowRight) {
          mx += 1;
          my -= 1;
        }
      }

      var curTile = { x: Math.round(KW.player.pos.x), y: Math.round(KW.player.pos.y) };

      if (mx !== 0 || my !== 0) {
        KW.player.targetPath = [];
        KW.player.pendingInteract = null;

        var len = Math.hypot(mx, my);
        var vx = (mx / len) * MOVE_SPEED * stepDt;
        var vy = (my / len) * MOVE_SPEED * stepDt;

        KW.player.facing = computeFacing(vx, vy);
        var moved = false;

        var nextX = KW.player.pos.x + vx;
        if (KW.iso.isWalkable(world, nextX, KW.player.pos.y, state, curTile)) {
          KW.player.pos.x = nextX;
          moved = true;
        }
        var nextY = KW.player.pos.y + vy;
        if (KW.iso.isWalkable(world, KW.player.pos.x, nextY, state, curTile)) {
          KW.player.pos.y = nextY;
          moved = true;
        }

        KW.player.moving = moved;
      } else if (KW.player.targetPath.length > 0) {
        var wp = KW.player.targetPath[0];
        var dx = wp.x - KW.player.pos.x;
        var dy = wp.y - KW.player.pos.y;
        var dist = Math.hypot(dx, dy);
        var maxStep = MOVE_SPEED * stepDt;

        if (dist <= maxStep) {
          KW.player.pos.x = wp.x;
          KW.player.pos.y = wp.y;
          KW.player.targetPath.shift();
        } else {
          KW.player.facing = computeFacing(dx, dy);
          KW.player.pos.x += (dx / dist) * maxStep;
          KW.player.pos.y += (dy / dist) * maxStep;
        }
        KW.player.moving = true;

        if (KW.player.targetPath.length === 0 && KW.player.pendingInteract) {
          var pend = KW.player.pendingInteract;
          KW.player.pendingInteract = null;
          var dPend = Math.hypot(KW.player.pos.x - pend.x, KW.player.pos.y - pend.y);
          if (dPend <= 2.1) {
            KW.player.interactTarget(pend, world, state);
          }
        }
      } else {
        KW.player.moving = false;
      }

      if (KW.player.moving) {
        KW.player.walkPhase += stepDt * 12;
        KW.player._stepTimer -= stepDt;
        if (KW.player._stepTimer <= 0) {
          KW.player._stepTimer = 0.28;
          if (KW.audio && typeof KW.audio.playSfx === "function") {
            KW.audio.playSfx("step");
          }
        }
      } else {
        KW.player._stepTimer = 0;
      }
    },

    interactNearest: function (world, state) {
      if (!world || !KW.iso) return false;
      var nearby = KW.iso.getNearbyInteractable(world, KW.player.pos.x, KW.player.pos.y, state);
      if (!nearby) return false;
      return KW.player.interactTarget(nearby, world, state);
    },

    interactTarget: function (nearby, world, state) {
      if (!nearby || !world) return false;

      if (nearby.type === "node") {
        var res = KW.store.collectNode(world.id, nearby.id);
        if (res && res.ok && res.item) {
          if (KW.audio) {
            KW.audio.playSfx("collect");
            KW.audio.speakKorean(res.item.ko);
          }
          if (KW.game) {
            KW.game.spawnFloatingText(nearby.x, nearby.y, "+1 " + res.item.ko, res.item.color || "#2e7d32", res.item.en);
            KW.game.spawnBurst(nearby.x, nearby.y, res.item.color || "#ffd54f", 12);
          }
          return true;
        }
        return false;
      }

      if (nearby.type === "blueprint") {
        var bp = nearby.target;
        if (!bp) return false;
        var built = KW.store.isBlueprintBuilt(world.id, bp.id);

        if (built) {
          if (KW.audio) {
            KW.audio.playSfx("click");
            KW.audio.speakKorean(bp.rewardPhrase ? bp.rewardPhrase.ko : bp.ko);
          }
          if (KW.ui && KW.ui.codexModal) {
            KW.ui.codexModal.showBlueprintCelebration(bp, KW.store.getWorldProgress(world.id));
          }
          return true;
        }

        if (KW.store.canBuildBlueprint(world.id, bp.id)) {
          var buildRes = KW.store.buildBlueprint(world.id, bp.id);
          if (buildRes && buildRes.ok) {
            if (KW.audio) {
              KW.audio.playSfx(buildRes.unlockedWorld ? "unlock" : "build");
              KW.audio.speakKorean(bp.rewardPhrase ? bp.rewardPhrase.ko : bp.ko);
            }
            if (KW.game) {
              KW.game.spawnFloatingText(bp.x, bp.y, bp.ko + " 완성!", "#ffd54f", bp.en);
              KW.game.spawnBurst(bp.x, bp.y, "#ffca28", 24);
            }
            if (KW.ui && KW.ui.codexModal) {
              KW.ui.codexModal.showBlueprintCelebration(bp, KW.store.getWorldProgress(world.id));
              if (buildRes.unlockedWorld) {
                setTimeout(function () {
                  KW.ui.codexModal.showWorldUnlock(buildRes.unlockedWorld);
                }, 900);
              }
            }
            return true;
          }
        } else {
          KW.store.selectBlueprint(bp.id);
          if (KW.ui && KW.ui.blueprintPanel && typeof KW.ui.blueprintPanel.open === "function") {
            KW.ui.blueprintPanel.open();
          }
          if (KW.audio) {
            KW.audio.playSfx("error");
            KW.audio.speakKorean(bp.ko);
          }
          if (KW.game) {
            KW.game.spawnFloatingText(bp.x, bp.y, bp.ko + " — 재료 부족", "#ef6c00", "Check recipe in Blueprints");
          }
          return true;
        }
      }

      if (nearby.type === "npc") {
        var npc = nearby.target;
        if (!npc) return false;
        if (KW.audio) {
          KW.audio.playSfx("talk");
        }
        if (KW.ui && KW.ui.codexModal) {
          KW.ui.codexModal.showNpcDialog(npc);
        }
        return true;
      }

      if (nearby.type === "portal") {
        var prog = KW.store.getWorldProgress(world.id);
        if (prog.portalOpen) {
          var nextWorld = null;
          for (var i = 0; i < KW.WORLDS.length; i++) {
            if (KW.WORLDS[i].order === world.order + 1) {
              nextWorld = KW.WORLDS[i];
              break;
            }
          }
          if (nextWorld) {
            if (KW.audio) KW.audio.playSfx("unlock");
            KW.store.switchWorld(nextWorld.id);
          } else {
            if (KW.audio) {
              KW.audio.playSfx("unlock");
              KW.audio.speakKorean("모든 세계를 완성했어요! 축하합니다!");
            }
            if (KW.ui && KW.ui.hud && KW.ui.hud.showToast) {
              KW.ui.hud.showToast("축하합니다! All 4 Worlds Complete!", "You restored every Korean landmark across all realms!", "success");
            }
          }
        } else {
          if (KW.audio) KW.audio.playSfx("error");
          if (KW.game) {
            var left = prog.total - prog.built;
            KW.game.spawnFloatingText(world.portalPos.x, world.portalPos.y, left + "개 남았어요!", "#ab47bc", "Restore " + left + " more landmarks to open portal");
          }
        }
        return true;
      }

      return false;
    }
  };
})(window.KW = window.KW || {});
