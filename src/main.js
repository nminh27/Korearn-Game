(function (KW) {
  "use strict";

  function syncBodyClasses() {
    if (!KW.state || !KW.state.settings || !document.body) return;
    document.body.classList.toggle("hide-romanization", !KW.state.settings.showRomanization);
    document.body.classList.toggle("hide-english", !KW.state.settings.showEnglish);
  }

  function bootstrap() {
    if (KW.store) KW.store.init();
    if (KW.audio) KW.audio.init();

    var activeWorld = KW.store ? KW.store.getActiveWorld() : null;
    if (KW.player && activeWorld) {
      KW.player.initForWorld(activeWorld);
    }

    syncBodyClasses();

    if (KW.ui && KW.ui.hud) KW.ui.hud.init();
    if (KW.ui && KW.ui.blueprintPanel) KW.ui.blueprintPanel.init();
    if (KW.ui && KW.ui.codexModal) KW.ui.codexModal.init();

    var canvas = document.getElementById("game-canvas");
    if (KW.game && canvas) {
      KW.game.init(canvas);
      KW.game.start();
    }

    if (KW.events) {
      KW.events.on("settings:changed", syncBodyClasses);
    }

    var welcomeOverlay = document.getElementById("welcome-overlay");
    var startBtn = document.getElementById("btn-start-game");
    var stats = KW.store ? KW.store.getTotalStats() : { wordsDiscovered: 0, totalBuilt: 0 };

    if (welcomeOverlay && (stats.wordsDiscovered > 0 || stats.totalBuilt > 0)) {
      welcomeOverlay.classList.add("hidden");
    }

    if (startBtn && welcomeOverlay) {
      startBtn.addEventListener("click", function () {
        welcomeOverlay.classList.add("hidden");
        if (KW.audio) {
          KW.audio.playSfx("unlock");
          KW.audio.speakKorean("한옥 마을에 오신 것을 환영합니다!");
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})(window.KW = window.KW || {});
