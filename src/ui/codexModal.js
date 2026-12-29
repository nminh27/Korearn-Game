(function (KW) {
  "use strict";

  var _activeTab = "words";
  var _worldFilter = "all";
  var _searchQuery = "";
  var _confirmReset = false;

  function esc(str) {
    return KW.utils && KW.utils.escapeHtml ? KW.utils.escapeHtml(str) : String(str || "");
  }

  function getModalRoot() {
    return document.getElementById("modal-root");
  }

  KW.ui = KW.ui || {};
  KW.ui.codexModal = {
    init: function () {},

    close: function () {
      var root = getModalRoot();
      if (root) root.innerHTML = "";
      _confirmReset = false;
    },

    open: function (tab) {
      if (tab) _activeTab = tab;
      _confirmReset = false;
      KW.ui.codexModal._renderModal();
    },

    _renderModal: function () {
      var root = getModalRoot();
      if (!root) return;

      var stats = KW.store ? KW.store.getTotalStats() : { wordsDiscovered: 0, totalWords: 60, totalBuilt: 0, totalBlueprints: 48 };
      var bodyHtml = "";

      if (_activeTab === "words") {
        var filterOpts = '<option value="all">All Worlds</option>';
        for (var wi = 0; wi < KW.WORLDS.length; wi++) {
          var w = KW.WORLDS[wi];
          filterOpts += '<option value="' + esc(w.id) + '" ' + (_worldFilter === w.id ? "selected" : "") + '>' + esc(w.nameKo + " (" + w.nameEn + ")") + '</option>';
        }
        bodyHtml +=
          '<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">' +
            '<input id="codex-search" type="text" value="' + esc(_searchQuery) + '" placeholder="Search Korean, romanization, or English..." style="flex:1;min-width:190px;padding:7px 11px;border-radius:10px;border:1px solid rgba(164,134,96,.4)">' +
            '<select id="codex-world-filter" style="padding:7px 11px;border-radius:10px;border:1px solid rgba(164,134,96,.4)">' + filterOpts + '</select>' +
          '</div>' +
          '<div class="codex-grid">';

        var q = _searchQuery.trim().toLowerCase();
        for (var i = 0; i < KW.WORLDS.length; i++) {
          var world = KW.WORLDS[i];
          if (_worldFilter !== "all" && world.id !== _worldFilter) continue;
          var keys = Object.keys(world.collectibles || {});
          for (var j = 0; j < keys.length; j++) {
            var item = world.collectibles[keys[j]];
            var discovered = !!(KW.state && KW.state.discoveredWords && KW.state.discoveredWords[world.id + ":" + item.id]);
            if (q && discovered) {
              var hay = (item.ko + " " + item.romanization + " " + item.en).toLowerCase();
              if (hay.indexOf(q) === -1) continue;
            } else if (q && !discovered) {
              continue;
            }

            if (discovered) {
              bodyHtml +=
                '<div class="codex-card">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center">' +
                    '<strong style="font-size:18px">' + esc(item.ko) + '</strong>' +
                    '<button class="speak-mini" data-speak="' + esc(item.ko) + '">🔊</button>' +
                  '</div>' +
                  '<div style="font-size:12px;color:#6c5b4b">' + esc(item.romanization) + ' · <strong>' + esc(item.en) + '</strong></div>' +
                  '<div style="font-size:11.5px;color:#2a7b76">' + esc(item.hangulBreakdown) + '</div>' +
                  '<div style="font-size:11px;color:#5d4e42;margin-top:2px">' + esc(item.tip) + '</div>' +
                  '<div style="font-size:10.5px;color:#9b8875;margin-top:auto">' + esc(world.nameKo) + '</div>' +
                '</div>';
            } else {
              bodyHtml +=
                '<div class="codex-card locked">' +
                  '<strong>???</strong>' +
                  '<div style="font-size:11.5px">Explore ' + esc(world.nameKo) + ' (' + esc(world.nameEn) + ') to discover</div>' +
                '</div>';
            }
          }
        }
        bodyHtml += '</div>';
      } else if (_activeTab === "phrases") {
        var learned = KW.store ? KW.store.getLearnedPhrases() : [];
        bodyHtml += '<h3 style="margin-top:0">Unlocked Landmark Phrases (' + learned.length + ')</h3>';
        if (learned.length === 0) {
          bodyHtml += '<p style="color:#6c5b4b">Restore blueprint landmarks in any world to unlock real-life Korean phrases!</p>';
        } else {
          bodyHtml += '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px">';
          for (var li = 0; li < learned.length; li++) {
            var lp = learned[li];
            bodyHtml +=
              '<div class="codex-card" style="flex-direction:row;justify-content:space-between;align-items:center">' +
                '<div>' +
                  '<div style="font-size:16px;font-weight:800">' + esc(lp.phrase.ko) + '</div>' +
                  '<div style="font-size:12px;color:#6c5b4b">' + esc(lp.phrase.romanization) + ' — ' + esc(lp.phrase.en) + '</div>' +
                  '<div style="font-size:11px;color:#2a7b76">From: ' + esc(lp.blueprintKo + " (" + lp.blueprintEn + ")") + '</div>' +
                '</div>' +
                '<button class="speak-mini" data-speak="' + esc(lp.phrase.ko) + '">🔊</button>' +
              '</div>';
          }
          bodyHtml += '</div>';
        }

        var guidePhrases = (KW.HANGUL_GUIDE && KW.HANGUL_GUIDE.usefulPhrases) || [];
        bodyHtml += '<h3>Everyday Korean Survival Phrases</h3><div style="display:flex;flex-direction:column;gap:8px">';
        for (var gp = 0; gp < guidePhrases.length; gp++) {
          var ph = guidePhrases[gp];
          bodyHtml +=
            '<div class="codex-card" style="flex-direction:row;justify-content:space-between;align-items:center">' +
              '<div>' +
                '<span style="font-size:10.5px;font-weight:700;color:#2a7b76">' + esc(ph.category) + '</span>' +
                '<div style="font-size:15.5px;font-weight:800">' + esc(ph.ko) + '</div>' +
                '<div style="font-size:12px;color:#6c5b4b">' + esc(ph.romanization) + ' — ' + esc(ph.en) + '</div>' +
                '<div style="font-size:11px;color:#5d4e42">' + esc(ph.grammarTip) + '</div>' +
              '</div>' +
              '<button class="speak-mini" data-speak="' + esc(ph.ko) + '">🔊</button>' +
            '</div>';
        }
        bodyHtml += '</div>';
      } else if (_activeTab === "hangul") {
        var guide = KW.HANGUL_GUIDE || {};
        var cons = guide.consonants || [];
        var vows = guide.vowels || [];
        var blocks = guide.syllableBlocks || [];
        bodyHtml += '<p style="margin-top:0;color:#6c5b4b">Click any Korean consonant or vowel tile to hear its sound and example word!</p>';
        bodyHtml += '<h3>Consonants (자음)</h3><div class="hangul-grid">';
        for (var ci = 0; ci < cons.length; ci++) {
          var c = cons[ci];
          bodyHtml +=
            '<div class="jamo-tile" data-speak="' + esc(c.exampleKo || c.jamo) + '" title="' + esc(c.mnemonic || "") + '">' +
              '<div class="jamo-char">' + esc(c.jamo) + '</div>' +
              '<div style="font-size:11px;font-weight:700">' + esc(c.nameKo) + ' (' + esc(c.romanization) + ')</div>' +
              '<div style="font-size:10.5px;color:#2a7b76">' + esc(c.exampleKo) + ' · ' + esc(c.exampleEn) + '</div>' +
            '</div>';
        }
        bodyHtml += '</div><h3>Vowels (모음)</h3><div class="hangul-grid">';
        for (var vi = 0; vi < vows.length; vi++) {
          var v = vows[vi];
          bodyHtml +=
            '<div class="jamo-tile" data-speak="' + esc(v.exampleKo || v.jamo) + '" title="' + esc(v.soundEn || "") + '">' +
              '<div class="jamo-char">' + esc(v.jamo) + '</div>' +
              '<div style="font-size:11px;font-weight:700">' + esc(v.romanization) + '</div>' +
              '<div style="font-size:10.5px;color:#2a7b76">' + esc(v.exampleKo) + ' · ' + esc(v.exampleEn) + '</div>' +
            '</div>';
        }
        bodyHtml += '</div>';
        if (blocks.length > 0) {
          bodyHtml += '<h3>How Syllable Blocks Work</h3><div style="display:flex;flex-direction:column;gap:8px">';
          for (var bi = 0; bi < blocks.length; bi++) {
            var blk = blocks[bi];
            bodyHtml +=
              '<div class="codex-card">' +
                '<strong>' + esc(blk.pattern + " — " + blk.title) + '</strong>' +
                '<div style="font-size:12px;color:#5d4e42">' + esc(blk.description) + '</div>' +
              '</div>';
          }
          bodyHtml += '</div>';
        }
      } else {
        bodyHtml +=
          '<h3>How to Play 한글 마을 (Hangul Maeul)</h3>' +
          '<ul style="line-height:1.6;padding-left:18px">' +
            '<li><strong>Move:</strong> Use <code>WASD</code> / <code>Arrow Keys</code> or click anywhere on the isometric map or minimap.</li>' +
            '<li><strong>Collect &amp; Build:</strong> Walk near sparkling Korean items or Blueprint plots and press <code>E</code> / <code>Space</code> (or click them directly!).</li>' +
            '<li><strong>Open New Worlds:</strong> Restore all <strong>12 Korean Blueprint Destinations</strong> in each world to unlock the Portal Gate (<code>세계 문</code>) to the next world!</li>' +
            '<li><strong>Train Your Reading:</strong> Try toggling off <strong>뜻 (English Hints)</strong> or <strong>발음 (Romanization)</strong> in the top bar once you start recognizing the Hangul!</li>' +
          '</ul>' +
          '<div class="codex-card" style="margin-top:12px">' +
            '<strong>Save Progress</strong>' +
            '<div style="font-size:13px">Words Discovered: <strong>' + stats.wordsDiscovered + ' / ' + stats.totalWords + '</strong> · Landmarks Built: <strong>' + stats.totalBuilt + ' / ' + stats.totalBlueprints + '</strong></div>' +
            '<div style="margin-top:8px;display:flex;gap:8px">' +
              '<button class="hud-btn" id="btn-reset-save" style="color:#c62828;border-color:#e57373">' + (_confirmReset ? "Click Again to Confirm Reset!" : "Reset All Progress") + '</button>' +
            '</div>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="modal-backdrop" id="codex-backdrop">' +
          '<div class="modal-card">' +
            '<div class="modal-header">' +
              '<div><strong>📖 한국어 도감 · Korean Codex</strong> <span style="font-size:12px;color:#6c5b4b">(' + stats.wordsDiscovered + '/' + stats.totalWords + ' words)</span></div>' +
              '<button class="speak-mini" id="btn-close-modal">✕ Close</button>' +
            '</div>' +
            '<div class="modal-tabs">' +
              '<button class="modal-tab-btn ' + (_activeTab === "words" ? "active" : "") + '" data-mtab="words">단어장 · Vocabulary</button>' +
              '<button class="modal-tab-btn ' + (_activeTab === "phrases" ? "active" : "") + '" data-mtab="phrases">배운 문장 · Phrases</button>' +
              '<button class="modal-tab-btn ' + (_activeTab === "hangul" ? "active" : "") + '" data-mtab="hangul">한글표 · Hangul Chart</button>' +
              '<button class="modal-tab-btn ' + (_activeTab === "guide" ? "active" : "") + '" data-mtab="guide">도움말 · Guide & Save</button>' +
            '</div>' +
            '<div class="modal-body">' + bodyHtml + '</div>' +
          '</div>' +
        '</div>';

      var backdrop = document.getElementById("codex-backdrop");
      if (backdrop) {
        backdrop.addEventListener("click", function (e) {
          if (e.target === backdrop) KW.ui.codexModal.close();
        });
      }
      var closeBtn = document.getElementById("btn-close-modal");
      if (closeBtn) closeBtn.addEventListener("click", KW.ui.codexModal.close);

      var mTabs = root.querySelectorAll("[data-mtab]");
      for (var mt = 0; mt < mTabs.length; mt++) {
        mTabs[mt].addEventListener("click", function () {
          _activeTab = this.getAttribute("data-mtab");
          _confirmReset = false;
          KW.ui.codexModal._renderModal();
        });
      }

      var searchEl = document.getElementById("codex-search");
      if (searchEl) {
        searchEl.addEventListener("input", function () {
          _searchQuery = this.value;
          KW.ui.codexModal._renderModal();
          var ref = document.getElementById("codex-search");
          if (ref) {
            ref.focus();
            ref.setSelectionRange(ref.value.length, ref.value.length);
          }
        });
      }

      var filterEl = document.getElementById("codex-world-filter");
      if (filterEl) {
        filterEl.addEventListener("change", function () {
          _worldFilter = this.value;
          KW.ui.codexModal._renderModal();
        });
      }

      var spkEls = root.querySelectorAll("[data-speak]");
      for (var s = 0; s < spkEls.length; s++) {
        spkEls[s].addEventListener("click", function () {
          var txt = this.getAttribute("data-speak");
          if (KW.audio && txt) KW.audio.speakKorean(txt, { force: true });
        });
      }

      var resetBtn = document.getElementById("btn-reset-save");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (!_confirmReset) {
            _confirmReset = true;
            KW.ui.codexModal._renderModal();
          } else {
            KW.store.reset();
            if (KW.player) KW.player.initForWorld(KW.store.getActiveWorld());
            KW.ui.codexModal.close();
          }
        });
      }
    },

    showNpcDialog: function (npc) {
      var root = getModalRoot();
      if (!root || !npc || !npc.lines || npc.lines.length === 0) return;
      var lineIdx = 0;

      function renderLine() {
        var line = npc.lines[lineIdx];
        if (KW.audio) KW.audio.speakKorean(line.ko);
        root.innerHTML =
          '<div class="npc-dialog-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
              '<div><strong>' + esc(npc.ko) + '</strong> <span class="romanization-text" style="font-size:12px;color:#6c5b4b">' + esc(npc.romanization) + '</span> <span class="english-text" style="font-size:12px;color:#2a7b76">(' + esc(npc.en) + ')</span></div>' +
              '<button class="speak-mini" id="npc-speak-btn">🔊</button>' +
            '</div>' +
            '<div style="font-size:17px;font-weight:700;margin-bottom:4px">' + esc(line.ko) + '</div>' +
            '<div class="romanization-text" style="font-size:12.5px;color:#6c5b4b">' + esc(line.romanization) + '</div>' +
            '<div class="english-text" style="font-size:13px;color:#2a7b76;margin-top:2px">' + esc(line.en) + '</div>' +
            '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">' +
              '<button class="hud-btn" id="npc-close-btn">Close</button>' +
              (lineIdx < npc.lines.length - 1 ? '<button class="hud-btn primary" id="npc-next-btn">Next →</button>' : '') +
            '</div>' +
          '</div>';

        var sp = document.getElementById("npc-speak-btn");
        if (sp) sp.addEventListener("click", function () { if (KW.audio) KW.audio.speakKorean(line.ko, { force: true }); });
        var cl = document.getElementById("npc-close-btn");
        if (cl) cl.addEventListener("click", KW.ui.codexModal.close);
        var nx = document.getElementById("npc-next-btn");
        if (nx) nx.addEventListener("click", function () {
          lineIdx++;
          renderLine();
        });
      }
      renderLine();
    },

    showBlueprintCelebration: function (bp, progress) {
      var root = getModalRoot();
      if (!root || !bp) return;
      var phrase = bp.rewardPhrase || { ko: bp.ko, romanization: bp.romanization, en: bp.en };
      root.innerHTML =
        '<div class="celebration-banner">' +
          '<div style="display:flex;justify-content:space-between;align-items:center">' +
            '<span style="font-size:12px;font-weight:800;color:#2e7d32">✨ 완성! Landmark Restored (' + (progress ? progress.built + '/' + progress.total : "") + ')</span>' +
            '<button class="speak-mini" id="cel-close">✕</button>' +
          '</div>' +
          '<div style="font-size:19px;font-weight:800;margin:4px 0">' + esc(bp.ko) + ' <span class="english-text" style="font-size:14px;font-weight:600;color:#5d4e42">(' + esc(bp.en) + ')</span></div>' +
          '<div style="background:#fff;border:1px solid rgba(46,125,50,.25);border-radius:10px;padding:8px 10px;margin-top:6px;display:flex;justify-content:space-between;align-items:center;gap:8px">' +
            '<div>' +
              '<div style="font-size:14px;font-weight:800">' + esc(phrase.ko) + '</div>' +
              '<div class="romanization-text" style="font-size:11.5px;color:#6c5b4b">' + esc(phrase.romanization) + '</div>' +
              '<div class="english-text" style="font-size:12px;color:#2a7b76">' + esc(phrase.en) + '</div>' +
            '</div>' +
            '<button class="speak-mini" id="cel-speak">🔊</button>' +
          '</div>' +
        '</div>';

      var sp = document.getElementById("cel-speak");
      if (sp) sp.addEventListener("click", function () { if (KW.audio) KW.audio.speakKorean(phrase.ko, { force: true }); });
      var cl = document.getElementById("cel-close");
      if (cl) cl.addEventListener("click", KW.ui.codexModal.close);
    },

    showWorldUnlock: function (worldDef) {
      var root = getModalRoot();
      if (!root || !worldDef) return;
      root.innerHTML =
        '<div class="modal-backdrop">' +
          '<div class="welcome-card">' +
            '<div style="font-size:40px">⛩️✨</div>' +
            '<h2 class="welcome-title">' + esc(worldDef.nameKo) + ' 열림!</h2>' +
            '<p style="font-weight:700;color:#2a7b76">' + esc(worldDef.nameEn) + ' Unlocked!</p>' +
            '<p style="color:#5d4e42">' + esc(worldDef.subtitleEn) + '</p>' +
            '<div style="display:flex;gap:10px;justify-content:center;margin-top:16px">' +
              '<button class="hud-btn" id="unlock-stay">Keep Decorating</button>' +
              '<button class="welcome-btn" style="margin-top:0" id="unlock-go">Travel to ' + esc(worldDef.nameKo) + ' →</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      var stay = document.getElementById("unlock-stay");
      if (stay) stay.addEventListener("click", KW.ui.codexModal.close);
      var go = document.getElementById("unlock-go");
      if (go) go.addEventListener("click", function () {
        KW.ui.codexModal.close();
        KW.store.switchWorld(worldDef.id);
      });
    }
  };
})(window.KW = window.KW || {});
