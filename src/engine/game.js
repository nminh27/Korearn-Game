(function (KW) {
  "use strict";

  var _rafId = null;
  var _lastTs = 0;

  function isModalOrInputFocused() {
    var active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT")) {
      return true;
    }
    var modalRoot = document.getElementById("modal-root");
    return !!(modalRoot && modalRoot.querySelector(".modal-backdrop"));
  }

  function findClickInteractable(world, gx, gy, state) {
    if (!world) return null;
    var now = Date.now();
    var best = null;
    var bestDist = 0.95;

    if (Array.isArray(world.resourceNodes)) {
      for (var i = 0; i < world.resourceNodes.length; i++) {
        var n = world.resourceNodes[i];
        if (KW.store.isNodeCollected(world.id, n.id, now)) continue;
        var dn = Math.hypot(gx - n.x, gy - n.y);
        if (dn <= bestDist) {
          bestDist = dn;
          best = { type: "node", id: n.id, target: n, x: n.x, y: n.y };
        }
      }
    }
    if (!best && Array.isArray(world.blueprints)) {
      for (var j = 0; j < world.blueprints.length; j++) {
        var bp = world.blueprints[j];
        if (bp.x === gx && bp.y === gy) {
          best = { type: "blueprint", id: bp.id, target: bp, x: bp.x, y: bp.y };
          break;
        }
      }
    }
    if (!best && Array.isArray(world.npcs)) {
      for (var k = 0; k < world.npcs.length; k++) {
        var npc = world.npcs[k];
        if (npc.x === gx && npc.y === gy) {
          best = { type: "npc", id: npc.id, target: npc, x: npc.x, y: npc.y };
          break;
        }
      }
    }
    if (!best && world.portalPos && world.portalPos.x === gx && world.portalPos.y === gy) {
      best = { type: "portal", id: "portal", target: world.portalPos, x: world.portalPos.x, y: world.portalPos.y };
    }
    return best;
  }

  KW.game = {
    canvas: null,
    ctx: null,
    dpr: 1,
    width: 800,
    height: 600,
    camera: { x: 11, y: 12, zoom: 1.08, width: 800, height: 600 },
    keys: {},
    hoverTile: null,
    floatingTexts: [],
    particles: [],
    _focus: { active: false, x: 11, y: 12, timer: 0 },

    init: function (canvas) {
      KW.game.canvas = canvas;
      KW.game.ctx = canvas ? canvas.getContext("2d") : null;
      KW.game.resize();

      var active = KW.store ? KW.store.getActiveWorld() : null;
      if (active && active.startPos) {
        KW.game.camera.x = active.startPos.x;
        KW.game.camera.y = active.startPos.y;
      }

      window.addEventListener("resize", KW.game.resize);

      window.addEventListener("keydown", function (e) {
        if (e.code === "Escape") {
          if (KW.state && KW.state.placingDecorId) {
            KW.store.setDecorMode(null);
            return;
          }
          if (KW.ui && KW.ui.codexModal) {
            KW.ui.codexModal.close();
          }
          return;
        }

        if (isModalOrInputFocused()) return;

        KW.game.keys[e.code] = true;

        if (e.code === "KeyE" || e.code === "Space") {
          e.preventDefault();
          var w = KW.store.getActiveWorld();
          KW.player.interactNearest(w, KW.state);
        } else if (e.code === "Equal" || e.code === "NumpadAdd") {
          KW.game.camera.zoom = KW.utils.clamp(KW.game.camera.zoom + 0.1, 0.65, 1.75);
        } else if (e.code === "Minus" || e.code === "NumpadSubtract") {
          KW.game.camera.zoom = KW.utils.clamp(KW.game.camera.zoom - 0.1, 0.65, 1.75);
        }
      });

      window.addEventListener("keyup", function (e) {
        KW.game.keys[e.code] = false;
      });

      window.addEventListener("blur", function () {
        KW.game.keys = {};
      });

      if (canvas) {
        canvas.addEventListener("mousemove", function (e) {
          var rect = canvas.getBoundingClientRect();
          var sx = e.clientX - rect.left;
          var sy = e.clientY - rect.top;
          var tile = KW.iso.screenToTile(sx, sy, KW.game.camera);
          var w = KW.store.getActiveWorld();
          if (w && tile.x >= 0 && tile.y >= 0 && tile.x < w.mapSize && tile.y < w.mapSize) {
            KW.game.hoverTile = { x: tile.x, y: tile.y };
          } else {
            KW.game.hoverTile = null;
          }
        });

        canvas.addEventListener("mouseleave", function () {
          KW.game.hoverTile = null;
        });

        canvas.addEventListener("wheel", function (e) {
          e.preventDefault();
          var delta = e.deltaY < 0 ? 0.08 : -0.08;
          KW.game.camera.zoom = KW.utils.clamp(KW.game.camera.zoom + delta, 0.65, 1.75);
        }, { passive: false });

        canvas.addEventListener("click", function (e) {
          var w = KW.store.getActiveWorld();
          if (!w) return;
          var rect = canvas.getBoundingClientRect();
          var sx = e.clientX - rect.left;
          var sy = e.clientY - rect.top;
          var tile = KW.iso.screenToTile(sx, sy, KW.game.camera);
          if (tile.x < 0 || tile.y < 0 || tile.x >= w.mapSize || tile.y >= w.mapSize) return;

          if (KW.state && KW.state.placingDecorId) {
            if (KW.iso.canPlaceDecorAt(w, tile.x, tile.y, KW.state)) {
              var placed = KW.store.placeDecor(w.id, KW.state.placingDecorId, tile.x, tile.y);
              if (placed && placed.ok) {
                if (KW.audio) {
                  KW.audio.playSfx("build");
                  KW.audio.speakKorean(placed.decor.ko);
                }
                KW.game.spawnFloatingText(tile.x, tile.y, "+ " + placed.decor.ko, "#26a69a", placed.decor.en);
                KW.game.spawnBurst(tile.x, tile.y, "#80cbc4", 12);
              }
            } else {
              if (KW.audio) KW.audio.playSfx("error");
              KW.game.spawnFloatingText(tile.x, tile.y, "여기에는 놓을 수 없어요", "#e53935", "Pick an open grass, path, or plaza tile");
            }
            return;
          }

          var interact = findClickInteractable(w, tile.x, tile.y, KW.state);
          KW.player.setPathTo(tile.x, tile.y, interact);
        });
      }

      if (KW.events) {
        KW.events.on("world:changed", function (payload) {
          if (payload && payload.world && payload.world.startPos) {
            KW.game.camera.x = payload.world.startPos.x;
            KW.game.camera.y = payload.world.startPos.y;
            KW.game._focus.active = false;
            KW.game.floatingTexts = [];
            KW.game.particles = [];
          }
        });
      }
    },

    resize: function () {
      if (!KW.game.canvas) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = window.innerWidth;
      var h = window.innerHeight;
      KW.game.dpr = dpr;
      KW.game.width = w;
      KW.game.height = h;
      KW.game.canvas.width = Math.round(w * dpr);
      KW.game.canvas.height = Math.round(h * dpr);
      KW.game.camera.width = w;
      KW.game.camera.height = h;
    },

    focusTile: function (tx, ty) {
      KW.game._focus = {
        active: true,
        x: tx,
        y: ty,
        timer: 1.5
      };
    },

    spawnFloatingText: function (tx, ty, text, color, subtext) {
      KW.game.floatingTexts.push({
        x: tx,
        y: ty,
        text: text,
        subtext: subtext || "",
        color: color || "#2e7d32",
        age: 0,
        maxAge: 1.65
      });
    },

    spawnBurst: function (tx, ty, color, count) {
      var n = count || 12;
      for (var i = 0; i < n; i++) {
        var ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
        var spd = 18 + Math.random() * 44;
        KW.game.particles.push({
          x: tx,
          y: ty,
          ox: 0,
          oy: -10,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd * 0.55 - 28,
          size: 2.5 + Math.random() * 3,
          color: color || "#ffca28",
          age: 0,
          maxAge: 0.65 + Math.random() * 0.35
        });
      }
    },

    start: function () {
      if (_rafId) return;
      _lastTs = performance.now();

      function tick(ts) {
        var dt = Math.min((ts - _lastTs) / 1000, 0.05);
        _lastTs = ts;
        var timeSec = ts / 1000;
        var nowMs = Date.now();

        if (KW.store) {
          KW.store.updateRespawns(nowMs);
        }

        var world = KW.store ? KW.store.getActiveWorld() : null;
        if (world && KW.player) {
          KW.player.update(dt, KW.game.keys, world, KW.state);
        }

        // Camera smooth follow
        var targetX = KW.player ? KW.player.pos.x : 11;
        var targetY = KW.player ? KW.player.pos.y : 12;
        if (KW.game._focus.active) {
          KW.game._focus.timer -= dt;
          if (KW.game._focus.timer <= 0) {
            KW.game._focus.active = false;
          } else {
            targetX = KW.game._focus.x;
            targetY = KW.game._focus.y;
          }
        }
        KW.game.camera.x = KW.utils.lerp(KW.game.camera.x, targetX, Math.min(1, dt * 6.5));
        KW.game.camera.y = KW.utils.lerp(KW.game.camera.y, targetY, Math.min(1, dt * 6.5));

        KW.game._render(timeSec, dt, nowMs, world);
        _rafId = requestAnimationFrame(tick);
      }

      _rafId = requestAnimationFrame(tick);
    },

    _render: function (timeSec, dt, nowMs, world) {
      var ctx = KW.game.ctx;
      if (!ctx || !world) return;
      var w = KW.game.width;
      var h = KW.game.height;
      var dpr = KW.game.dpr;
      var zoom = KW.game.camera.zoom;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (KW.terrainRenderer) {
        KW.terrainRenderer.renderBackground(ctx, w, h, world, timeSec);
      }

      var size = world.mapSize || 24;
      var settings = (KW.state && KW.state.settings) || {};
      var nearby = KW.iso.getNearbyInteractable(world, KW.player.pos.x, KW.player.pos.y, KW.state);
      var selectedBpId = KW.state ? KW.state.selectedBlueprintId : null;
      var placingDecorId = KW.state ? KW.state.placingDecorId : null;

      // Index entities by "x,y" for clean depth-sorted rendering
      var nodeMap = {};
      if (Array.isArray(world.resourceNodes)) {
        for (var i = 0; i < world.resourceNodes.length; i++) {
          var n = world.resourceNodes[i];
          if (!KW.store.isNodeCollected(world.id, n.id, nowMs)) {
            nodeMap[n.x + "," + n.y] = n;
          }
        }
      }

      var bpMap = {};
      var selectedBp = null;
      if (Array.isArray(world.blueprints)) {
        for (var j = 0; j < world.blueprints.length; j++) {
          var bp = world.blueprints[j];
          bpMap[bp.x + "," + bp.y] = bp;
          if (bp.id === selectedBpId && !KW.store.isBlueprintBuilt(world.id, bp.id)) {
            selectedBp = bp;
          }
        }
      }

      var npcMap = {};
      if (Array.isArray(world.npcs)) {
        for (var k = 0; k < world.npcs.length; k++) {
          var npc = world.npcs[k];
          npcMap[npc.x + "," + npc.y] = npc;
        }
      }

      var decorMap = {};
      var decorLookup = {};
      if (Array.isArray(world.decorations)) {
        for (var dIdx = 0; dIdx < world.decorations.length; dIdx++) {
          decorLookup[world.decorations[dIdx].id] = world.decorations[dIdx];
        }
      }
      var placedList = (KW.state && KW.state.placedDecors && KW.state.placedDecors[world.id]) || [];
      for (var pIdx = 0; pIdx < placedList.length; pIdx++) {
        var pl = placedList[pIdx];
        decorMap[pl.x + "," + pl.y] = decorLookup[pl.decorId];
      }

      // Pass 1: Ground tiles in painter's order (tx + ty)
      var playerDepth = KW.player.pos.x + KW.player.pos.y;
      var playerDrawn = false;

      for (var sum = 0; sum <= (size - 1) * 2; sum++) {
        for (var tx = 0; tx < size; tx++) {
          var ty = sum - tx;
          if (ty < 0 || ty >= size) continue;

          var tileChar = world.tiles[ty].charAt(tx);
          var pos = KW.iso.tileToScreen(tx, ty, KW.game.camera);
          var highlight = null;

          if (KW.game.hoverTile && KW.game.hoverTile.x === tx && KW.game.hoverTile.y === ty) {
            if (placingDecorId) {
              highlight = KW.iso.canPlaceDecorAt(world, tx, ty, KW.state) ? "decor_valid" : "decor_invalid";
            } else {
              highlight = "hover";
            }
          } else if (selectedBp && selectedBp.x === tx && selectedBp.y === ty) {
            highlight = "target";
          }

          if (KW.terrainRenderer) {
            KW.terrainRenderer.renderTile(ctx, pos.x, pos.y, tileChar, tx, ty, world, timeSec, highlight, zoom);
          }

          var key = tx + "," + ty;
          if (KW.structureRenderer) {
            if (world.portalPos && world.portalPos.x === tx && world.portalPos.y === ty) {
              var prog = KW.store.getWorldProgress(world.id);
              var isPortalNear = !!(nearby && nearby.type === "portal");
              KW.structureRenderer.drawPortal(ctx, pos.x, pos.y, prog.portalOpen, timeSec, isPortalNear, settings, zoom);
            }

            if (decorMap[key]) {
              KW.structureRenderer.drawDecor(ctx, pos.x, pos.y, decorMap[key], timeSec, zoom);
            }

            if (bpMap[key]) {
              var bpItem = bpMap[key];
              var built = KW.store.isBlueprintBuilt(world.id, bpItem.id);
              var canBuild = !built && KW.store.canBuildBlueprint(world.id, bpItem.id);
              var isBpNear = !!(nearby && nearby.type === "blueprint" && nearby.id === bpItem.id);
              KW.structureRenderer.drawBlueprint(ctx, pos.x, pos.y, bpItem, built, canBuild, isBpNear, timeSec, settings, zoom);
            }

            if (nodeMap[key]) {
              var node = nodeMap[key];
              var itemDef = world.collectibles[node.itemId];
              if (itemDef) {
                var isNodeNear = !!(nearby && nearby.type === "node" && nearby.id === node.id);
                var matchesSelected = !!(selectedBp && selectedBp.recipe && selectedBp.recipe[node.itemId]);
                KW.structureRenderer.drawCollectibleNode(ctx, pos.x, pos.y, itemDef, timeSec, isNodeNear || matchesSelected, settings, zoom);
              }
            }

            if (npcMap[key]) {
              var npcItem = npcMap[key];
              var isNpcNear = !!(nearby && nearby.type === "npc" && nearby.id === npcItem.id);
              KW.structureRenderer.drawNPC(ctx, pos.x, pos.y, npcItem, timeSec, isNpcNear, settings, zoom);
            }
          }
        }

        // Draw player at matching depth slice so player cleanly walks behind & in front of structures
        if (!playerDrawn && Math.round(playerDepth) <= sum && KW.structureRenderer && KW.player) {
          var pScreen = KW.iso.tileToScreen(KW.player.pos.x, KW.player.pos.y, KW.game.camera);
          KW.structureRenderer.drawPlayer(ctx, pScreen.x, pScreen.y, KW.player, timeSec, zoom);
          playerDrawn = true;
        }
      }

      if (!playerDrawn && KW.structureRenderer && KW.player) {
        var fallbackScreen = KW.iso.tileToScreen(KW.player.pos.x, KW.player.pos.y, KW.game.camera);
        KW.structureRenderer.drawPlayer(ctx, fallbackScreen.x, fallbackScreen.y, KW.player, timeSec, zoom);
      }

      // Compass arrow toward selected unbuilt blueprint
      if (selectedBp && KW.player) {
        var bpScreen = KW.iso.tileToScreen(selectedBp.x, selectedBp.y, KW.game.camera);
        var plScreen = KW.iso.tileToScreen(KW.player.pos.x, KW.player.pos.y, KW.game.camera);
        var adx = bpScreen.x - plScreen.x;
        var ady = bpScreen.y - plScreen.y;
        var adist = Math.hypot(adx, ady);
        if (adist > 75) {
          var ang = Math.atan2(ady, adx);
          var ax = plScreen.x + Math.cos(ang) * 44;
          var ay = plScreen.y - 16 + Math.sin(ang) * 32;
          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(ang);
          ctx.fillStyle = "#ffca28";
          ctx.strokeStyle = "#5d4037";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(9, 0);
          ctx.lineTo(-6, -6);
          ctx.lineTo(-3, 0);
          ctx.lineTo(-6, 6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // Burst particles
      for (var ptIdx = KW.game.particles.length - 1; ptIdx >= 0; ptIdx--) {
        var pt = KW.game.particles[ptIdx];
        pt.age += dt;
        if (pt.age >= pt.maxAge) {
          KW.game.particles.splice(ptIdx, 1);
          continue;
        }
        pt.ox += pt.vx * dt;
        pt.oy += pt.vy * dt;
        pt.vy += 85 * dt;
        var ptPos = KW.iso.tileToScreen(pt.x, pt.y, KW.game.camera);
        var ptAlpha = 1 - pt.age / pt.maxAge;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = ptAlpha;
        ctx.beginPath();
        ctx.arc(ptPos.x + pt.ox * zoom, ptPos.y + pt.oy * zoom, pt.size * zoom, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Floating Korean feedback texts
      for (var fIdx = KW.game.floatingTexts.length - 1; fIdx >= 0; fIdx--) {
        var ft = KW.game.floatingTexts[fIdx];
        ft.age += dt;
        if (ft.age >= ft.maxAge) {
          KW.game.floatingTexts.splice(fIdx, 1);
          continue;
        }
        var fPos = KW.iso.tileToScreen(ft.x, ft.y, KW.game.camera);
        var rise = ft.age * 36;
        var alpha = Math.min(1, (1 - ft.age / ft.maxAge) * 1.4);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "700 15px 'Noto Sans KR', 'Malgun Gothic', sans-serif";
        ctx.textAlign = "center";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        ctx.strokeText(ft.text, fPos.x, fPos.y - 34 * zoom - rise);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, fPos.x, fPos.y - 34 * zoom - rise);
        if (ft.subtext && (!KW.state || KW.state.settings.showEnglish)) {
          ctx.font = "600 11px 'Outfit', sans-serif";
          ctx.strokeText(ft.subtext, fPos.x, fPos.y - 19 * zoom - rise);
          ctx.fillStyle = "#455a64";
          ctx.fillText(ft.subtext, fPos.x, fPos.y - 19 * zoom - rise);
        }
        ctx.restore();
      }

      if (KW.terrainRenderer) {
        KW.terrainRenderer.renderAmbientParticles(ctx, w, h, world, timeSec, dt);
      }

      if (KW.ui && KW.ui.hud && typeof KW.ui.hud.updateNearbyPrompt === "function") {
        KW.ui.hud.updateNearbyPrompt(nearby, world);
      }

      ctx.restore();
    }
  };
})(window.KW = window.KW || {});
