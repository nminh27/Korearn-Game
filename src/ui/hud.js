(function (KW) {
  "use strict";

  var _lastPromptKey = "";
  var _minimapCtx = null;

  function esc(str) {
    return KW.utils && KW.utils.escapeHtml ? KW.utils.escapeHtml(str) : String(str || "");
  }

  function syncSettingBodyClasses() {
    if (!KW.state || !KW.state.settings || !document.body) return;
    document.body.classList.toggle("hide-romanization", !KW.state.settings.showRomanization);
    document.body.classList.toggle("hide-english", !KW.state.settings.showEnglish);
  }

  KW.ui = KW.ui || {};
  KW.ui.hud = {
    init: function () {
      syncSettingBodyClasses();
      KW.ui.hud.render();

      if (KW.events) {
        KW.events.on("state:changed", function () {
          syncSettingBodyClasses();
          KW.ui.hud.render();
        });
        KW.events.on("settings:changed", function () {
          syncSettingBodyClasses();
          KW.ui.hud.render();
        });
        KW.events.on("world:changed", function () {
          KW.ui.hud.render();
        });
        KW.events.on("item:collected", function (payload) {
          if (payload && payload.item && payload.isNewDiscovery) {
            KW.ui.hud.showToast(
              "새 단어 발견! " + payload.item.ko,
              payload.item.romanization + " — " + payload.item.en,
              "success"
            );
          }
        });
      }
    },

    render: function () {
      var topHud = document.getElementById("top-hud");
      var bottomHud = document.getElementById("bottom-hud");
      var decorBanner = document.getElementById("decor-banner");
      var world = KW.store ? KW.store.getActiveWorld() : null;
      if (!topHud || !bottomHud || !world) return;

      var settings = (KW.state && KW.state.settings) || {};
      var prog = KW.store.getWorldProgress(world.id);

      // World tabs
      var worldTabsHtml = "";
      for (var i = 0; i < KW.WORLDS.length; i++) {
        var w = KW.WORLDS[i];
        var unlocked = KW.store.isWorldUnlocked(w.id);
        var wProg = KW.store.getWorldProgress(w.id);
        var isActive = w.id === world.id;
        worldTabsHtml +=
          '<button class="world-pill ' + (isActive ? "active " : "") + (!unlocked ? "locked" : "") + '"' +
          ' data-world-id="' + esc(w.id) + '" ' + (!unlocked ? "disabled" : "") +
          ' title="' + esc(w.nameEn + " — " + w.subtitleEn) + '">' +
          '<span>' + (unlocked ? "" : "🔒 ") + esc(w.nameKo) + '</span>' +
          '<span class="english-text" style="font-weight:500;font-size:11px;opacity:.85">' + esc(w.nameEn) + '</span>' +
          '<span class="pill-count">' + wProg.built + '/' + wProg.total + '</span>' +
          '</button>';
      }

      topHud.innerHTML =
        '<div class="world-tabs">' + worldTabsHtml + '</div>' +
        '<div class="hud-progress-center">' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + prog.percent + '%"></div></div>' +
          '<span class="progress-label">' + (prog.portalOpen ? "✨ 문 열림! " : "") + prog.built + ' / ' + prog.total + '</span>' +
        '</div>' +
        '<div class="hud-actions">' +
          '<button class="hud-btn ' + (settings.showRomanization ? "active" : "") + '" data-setting="showRomanization" title="Toggle Romanization (발음)">발음 <span class="english-text">Rom</span></button>' +
          '<button class="hud-btn ' + (settings.showEnglish ? "active" : "") + '" data-setting="showEnglish" title="Toggle English Hints (뜻)">뜻 <span class="english-text">Eng</span></button>' +
          '<button class="hud-btn ' + (settings.audioEnabled ? "active" : "") + '" data-setting="audioEnabled" title="Toggle Audio & Korean Speech">🔊</button>' +
          '<button class="hud-btn ' + (settings.musicEnabled ? "active" : "") + '" data-setting="musicEnabled" title="Toggle Ambient Korean Melody">🎵</button>' +
          '<button class="hud-btn" id="btn-open-codex">📖 단어장</button>' +
          '<button class="hud-btn" id="btn-open-hangul">가 한글표</button>' +
          '<button class="hud-btn primary" id="btn-toggle-drawer">🏗️ 설계도</button>' +
        '</div>';

      // Bind top bar clicks
      var wBtns = topHud.querySelectorAll(".world-pill");
      for (var wb = 0; wb < wBtns.length; wb++) {
        wBtns[wb].addEventListener("click", function () {
          var wid = this.getAttribute("data-world-id");
          if (KW.audio) KW.audio.playSfx("click");
          KW.store.switchWorld(wid);
        });
      }

      var sBtns = topHud.querySelectorAll("[data-setting]");
      for (var sb = 0; sb < sBtns.length; sb++) {
        sBtns[sb].addEventListener("click", function () {
          var key = this.getAttribute("data-setting");
          if (KW.audio) KW.audio.playSfx("click");
          KW.store.toggleSetting(key);
        });
      }

      var codexBtn = document.getElementById("btn-open-codex");
      if (codexBtn) {
        codexBtn.addEventListener("click", function () {
          if (KW.audio) KW.audio.playSfx("click");
          if (KW.ui.codexModal) KW.ui.codexModal.open("words");
        });
      }
      var hangulBtn = document.getElementById("btn-open-hangul");
      if (hangulBtn) {
        hangulBtn.addEventListener("click", function () {
          if (KW.audio) KW.audio.playSfx("click");
          if (KW.ui.codexModal) KW.ui.codexModal.open("hangul");
        });
      }
      var drawerBtn = document.getElementById("btn-toggle-drawer");
      if (drawerBtn) {
        drawerBtn.addEventListener("click", function () {
          if (KW.audio) KW.audio.playSfx("click");
          if (KW.ui.blueprintPanel) KW.ui.blueprintPanel.toggle();
        });
      }

      // Decor placement banner
      if (decorBanner) {
        if (KW.state && KW.state.placingDecorId) {
          var dec = null;
          for (var di = 0; di < world.decorations.length; di++) {
            if (world.decorations[di].id === KW.state.placingDecorId) {
              dec = world.decorations[di];
              break;
            }
          }
          decorBanner.style.display = "flex";
          decorBanner.innerHTML =
            '<span>🎨 Placing: <strong>' + esc(dec ? dec.ko : "") + '</strong>' +
            ' <span class="english-text">(' + esc(dec ? dec.en : "") + ')</span> — Click an open tile</span>' +
            '<button id="btn-cancel-decor">Cancel [Esc]</button>';
          var cancelBtn = document.getElementById("btn-cancel-decor");
          if (cancelBtn) {
            cancelBtn.addEventListener("click", function () {
              KW.store.setDecorMode(null);
            });
          }
        } else {
          decorBanner.style.display = "none";
        }
      }

      // Bottom HUD (preserve minimap canvas if already mounted)
      var satchelHtml = "";
      var keys = Object.keys(world.collectibles || {});
      for (var k = 0; k < keys.length; k++) {
        var item = world.collectibles[keys[k]];
        var count = KW.store.getItemCount(world.id, item.id);
        var discovered = !!(KW.state && KW.state.discoveredWords && KW.state.discoveredWords[world.id + ":" + item.id]);
        satchelHtml +=
          '<button class="satchel-item ' + (discovered ? "" : "undiscovered") + '" data-item-id="' + esc(item.id) + '" title="' + esc(discovered ? (item.ko + " (" + item.romanization + ") — " + item.en + " · " + item.hangulBreakdown) : "Explore the map to discover this Korean word!") + '">' +
            '<span class="satchel-dot" style="background:' + esc(item.color || "#8d6e63") + '"></span>' +
            '<span>' + esc(discovered ? item.ko : "???") + '</span>' +
            (discovered ? '<span class="romanization-text" style="font-size:10.5px;color:#6c5b4b">' + esc(item.romanization) + '</span>' : '') +
            '<span class="satchel-count">×' + count + '</span>' +
          '</button>';
      }

      if (!document.getElementById("minimap-canvas")) {
        bottomHud.innerHTML =
          '<div class="minimap-card">' +
            '<canvas id="minimap-canvas" width="144" height="144"></canvas>' +
            '<div class="minimap-caption">지도 · Map (Click to walk)</div>' +
          '</div>' +
          '<div class="bottom-center-stack">' +
            '<button id="nearby-prompt"></button>' +
            '<div class="satchel-bar" id="satchel-bar"></div>' +
          '</div>' +
          '<div style="width:158px"></div>';

        var mm = document.getElementById("minimap-canvas");
        if (mm) {
          _minimapCtx = mm.getContext("2d");
          mm.addEventListener("click", function (e) {
            var wCur = KW.store.getActiveWorld();
            if (!wCur) return;
            var rect = mm.getBoundingClientRect();
            var gx = Math.floor(((e.clientX - rect.left) / rect.width) * wCur.mapSize);
            var gy = Math.floor(((e.clientY - rect.top) / rect.height) * wCur.mapSize);
            if (KW.player) {
              KW.player.setPathTo(gx, gy, null);
            }
          });
        }

        var promptBtn = document.getElementById("nearby-prompt");
        if (promptBtn) {
          promptBtn.addEventListener("click", function () {
            var wCur = KW.store.getActiveWorld();
            if (KW.player && wCur) {
              KW.player.interactNearest(wCur, KW.state);
            }
          });
        }
      }

      var satchelBar = document.getElementById("satchel-bar");
      if (satchelBar) {
        satchelBar.innerHTML = satchelHtml;
        var sItems = satchelBar.querySelectorAll(".satchel-item");
        for (var si = 0; si < sItems.length; si++) {
          sItems[si].addEventListener("click", function () {
            var iid = this.getAttribute("data-item-id");
            var wCur = KW.store.getActiveWorld();
            var it = wCur && wCur.collectibles && wCur.collectibles[iid];
            var disc = !!(KW.state && KW.state.discoveredWords && KW.state.discoveredWords[wCur.id + ":" + iid]);
            if (it && disc) {
              if (KW.audio) KW.audio.speakKorean(it.ko);
              KW.ui.hud.showToast(it.ko + " (" + it.romanization + ")", it.en + " · " + it.hangulBreakdown, "info");
            } else {
              KW.ui.hud.showToast("아직 못 찾았어요!", "Explore the map to collect this Korean word!", "warn");
            }
          });
        }
      }

      KW.ui.hud.updateMinimap();
    },

    updateNearbyPrompt: function (nearby, world) {
      var promptBtn = document.getElementById("nearby-prompt");
      if (!promptBtn) return;

      KW.ui.hud.updateMinimap();

      var key = nearby ? nearby.type + ":" + nearby.id : "";
      if (key === _lastPromptKey) return;
      _lastPromptKey = key;

      if (!nearby || !world) {
        promptBtn.classList.remove("visible");
        return;
      }

      var label = "";
      if (nearby.type === "node") {
        var it = world.collectibles[nearby.target.itemId];
        label = "[E / Space] 줍기 · Collect " + (it ? it.ko : "");
      } else if (nearby.type === "blueprint") {
        var bp = nearby.target;
        var built = KW.store.isBlueprintBuilt(world.id, bp.id);
        var can = !built && KW.store.canBuildBlueprint(world.id, bp.id);
        label = built
          ? "[E / Space] 구경하기 · Inspect " + bp.ko
          : (can ? "[E / Space] 짓기! · Build " + bp.ko : "[E / Space] 설계도 보기 · " + bp.ko);
      } else if (nearby.type === "npc") {
        label = "[E / Space] 대화하기 · Talk to " + nearby.target.ko;
      } else if (nearby.type === "portal") {
        var prog = KW.store.getWorldProgress(world.id);
        label = prog.portalOpen
          ? "[E / Space] 다음 세계로! · Enter Portal"
          : "[E / Space] 세계 문 (" + prog.built + "/" + prog.total + ")";
      }

      promptBtn.textContent = label;
      promptBtn.classList.add("visible");
    },

    updateMinimap: function () {
      var world = KW.store ? KW.store.getActiveWorld() : null;
      if (!_minimapCtx || !world) return;
      var ctx = _minimapCtx;
      var size = world.mapSize || 24;
      var cell = 144 / size;
      var pal = (world.theme && world.theme.palette) || {};
      var now = Date.now();

      for (var y = 0; y < size; y++) {
        var row = world.tiles[y];
        for (var x = 0; x < size; x++) {
          var ch = row.charAt(x);
          var col = pal.grassA || "#7fb363";
          if (ch === "w") col = pal.waterA || "#3d92b2";
          else if (ch === "p") col = pal.pathA || "#d9be94";
          else if (ch === "s") col = pal.plazaA || "#e5d4b7";
          else if (ch === "b") col = pal.bridge || "#a97449";
          else if (ch === "t") col = "#2e5c31";
          ctx.fillStyle = col;
          ctx.fillRect(x * cell, y * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }

      // Active resource nodes
      if (Array.isArray(world.resourceNodes)) {
        ctx.fillStyle = "#fff176";
        for (var i = 0; i < world.resourceNodes.length; i++) {
          var n = world.resourceNodes[i];
          if (!KW.store.isNodeCollected(world.id, n.id, now)) {
            ctx.fillRect(n.x * cell + 1, n.y * cell + 1, Math.max(2, cell - 2), Math.max(2, cell - 2));
          }
        }
      }

      // Blueprints
      if (Array.isArray(world.blueprints)) {
        for (var j = 0; j < world.blueprints.length; j++) {
          var bp = world.blueprints[j];
          var built = KW.store.isBlueprintBuilt(world.id, bp.id);
          ctx.fillStyle = built ? "#29b6f6" : (KW.store.canBuildBlueprint(world.id, bp.id) ? "#00e676" : "#ff9800");
          ctx.fillRect(bp.x * cell, bp.y * cell, cell, cell);
        }
      }

      // Portal
      if (world.portalPos) {
        var prog = KW.store.getWorldProgress(world.id);
        ctx.fillStyle = prog.portalOpen ? "#d500f9" : "#9e9e9e";
        ctx.fillRect(world.portalPos.x * cell - 1, world.portalPos.y * cell - 1, cell + 2, cell + 2);
      }

      // Player
      if (KW.player && KW.player.pos) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc((KW.player.pos.x + 0.5) * cell, (KW.player.pos.y + 0.5) * cell, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#d32f2f";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    },

    showToast: function (title, subtitle, type) {
      var container = document.getElementById("toast-container");
      if (!container) return;
      var card = document.createElement("div");
      card.className = "toast-card " + (type || "info");
      card.innerHTML =
        '<div style="font-weight:800">' + esc(title) + '</div>' +
        (subtitle ? '<div style="color:#6c5b4b;margin-top:2px">' + esc(subtitle) + '</div>' : '');
      container.appendChild(card);
      setTimeout(function () {
        if (card.parentNode) card.parentNode.removeChild(card);
      }, 3400);
    }
  };
})(window.KW = window.KW || {});
