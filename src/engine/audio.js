(function (KW) {
  "use strict";

  var PENTATONIC_NOTES = [
    261.63, // C4
    293.66, // D4
    329.63, // E4
    392.00, // G4
    440.00, // A4
    523.25  // C5
  ];

  // Peaceful 16-beat Korean pentatonic motif (indices into PENTATONIC_NOTES, -1 = rest)
  var MELODY_PATTERN = [
    0, 2, 3, 4,
    3, -1, 2, 0,
    1, 2, 4, 5,
    4, 3, 2, -1
  ];

  var _ctx = null;
  var _musicMasterGain = null;
  var _musicTimer = null;
  var _musicStep = 0;
  var _musicWanted = false;

  var _koreanVoice = null;
  var _voicesListenerBound = false;
  var _gestureListenersBound = false;
  var _eventsBound = false;
  var _initialized = false;

  function isAudioEnabled() {
    if (KW.state && KW.state.settings && typeof KW.state.settings.audioEnabled === "boolean") {
      return KW.state.settings.audioEnabled;
    }
    return true;
  }

  function isMusicSettingEnabled() {
    if (KW.state && KW.state.settings && typeof KW.state.settings.musicEnabled === "boolean") {
      return KW.state.settings.musicEnabled;
    }
    return false;
  }

  function getAudioContextClass() {
    if (typeof window === "undefined") {
      return null;
    }
    return window.AudioContext || window.webkitAudioContext || null;
  }

  function ensureAudioContext() {
    if (_ctx) {
      if (_ctx.state === "suspended" && typeof _ctx.resume === "function") {
        try {
          _ctx.resume().catch(function () {});
        } catch (err) {
          // Ignore resume errors outside gesture
        }
      }
      return _ctx;
    }
    var AudioCtx = getAudioContextClass();
    if (!AudioCtx) {
      return null;
    }
    try {
      _ctx = new AudioCtx();
      if (_ctx.state === "suspended" && typeof _ctx.resume === "function") {
        _ctx.resume().catch(function () {});
      }
      return _ctx;
    } catch (err) {
      _ctx = null;
      return null;
    }
  }

  function unlockAudioFromGesture() {
    var ctx = ensureAudioContext();
    if (!ctx) {
      return;
    }
    if (ctx.state === "suspended" && typeof ctx.resume === "function") {
      try {
        ctx.resume().then(function () {
          if (_musicWanted && !_musicTimer) {
            startMusicLoop();
          }
        }).catch(function () {});
      } catch (err) {
        // Ignore gesture resume errors
      }
    } else if (_musicWanted && !_musicTimer) {
      startMusicLoop();
    }
  }

  function bindGestureUnlockListeners() {
    if (_gestureListenersBound || typeof window === "undefined" || typeof window.addEventListener !== "function") {
      return;
    }
    _gestureListenersBound = true;
    var onGesture = function () {
      unlockAudioFromGesture();
      if (_ctx && _ctx.state === "running") {
        window.removeEventListener("pointerdown", onGesture, true);
        window.removeEventListener("keydown", onGesture, true);
      }
    };
    window.addEventListener("pointerdown", onGesture, true);
    window.addEventListener("keydown", onGesture, true);
  }

  function getSpeechSynthesis() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return null;
    }
    return window.speechSynthesis;
  }

  function scoreKoreanVoice(voice) {
    if (!voice || !voice.lang) {
      return 0;
    }
    var lang = String(voice.lang).toLowerCase().replace("_", "-");
    if (lang !== "ko" && lang.indexOf("ko-") !== 0) {
      return 0;
    }

    var score = lang === "ko-kr" ? 20 : 10;
    var name = String(voice.name || "").toLowerCase();

    if (name.indexOf("google") !== -1) score += 6;
    if (name.indexOf("natural") !== -1) score += 5;
    if (name.indexOf("yuna") !== -1 || name.indexOf("sora") !== -1 || name.indexOf("sunhi") !== -1) {
      score += 4;
    }
    if (name.indexOf("heami") !== -1 || name.indexOf("injoon") !== -1) {
      score += 3;
    }
    if (voice.localService) score += 2;
    if (voice["default"]) score += 1;

    return score;
  }

  function selectKoreanVoice() {
    var synth = getSpeechSynthesis();
    if (!synth || typeof synth.getVoices !== "function") {
      _koreanVoice = null;
      return null;
    }

    var voices;
    try {
      voices = synth.getVoices();
    } catch (err) {
      _koreanVoice = null;
      return null;
    }

    if (!Array.isArray(voices) || voices.length === 0) {
      _koreanVoice = null;
      return null;
    }

    var bestVoice = null;
    var bestScore = 0;
    for (var i = 0; i < voices.length; i++) {
      var s = scoreKoreanVoice(voices[i]);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = voices[i];
      }
    }

    _koreanVoice = bestVoice;
    return _koreanVoice;
  }

  function bindVoicesListener() {
    var synth = getSpeechSynthesis();
    if (!synth || _voicesListenerBound) {
      return;
    }
    _voicesListenerBound = true;
    selectKoreanVoice();

    var handleVoicesChanged = function () {
      selectKoreanVoice();
    };

    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", handleVoicesChanged);
    } else if ("onvoiceschanged" in synth) {
      synth.onvoiceschanged = handleVoicesChanged;
    }
  }

  function bindSettingsEvents() {
    if (_eventsBound || !KW.events || typeof KW.events.on !== "function") {
      return;
    }
    _eventsBound = true;
    KW.events.on("settings:changed", function (payload) {
      if (!payload || typeof payload !== "object") {
        return;
      }
      if (payload.key === "musicEnabled") {
        KW.audio.toggleMusic(Boolean(payload.value));
      } else if (payload.key === "audioEnabled" && !payload.value) {
        var synth = getSpeechSynthesis();
        if (synth && typeof synth.cancel === "function") {
          try {
            synth.cancel();
          } catch (err) {
            // Ignore cancel errors
          }
        }
      }
    });
  }

  function playTone(ctx, opts) {
    var startTime = opts.startTime;
    var duration = opts.duration;
    var freq = opts.freq;
    var endFreq = opts.endFreq || freq;
    var type = opts.type || "sine";
    var peakGain = typeof opts.gain === "number" ? opts.gain : 0.08;
    var attack = typeof opts.attack === "number" ? opts.attack : 0.008;
    var dest = opts.destination || ctx.destination;

    var osc = ctx.createOscillator();
    var gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), startTime);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(Math.max(0.0002, peakGain), startTime + Math.min(attack, duration * 0.4));
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gainNode);
    gainNode.connect(dest);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function playNoiseTap(ctx, startTime, duration, filterFreq, peakGain) {
    var sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    var buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.3));
    }

    var src = ctx.createBufferSource();
    src.buffer = buffer;

    var filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, startTime);
    filter.Q.setValueAtTime(2.5, startTime);

    var gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(Math.max(0.0002, peakGain), startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    src.start(startTime);
    src.stop(startTime + duration + 0.01);
  }

  function scheduleAmbientStep() {
    if (!_musicWanted || !_ctx || _ctx.state !== "running") {
      return;
    }

    var stepIndex = _musicStep % MELODY_PATTERN.length;
    var noteIdx = MELODY_PATTERN[stepIndex];
    _musicStep += 1;

    var now = _ctx.currentTime;
    var dest = _musicMasterGain || _ctx.destination;

    // Gentle low root/fifth drone every 4 steps
    if (stepIndex % 4 === 0) {
      var droneFreq = stepIndex === 8 ? PENTATONIC_NOTES[3] * 0.5 : PENTATONIC_NOTES[0] * 0.5;
      playTone(_ctx, {
        startTime: now,
        duration: 2.2,
        freq: droneFreq,
        type: "sine",
        gain: 0.02,
        attack: 0.18,
        destination: dest
      });
    }

    if (noteIdx < 0 || noteIdx >= PENTATONIC_NOTES.length) {
      return;
    }

    var freq = PENTATONIC_NOTES[noteIdx];
    // Soft triangle body + faint sine overtone, keeping total output gentle around 0.035
    playTone(_ctx, {
      startTime: now,
      duration: 1.35,
      freq: freq,
      type: "triangle",
      gain: 0.026,
      attack: 0.06,
      destination: dest
    });
    playTone(_ctx, {
      startTime: now + 0.01,
      duration: 1.15,
      freq: freq,
      type: "sine",
      gain: 0.015,
      attack: 0.08,
      destination: dest
    });
  }

  function startMusicLoop() {
    var ctx = ensureAudioContext();
    if (!ctx) {
      return false;
    }

    if (!_musicMasterGain) {
      _musicMasterGain = ctx.createGain();
      _musicMasterGain.gain.setValueAtTime(1.0, ctx.currentTime);
      _musicMasterGain.connect(ctx.destination);
    } else {
      _musicMasterGain.gain.cancelScheduledValues(ctx.currentTime);
      _musicMasterGain.gain.setValueAtTime(1.0, ctx.currentTime);
    }

    if (_musicTimer) {
      clearInterval(_musicTimer);
      _musicTimer = null;
    }

    _musicStep = 0;
    if (ctx.state === "running") {
      scheduleAmbientStep();
    }
    _musicTimer = setInterval(scheduleAmbientStep, 700);
    return true;
  }

  function stopMusicLoop() {
    if (_musicTimer) {
      clearInterval(_musicTimer);
      _musicTimer = null;
    }
    if (_ctx && _musicMasterGain) {
      try {
        var now = _ctx.currentTime;
        _musicMasterGain.gain.cancelScheduledValues(now);
        _musicMasterGain.gain.setValueAtTime(_musicMasterGain.gain.value || 1.0, now);
        _musicMasterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      } catch (err) {
        // Ignore ramp errors
      }
    }
  }

  // Bind settings listener eagerly so settings toggles always sync even before explicit init()
  bindSettingsEvents();

  KW.audio = {
    /**
     * Initialize speech voice detection, lazy Web Audio unlock listeners, and settings sync.
     */
    init: function () {
      bindVoicesListener();
      bindGestureUnlockListeners();
      bindSettingsEvents();

      if (!_initialized) {
        _initialized = true;
        if (isMusicSettingEnabled()) {
          KW.audio.toggleMusic(true);
        }
      }
      return true;
    },

    /**
     * Return true if a Korean (ko / ko-KR) speech synthesis voice is available.
     */
    isKoreanVoiceAvailable: function () {
      if (!_koreanVoice) {
        selectKoreanVoice();
      }
      return Boolean(_koreanVoice);
    },

    /**
     * Speak Korean text using Web Speech API when audio is enabled (or opts.force is true).
     */
    speakKorean: function (text, opts) {
      var options = opts && typeof opts === "object" ? opts : {};
      if (!options.force && !isAudioEnabled()) {
        return false;
      }
      if (text === null || text === undefined) {
        return false;
      }
      var cleanText = String(text).trim();
      if (!cleanText) {
        return false;
      }

      var synth = getSpeechSynthesis();
      if (!synth || typeof window.SpeechSynthesisUtterance !== "function") {
        return false;
      }

      try {
        if (!options.queue && typeof synth.cancel === "function") {
          synth.cancel();
        }

        var utterance = new window.SpeechSynthesisUtterance(cleanText);
        utterance.lang = "ko-KR";
        utterance.rate = typeof options.rate === "number" && isFinite(options.rate)
          ? options.rate
          : (options.rate || 0.92);
        utterance.pitch = typeof options.pitch === "number" && isFinite(options.pitch)
          ? options.pitch
          : (options.pitch || 1.0);
        if (typeof options.volume === "number" && isFinite(options.volume)) {
          utterance.volume = options.volume;
        }

        var voice = _koreanVoice || selectKoreanVoice();
        if (voice) {
          utterance.voice = voice;
        }

        if (typeof options.onend === "function") {
          utterance.onend = options.onend;
        }
        if (typeof options.onerror === "function") {
          utterance.onerror = options.onerror;
        }

        synth.speak(utterance);
        return true;
      } catch (err) {
        return false;
      }
    },

    /**
     * Synthesize clean, gentle procedural Web Audio API sound effects.
     */
    playSfx: function (type) {
      if (!isAudioEnabled()) {
        return false;
      }
      var ctx = ensureAudioContext();
      if (!ctx || ctx.state !== "running") {
        return false;
      }

      var now = ctx.currentTime;

      switch (type) {
        case "step":
          playTone(ctx, {
            startTime: now,
            duration: 0.045,
            freq: 175,
            endFreq: 95,
            type: "triangle",
            gain: 0.032,
            attack: 0.003
          });
          playNoiseTap(ctx, now, 0.03, 520, 0.015);
          return true;

        case "collect":
          // Bright ascending Korean pentatonic pluck (C5 -> E5 -> G5)
          playTone(ctx, { startTime: now, duration: 0.14, freq: 523.25, type: "triangle", gain: 0.085, attack: 0.005 });
          playTone(ctx, { startTime: now + 0.06, duration: 0.16, freq: 659.25, type: "triangle", gain: 0.085, attack: 0.005 });
          playTone(ctx, { startTime: now + 0.12, duration: 0.24, freq: 783.99, type: "sine", gain: 0.095, attack: 0.006 });
          return true;

        case "build":
          // Rich harmonic chord arpeggio (C4 -> E4 -> G4 -> A4 -> C5)
          playTone(ctx, { startTime: now, duration: 0.36, freq: 261.63, type: "triangle", gain: 0.075, attack: 0.01 });
          playTone(ctx, { startTime: now + 0.055, duration: 0.36, freq: 329.63, type: "triangle", gain: 0.075, attack: 0.01 });
          playTone(ctx, { startTime: now + 0.11, duration: 0.38, freq: 392.00, type: "triangle", gain: 0.08, attack: 0.01 });
          playTone(ctx, { startTime: now + 0.165, duration: 0.42, freq: 440.00, type: "sine", gain: 0.07, attack: 0.01 });
          playTone(ctx, { startTime: now + 0.22, duration: 0.52, freq: 523.25, type: "sine", gain: 0.09, attack: 0.012 });
          return true;

        case "unlock":
          // Sparkling celebratory fanfare
          var fanfare = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
          for (var i = 0; i < fanfare.length; i++) {
            var t = now + i * 0.075;
            var isLast = i === fanfare.length - 1;
            playTone(ctx, {
              startTime: t,
              duration: isLast ? 0.65 : 0.24,
              freq: fanfare[i],
              type: "triangle",
              gain: isLast ? 0.09 : 0.07,
              attack: 0.008
            });
            playTone(ctx, {
              startTime: t,
              duration: isLast ? 0.65 : 0.2,
              freq: fanfare[i] * 2,
              type: "sine",
              gain: 0.025,
              attack: 0.01
            });
          }
          return true;

        case "click":
          playTone(ctx, {
            startTime: now,
            duration: 0.045,
            freq: 520,
            endFreq: 330,
            type: "sine",
            gain: 0.055,
            attack: 0.003
          });
          return true;

        case "error":
          playTone(ctx, {
            startTime: now,
            duration: 0.065,
            freq: 195,
            endFreq: 155,
            type: "triangle",
            gain: 0.06,
            attack: 0.004
          });
          playTone(ctx, {
            startTime: now + 0.085,
            duration: 0.085,
            freq: 165,
            endFreq: 130,
            type: "triangle",
            gain: 0.06,
            attack: 0.004
          });
          return true;

        case "talk":
          // Warm marimba blip
          playTone(ctx, {
            startTime: now,
            duration: 0.14,
            freq: 440,
            endFreq: 523.25,
            type: "sine",
            gain: 0.07,
            attack: 0.006
          });
          playTone(ctx, {
            startTime: now,
            duration: 0.09,
            freq: 880,
            type: "triangle",
            gain: 0.022,
            attack: 0.004
          });
          return true;

        default:
          return false;
      }
    },

    /**
     * Start or stop the gentle Korean pentatonic ambient melody loop.
     */
    toggleMusic: function (enabled) {
      var shouldEnable = typeof enabled === "boolean" ? enabled : isMusicSettingEnabled();
      _musicWanted = shouldEnable;
      if (shouldEnable) {
        return startMusicLoop();
      }
      stopMusicLoop();
      return false;
    }
  };
})(window.KW = window.KW || {});
