(function (KW) {
  "use strict";

  KW.VERSION = "1.0.0";
  KW.WORLDS = Array.isArray(KW.WORLDS) ? KW.WORLDS : [];
  KW.WORLD_MAP = KW.WORLD_MAP && typeof KW.WORLD_MAP === "object" ? KW.WORLD_MAP : {};
  KW.ui = KW.ui && typeof KW.ui === "object" ? KW.ui : {};
  if (typeof KW.HANGUL_GUIDE === "undefined") {
    KW.HANGUL_GUIDE = null;
  }

  // Lightweight pub/sub event bus with error isolation per listener.
  var _listeners = Object.create(null);

  KW.events = {
    /**
     * Subscribe to an event name. Returns an unsubscribe function.
     */
    on: function (ev, fn) {
      if (typeof ev !== "string" || !ev || typeof fn !== "function") {
        return function () {};
      }
      if (!_listeners[ev]) {
        _listeners[ev] = [];
      }
      if (_listeners[ev].indexOf(fn) === -1) {
        _listeners[ev].push(fn);
      }
      return function () {
        KW.events.off(ev, fn);
      };
    },

    /**
     * Unsubscribe a listener from an event name (or clear all listeners if fn omitted).
     */
    off: function (ev, fn) {
      if (typeof ev !== "string" || !_listeners[ev]) {
        return;
      }
      if (typeof fn !== "function") {
        delete _listeners[ev];
        return;
      }
      var list = _listeners[ev];
      for (var i = list.length - 1; i >= 0; i--) {
        if (list[i] === fn) {
          list.splice(i, 1);
        }
      }
      if (list.length === 0) {
        delete _listeners[ev];
      }
    },

    /**
     * Emit an event synchronously to a snapshot of registered listeners.
     */
    emit: function (ev, data) {
      if (typeof ev !== "string" || !_listeners[ev]) {
        return;
      }
      var snapshot = _listeners[ev].slice();
      for (var i = 0; i < snapshot.length; i++) {
        try {
          snapshot[i](data);
        } catch (err) {
          if (typeof console !== "undefined" && typeof console.error === "function") {
            console.error("[KW.events] Listener error for '" + ev + "':", err);
          }
        }
      }
    }
  };

  /**
   * Register a world definition and keep KW.WORLDS sorted by worldDef.order.
   */
  KW.registerWorld = function (worldDef) {
    if (!worldDef || typeof worldDef !== "object" || !worldDef.id) {
      if (typeof console !== "undefined" && typeof console.warn === "function") {
        console.warn("[KW.registerWorld] Invalid world definition ignored.");
      }
      return null;
    }

    KW.WORLD_MAP[worldDef.id] = worldDef;

    var replaced = false;
    for (var i = 0; i < KW.WORLDS.length; i++) {
      if (KW.WORLDS[i] && KW.WORLDS[i].id === worldDef.id) {
        KW.WORLDS[i] = worldDef;
        replaced = true;
        break;
      }
    }
    if (!replaced) {
      KW.WORLDS.push(worldDef);
    }

    KW.WORLDS.sort(function (a, b) {
      return (Number(a.order) || 0) - (Number(b.order) || 0);
    });

    KW.events.emit("world:registered", {
      worldId: worldDef.id,
      world: worldDef
    });

    return worldDef;
  };

  var _uidCounter = 0;

  KW.utils = {
    /**
     * Clamp val into [min, max].
     */
    clamp: function (val, min, max) {
      if (min > max) {
        var tmp = min;
        min = max;
        max = tmp;
      }
      if (typeof val !== "number" || isNaN(val)) {
        return min;
      }
      if (val < min) return min;
      if (val > max) return max;
      return val;
    },

    /**
     * Linear interpolation between a and b by factor t.
     */
    lerp: function (a, b, t) {
      return a + (b - a) * t;
    },

    /**
     * Euclidean distance between (x1, y1) and (x2, y2), or two {x, y} objects.
     */
    dist: function (x1, y1, x2, y2) {
      if (x1 && typeof x1 === "object" && y1 && typeof y1 === "object") {
        var dxObj = (Number(y1.x) || 0) - (Number(x1.x) || 0);
        var dyObj = (Number(y1.y) || 0) - (Number(x1.y) || 0);
        return Math.sqrt(dxObj * dxObj + dyObj * dyObj);
      }
      var dx = (Number(x2) || 0) - (Number(x1) || 0);
      var dy = (Number(y2) || 0) - (Number(y1) || 0);
      return Math.sqrt(dx * dx + dy * dy);
    },

    /**
     * Generate a short unique string identifier.
     */
    uid: function (prefix) {
      _uidCounter += 1;
      var p = prefix ? String(prefix) + "_" : "id_";
      var timePart = Date.now().toString(36);
      var seqPart = _uidCounter.toString(36);
      var randPart = Math.random().toString(36).slice(2, 6);
      return p + timePart + "_" + seqPart + "_" + randPart;
    },

    /**
     * Escape HTML special characters for safe DOM insertion.
     */
    escapeHtml: function (str) {
      if (str === null || str === undefined) {
        return "";
      }
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }
  };
})(window.KW = window.KW || {});
