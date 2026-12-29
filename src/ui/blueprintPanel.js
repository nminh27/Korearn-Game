(function (KW) {
  "use strict";

  var _activeTab = "blueprints"; // "blueprints" | "decorate"

  function esc(str) {
    return KW.utils && KW.utils.escapeHtml ? KW.utils.escapeHtml(str) : String(str || "");
  }

  KW.ui = KW.ui || {};
  KW.ui.blueprintPanel = {
    init: function () {
      var drawer = document.getElementById("blueprint-drawer");
      if (drawer && window.innerWidth < 880) {
        drawer.classList.add("closed");
      }
      KW.ui.blueprintPanel.render();

      if (KW.events) {
        KW.events.on("state:changed", KW.ui.blueprintPanel.render);
        KW.events.on("world:changed", KW.ui.blueprintPanel.render);
        KW.events.on("blueprint:selected", KW.ui.blueprintPanel.render);
        KW.events.on("settings:changed", KW.ui.blueprintPanel.render);
      }
    },

    open: function () {
      var drawer = document.getElementById("blueprint-drawer");
      if (drawer) drawer.classList.remove("closed");
    },

    close: function () {
      var drawer = document.getElementById("blueprint-drawer");
      if (drawer) drawer.classList.add("closed");
    },

    toggle: function () {
      var drawer = document.getElementById("blueprint-drawer");
      if (drawer) drawer.classList.toggle("closed");
    },

    render: function () {
      var drawer = document.getElementById("blueprint-drawer");
      var world = KW.store ? KW.store.getActiveWorld() : null;
      if (!drawer || !world) return;

      var prog = KW.store.getWorldProgress(world.id);
      var selectedId = KW.state ? KW.state.selectedBlueprintId : null;

      var headerHtml =
        '<div class="drawer-header">' +
          '<div>' +
            '<div class="drawer-title">' + esc(world.nameKo) + ' <span class="english-text" style="font-weight:600;color:#6c5b4b">(' + esc(world.nameEn) + ')</span></div>' +
            '<div style="font-size:12px;color:#6c5b4b">Restored: <strong>' + prog.built + ' / ' + prog.total + '</strong> landmarks</div>' +
          '</div>' +
          '<button class="speak-mini" id="btn-close-drawer" title="Hide panel">✕</button>' +
        '</div>' +
        '<div class="drawer-tabs">' +
          '<button class="drawer-tab ' + (_activeTab === "blueprints" ? "active" : "") + '" data-dtab="blueprints">설계도 · Landmarks (' + prog.built + '/' + prog.total + ')</button>' +
          '<button class="drawer-tab ' + (_activeTab === "decorate" ? "active" : "") + '" data-dtab="decorate">꾸미기 · Decorate</button>' +
        '</div>';

      var bodyHtml = "";

      if (prog.portalOpen) {
        var nextWorld = null;
        for (var nw = 0; nw < KW.WORLDS.length; nw++) {
          if (KW.WORLDS[nw].order === world.order + 1) {
            nextWorld = KW.WORLDS[nw];
            break;
          }
        }
        bodyHtml +=
          '<div class="portal-ready-banner">' +
            '<div>✨ 모든 건물을 완성했어요! All ' + prog.total + ' landmarks restored!</div>' +
            (nextWorld
              ? '<button class="hud-btn primary" id="btn-portal-jump">Travel to ' + esc(nextWorld.nameKo) + ' (' + esc(nextWorld.nameEn) + ') →</button>'
              : '<div>🏆 Grand Palace Complete! Keep decorating or reviewing your Codex!</div>') +
          '</div>';
      }

      if (_activeTab === "blueprints") {
        var bps = (world.blueprints || []).slice().sort(function (a, b) {
          var aBuilt = KW.store.isBlueprintBuilt(world.id, a.id) ? 1 : 0;
          var bBuilt = KW.store.isBlueprintBuilt(world.id, b.id) ? 1 : 0;
          if (aBuilt !== bBuilt) return aBuilt - bBuilt;
          return (a.order || 0) - (b.order || 0);
        });

        for (var i = 0; i < bps.length; i++) {
          var bp = bps[i];
          var isBuilt = KW.store.isBlueprintBuilt(world.id, bp.id);
          var canBuild = !isBuilt && KW.store.canBuildBlueprint(world.id, bp.id);
          var isSelected = selectedId === bp.id;

          var recipeHtml = "";
          var rKeys = Object.keys(bp.recipe || {});
          for (var r = 0; r < rKeys.length; r++) {
            var itemId = rKeys[r];
            var reqQty = bp.recipe[itemId];
            var owned = KW.store.getItemCount(world.id, itemId);
            var itemDef = world.collectibles[itemId];
            var ok = isBuilt || owned >= reqQty;
            recipeHtml +=
              '<span class="recipe-chip ' + (ok ? "ok" : "") + '" data-speak="' + esc(itemDef ? itemDef.ko : itemId) + '" title="' + esc(itemDef ? (itemDef.romanization + " · " + itemDef.en) : itemId) + '">' +
                '<span>' + esc(itemDef ? itemDef.ko : itemId) + '</span>' +
                '<span class="english-text" style="font-weight:500">(' + esc(itemDef ? itemDef.en : "") + ')</span>' +
                '<span>' + (isBuilt ? "✓" : owned + "/" + reqQty) + '</span>' +
              '</span>';
          }

          bodyHtml +=
            '<div class="bp-card ' + (isBuilt ? "built " : "") + (canBuild ? "ready " : "") + (isSelected ? "selected" : "") + '">' +
              '<div class="bp-head">' +
                '<div>' +
                  '<div class="bp-name-ko">' + esc(bp.ko) + (isBuilt ? ' <span style="color:#2e7d32;font-size:12px">완성 ✓</span>' : '') + '</div>' +
                  '<div class="bp-meta">' +
                    '<span class="romanization-text">' + esc(bp.romanization) + ' · </span>' +
                    '<span class="english-text">' + esc(bp.en) + '</span>' +
                  '</div>' +
                '</div>' +
                '<button class="speak-mini" data-speak="' + esc(bp.ko) + '" title="Listen in Korean">🔊</button>' +
              '</div>' +
              '<div class="bp-meta english-text">' + esc(bp.descriptionEn) + '</div>' +
              '<div class="recipe-row">' + recipeHtml + '</div>' +
              '<div class="bp-actions">' +
                '<button data-locate-bp="' + esc(bp.id) + '">📍 Locate</button>' +
                (isBuilt
                  ? '<button data-speak="' + esc(bp.rewardPhrase ? bp.rewardPhrase.ko : bp.ko) + '">💬 Phrase</button>'
                  : '<button class="build-btn" data-build-bp="' + esc(bp.id) + '" ' + (canBuild ? "" : "disabled") + '>🔨 Build (짓기)</button>') +
              '</div>' +
            '</div>';
        }
      } else {
        var decors = world.decorations || [];
        for (var d = 0; d < decors.length; d++) {
          var dec = decors[d];
          var canCraft = KW.store.canCraftDecor(world.id, dec.id);
          var dRecipeHtml = "";
          var drKeys = Object.keys(dec.recipe || {});
          for (var dr = 0; dr < drKeys.length; dr++) {
            var dItemId = drKeys[dr];
            var dReq = dec.recipe[dItemId];
            var dOwned = KW.store.getItemCount(world.id, dItemId);
            var dItemDef = world.collectibles[dItemId];
            dRecipeHtml +=
              '<span class="recipe-chip ' + (dOwned >= dReq ? "ok" : "") + '" data-speak="' + esc(dItemDef ? dItemDef.ko : dItemId) + '">' +
                esc(dItemDef ? dItemDef.ko : dItemId) + ' ' + dOwned + '/' + dReq +
              '</span>';
          }

          bodyHtml +=
            '<div class="bp-card ' + (canCraft ? "ready" : "") + '">' +
              '<div class="bp-head">' +
                '<div>' +
                  '<div class="bp-name-ko">' + esc(dec.ko) + '</div>' +
                  '<div class="bp-meta"><span class="romanization-text">' + esc(dec.romanization) + ' · </span><span class="english-text">' + esc(dec.en) + '</span></div>' +
                '</div>' +
                '<button class="speak-mini" data-speak="' + esc(dec.ko) + '">🔊</button>' +
              '</div>' +
              '<div class="recipe-row">' + dRecipeHtml + '</div>' +
              '<div class="bp-actions">' +
                '<button class="build-btn" data-place-decor="' + esc(dec.id) + '" ' + (canCraft ? "" : "disabled") + '>🎨 Place on Map</button>' +
              '</div>' +
            '</div>';
        }
      }

      drawer.innerHTML = headerHtml + '<div class="drawer-list">' + bodyHtml + '</div>';

      var closeBtn = document.getElementById("btn-close-drawer");
      if (closeBtn) closeBtn.addEventListener("click", KW.ui.blueprintPanel.close);

      var tabBtns = drawer.querySelectorAll("[data-dtab]");
      for (var tb = 0; tb < tabBtns.length; tb++) {
        tabBtns[tb].addEventListener("click", function () {
          _activeTab = this.getAttribute("data-dtab");
          if (KW.audio) KW.audio.playSfx("click");
          KW.ui.blueprintPanel.render();
        });
      }

      var jumpBtn = document.getElementById("btn-portal-jump");
      if (jumpBtn) {
        jumpBtn.addEventListener("click", function () {
          for (var jw = 0; jw < KW.WORLDS.length; jw++) {
            if (KW.WORLDS[jw].order === world.order + 1) {
              KW.store.switchWorld(KW.WORLDS[jw].id);
              break;
            }
          }
        });
      }

      var speakBtns = drawer.querySelectorAll("[data-speak]");
      for (var sp = 0; sp < speakBtns.length; sp++) {
        speakBtns[sp].addEventListener("click", function (e) {
          e.stopPropagation();
          var txt = this.getAttribute("data-speak");
          if (KW.audio && txt) KW.audio.speakKorean(txt, { force: true });
        });
      }

      var locBtns = drawer.querySelectorAll("[data-locate-bp]");
      for (var lb = 0; lb < locBtns.length; lb++) {
        locBtns[lb].addEventListener("click", function () {
          var id = this.getAttribute("data-locate-bp");
          var targetBp = null;
          for (var bi = 0; bi < world.blueprints.length; bi++) {
            if (world.blueprints[bi].id === id) {
              targetBp = world.blueprints[bi];
              break;
            }
          }
          if (targetBp) {
            KW.store.selectBlueprint(targetBp.id);
            if (KW.game) KW.game.focusTile(targetBp.x, targetBp.y);
            if (KW.player) KW.player.setPathTo(targetBp.x, targetBp.y, null);
            if (KW.audio) KW.audio.speakKorean(targetBp.ko);
          }
        });
      }

      var buildBtns = drawer.querySelectorAll("[data-build-bp]");
      for (var bb = 0; bb < buildBtns.length; bb++) {
        buildBtns[bb].addEventListener("click", function () {
          var id = this.getAttribute("data-build-bp");
          var targetBp = null;
          for (var bi = 0; bi < world.blueprints.length; bi++) {
            if (world.blueprints[bi].id === id) {
              targetBp = world.blueprints[bi];
              break;
            }
          }
          if (!targetBp) return;
          var dist = KW.player ? Math.hypot(KW.player.pos.x - targetBp.x, KW.player.pos.y - targetBp.y) : 99;
          var interact = { type: "blueprint", id: targetBp.id, target: targetBp, x: targetBp.x, y: targetBp.y };
          if (dist <= 2.2 && KW.player) {
            KW.player.interactTarget(interact, world, KW.state);
          } else if (KW.player) {
            KW.player.setPathTo(targetBp.x, targetBp.y, interact);
          }
        });
      }

      var decBtns = drawer.querySelectorAll("[data-place-decor]");
      for (var db = 0; db < decBtns.length; db++) {
        decBtns[db].addEventListener("click", function () {
          var did = this.getAttribute("data-place-decor");
          KW.store.setDecorMode(did);
          if (KW.audio) KW.audio.playSfx("click");
        });
      }
    }
  };
})(window.KW = window.KW || {});
