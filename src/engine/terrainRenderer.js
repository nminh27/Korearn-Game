(function (KW) {
  "use strict";

  var _particles = [];
  var _particleWorldId = null;

  function hash2D(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function shadeHex(hex, amount) {
    if (!hex || hex.charAt(0) !== "#" || (hex.length !== 7 && hex.length !== 4)) {
      return hex || "#777777";
    }
    var full = hex;
    if (hex.length === 4) {
      full = "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    var r = parseInt(full.slice(1, 3), 16);
    var g = parseInt(full.slice(3, 5), 16);
    var b = parseInt(full.slice(5, 7), 16);
    r = Math.max(0, Math.min(255, Math.round(r + amount)));
    g = Math.max(0, Math.min(255, Math.round(g + amount)));
    b = Math.max(0, Math.min(255, Math.round(b + amount)));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function drawIsoDiamondPath(ctx, sx, sy, hw, hh) {
    ctx.beginPath();
    ctx.moveTo(sx, sy - hh);
    ctx.lineTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx - hw, sy);
    ctx.closePath();
  }

  function drawTileSkirt(ctx, sx, sy, hw, hh, depth, leftCol, rightCol) {
    ctx.beginPath();
    ctx.moveTo(sx - hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + depth);
    ctx.lineTo(sx - hw, sy + depth);
    ctx.closePath();
    ctx.fillStyle = leftCol;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + depth);
    ctx.lineTo(sx + hw, sy + depth);
    ctx.closePath();
    ctx.fillStyle = rightCol;
    ctx.fill();
  }

  function drawWorldTree(ctx, sx, sy, tx, ty, world, time, zoom) {
    var seed = hash2D(tx, ty);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(zoom, zoom);

    // Shadow
    ctx.fillStyle = "rgba(25, 22, 18, 0.2)";
    ctx.beginPath();
    ctx.ellipse(2, 2, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    var wid = world ? world.id : "world1";
    var sway = Math.sin(time * 1.4 + seed * 6.28) * 1.5;

    if (wid === "world2") {
      // Night market festive lantern post + ornamental shrub
      ctx.fillStyle = "#2d253d";
      ctx.fillRect(-3, -38, 6, 39);
      ctx.fillStyle = "#483a63";
      ctx.fillRect(-10, -38, 20, 3);
      // Hanging warm glowing lantern
      var glow = 0.72 + Math.sin(time * 3 + seed * 5) * 0.2;
      ctx.fillStyle = "rgba(255, 166, 70, " + (glow * 0.28) + ")";
      ctx.beginPath();
      ctx.arc(8 + sway * 0.5, -26, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ff8533";
      ctx.beginPath();
      ctx.ellipse(8 + sway * 0.5, -26, 5.5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe599";
      ctx.beginPath();
      ctx.ellipse(8 + sway * 0.5, -26, 2.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Potted dark pine bush at base
      ctx.fillStyle = "#274e3f";
      ctx.beginPath();
      ctx.arc(-6, -7, 8, 0, Math.PI * 2);
      ctx.arc(2, -9, 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (wid === "world3") {
      // Jeju coastal palm / tangerine tree
      ctx.strokeStyle = "#7a5838";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(3, -18, sway * 0.8, -32);
      ctx.stroke();

      if (seed > 0.45) {
        // Lush leafy crown + bright tangerines
        ctx.fillStyle = "#2f7d44";
        ctx.beginPath();
        ctx.arc(sway, -34, 14, 0, Math.PI * 2);
        ctx.arc(-8 + sway, -29, 10, 0, Math.PI * 2);
        ctx.arc(9 + sway, -29, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#48a65a";
        ctx.beginPath();
        ctx.arc(-2 + sway, -38, 10, 0, Math.PI * 2);
        ctx.fill();
        // Little orange tangerines
        ctx.fillStyle = "#ff8c1a";
        ctx.beginPath();
        ctx.arc(-5 + sway, -30, 2.5, 0, Math.PI * 2);
        ctx.arc(6 + sway, -33, 2.5, 0, Math.PI * 2);
        ctx.arc(1 + sway, -25, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Coastal palm fronds
        ctx.strokeStyle = "#3c9a4d";
        ctx.lineWidth = 3.5;
        for (var a = 0; a < 5; a++) {
          var ang = -Math.PI + (a / 4) * Math.PI * 1.4;
          ctx.beginPath();
          ctx.moveTo(sway, -32);
          ctx.quadraticCurveTo(
            sway + Math.cos(ang) * 10,
            -38,
            sway + Math.cos(ang) * 17,
            -27 + Math.sin(ang) * 5
          );
          ctx.stroke();
        }
      }
    } else if (wid === "world4") {
      // Royal Palace sculpted Korean pine (소나무)
      ctx.strokeStyle = "#5c3b28";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-5, -15, 2, -30);
      ctx.stroke();

      ctx.fillStyle = "#26593a";
      ctx.beginPath();
      ctx.ellipse(-6 + sway * 0.4, -26, 12, 6.5, -0.15, 0, Math.PI * 2);
      ctx.ellipse(8 + sway * 0.4, -29, 11, 6, 0.1, 0, Math.PI * 2);
      ctx.ellipse(1 + sway * 0.5, -36, 13, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#38784e";
      ctx.beginPath();
      ctx.ellipse(1 + sway * 0.5, -38, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // World 1 Hanok Village: Cherry blossom & warm green pine mix
      ctx.fillStyle = "#6e472b";
      ctx.fillRect(-3, -25, 6, 26);

      var isBlossom = seed > 0.45;
      ctx.fillStyle = isBlossom ? "#f49ac1" : "#4b8b49";
      ctx.beginPath();
      ctx.arc(sway * 0.6, -33, 14, 0, Math.PI * 2);
      ctx.arc(-10 + sway * 0.5, -27, 10, 0, Math.PI * 2);
      ctx.arc(10 + sway * 0.5, -27, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isBlossom ? "#ffc8df" : "#67ad5b";
      ctx.beginPath();
      ctx.arc(-3 + sway * 0.6, -36, 9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function ensureParticles(world, w, h) {
    if (!world) {
      return;
    }
    if (_particleWorldId !== world.id || _particles.length === 0) {
      _particleWorldId = world.id;
      _particles = [];
      for (var i = 0; i < 32; i++) {
        _particles.push({
          x: Math.random() * (w || 1200),
          y: Math.random() * (h || 800),
          vx: (Math.random() - 0.5) * 18,
          vy: 12 + Math.random() * 18,
          size: 2.5 + Math.random() * 3.5,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  }

  KW.terrainRenderer = {
    renderBackground: function (ctx, w, h, world, time) {
      var top = (world && world.theme && world.theme.skyTop) || "#fdf3dc";
      var bot = (world && world.theme && world.theme.skyBottom) || "#f2d8b3";
      var grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, top);
      grad.addColorStop(1, bot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Atmospheric sun/moon glow
      ctx.save();
      if (world && world.id === "world2") {
        // Stars & warm crescent moon glow for Night Market
        for (var i = 0; i < 34; i++) {
          var sx = hash2D(i, 1.3) * w;
          var sy = hash2D(i, 4.7) * (h * 0.55);
          var tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.4 + i));
          ctx.fillStyle = "rgba(255, 244, 210, " + (tw * 0.6) + ")";
          ctx.beginPath();
          ctx.arc(sx, sy, 1.2 + (i % 2) * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
        var moonGrad = ctx.createRadialGradient(w * 0.85, h * 0.14, 6, w * 0.85, h * 0.14, 95);
        moonGrad.addColorStop(0, "rgba(255, 238, 175, 0.55)");
        moonGrad.addColorStop(1, "rgba(255, 238, 175, 0)");
        ctx.fillStyle = moonGrad;
        ctx.fillRect(0, 0, w, h);
      } else {
        var sunGrad = ctx.createRadialGradient(w * 0.16, h * 0.12, 10, w * 0.16, h * 0.12, 160);
        sunGrad.addColorStop(0, "rgba(255, 252, 230, 0.62)");
        sunGrad.addColorStop(1, "rgba(255, 252, 230, 0)");
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
    },

    renderTile: function (ctx, sx, sy, tileChar, tx, ty, world, time, highlight, zoom) {
      var z = zoom || 1;
      var hw = (KW.iso.TILE_W * 0.5) * z;
      var hh = (KW.iso.TILE_H * 0.5) * z;
      var pal = (world && world.theme && world.theme.palette) || {
        grassA: "#8cc070",
        grassB: "#7fb363",
        pathA: "#d9be94",
        pathB: "#cbb085",
        waterA: "#4ba3c3",
        waterB: "#3d92b2",
        bridge: "#a97449",
        plazaA: "#e5d4b7",
        plazaB: "#d8c5a5",
        wallDark: "#5b4332",
        wallLight: "#8c694f"
      };

      var checker = (tx + ty) % 2 === 0;
      var isWater = tileChar === "w";
      var yOffset = isWater ? 3 * z : 0;

      // Draw outer earth skirt along map edges or next to water
      var mapSize = (world && world.mapSize) || 24;
      var southTile = KW.iso.getTile(world, tx, ty + 1);
      var eastTile = KW.iso.getTile(world, tx + 1, ty);
      if (!isWater && (tx === mapSize - 1 || ty === mapSize - 1 || southTile === "w" || eastTile === "w")) {
        drawTileSkirt(ctx, sx, sy, hw, hh, 8 * z, pal.wallLight, pal.wallDark);
      } else if (isWater && (tx === mapSize - 1 || ty === mapSize - 1)) {
        drawTileSkirt(ctx, sx, sy + yOffset, hw, hh, 5 * z, shadeHex(pal.waterB, -18), shadeHex(pal.waterB, -34));
      }

      var fill = checker ? pal.grassA : pal.grassB;
      if (tileChar === "p") {
        fill = checker ? pal.pathA : pal.pathB;
      } else if (tileChar === "s") {
        fill = checker ? pal.plazaA : pal.plazaB;
      } else if (tileChar === "w") {
        fill = checker ? pal.waterA : pal.waterB;
      } else if (tileChar === "b") {
        // Draw water underneath bridge first
        drawIsoDiamondPath(ctx, sx, sy + 3 * z, hw, hh);
        ctx.fillStyle = pal.waterB;
        ctx.fill();
        fill = pal.bridge;
      }

      drawIsoDiamondPath(ctx, sx, sy + yOffset, hw, hh);
      ctx.fillStyle = fill;
      ctx.fill();

      ctx.strokeStyle = isWater ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.065)";
      ctx.lineWidth = Math.max(0.75, 1 * z);
      ctx.stroke();

      // Surface micro-details
      var seed = hash2D(tx, ty);
      if (tileChar === "w") {
        var wave = Math.sin(time * 2.2 + tx * 0.7 + ty * 0.5) * 4 * z;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
        ctx.lineWidth = 1.2 * z;
        ctx.beginPath();
        ctx.moveTo(sx - 10 * z + wave * 0.3, sy + yOffset - 2 * z);
        ctx.lineTo(sx + 6 * z + wave * 0.3, sy + yOffset - 2 * z);
        ctx.stroke();
      } else if (tileChar === "b") {
        ctx.strokeStyle = shadeHex(pal.bridge, -28);
        ctx.lineWidth = 1.2 * z;
        for (var p = -2; p <= 2; p++) {
          ctx.beginPath();
          ctx.moveTo(sx + p * 7 * z - 6 * z, sy - 4 * z + p * 2 * z);
          ctx.lineTo(sx + p * 7 * z + 6 * z, sy + 4 * z + p * 2 * z);
          ctx.stroke();
        }
      } else if (tileChar === "." && seed > 0.65) {
        ctx.fillStyle = shadeHex(fill, -18);
        ctx.beginPath();
        ctx.arc(sx + (seed - 0.8) * 14 * z, sy + 2 * z, 1.5 * z, 0, Math.PI * 2);
        ctx.fill();
      } else if (tileChar === "s") {
        ctx.strokeStyle = "rgba(255,255,255,0.18)";
        ctx.lineWidth = 0.8 * z;
        drawIsoDiamondPath(ctx, sx, sy, hw * 0.72, hh * 0.72);
        ctx.stroke();
      }

      if (highlight) {
        drawIsoDiamondPath(ctx, sx, sy + yOffset, hw * 0.96, hh * 0.96);
        if (highlight === "hover") {
          ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
          ctx.fill();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
          ctx.lineWidth = 1.6 * z;
          ctx.stroke();
        } else if (highlight === "target") {
          ctx.fillStyle = "rgba(255, 213, 79, 0.25)";
          ctx.fill();
          ctx.strokeStyle = "#ffca28";
          ctx.lineWidth = 2.2 * z;
          ctx.stroke();
        } else if (highlight === "decor_valid") {
          ctx.fillStyle = "rgba(76, 175, 80, 0.28)";
          ctx.fill();
          ctx.strokeStyle = "#66bb6a";
          ctx.lineWidth = 2 * z;
          ctx.stroke();
        } else if (highlight === "decor_invalid") {
          ctx.fillStyle = "rgba(239, 83, 80, 0.28)";
          ctx.fill();
          ctx.strokeStyle = "#ef5350";
          ctx.lineWidth = 2 * z;
          ctx.stroke();
        }
      }

      if (tileChar === "t") {
        drawWorldTree(ctx, sx, sy, tx, ty, world, time, z);
      }
    },

    renderAmbientParticles: function (ctx, w, h, world, time, dt) {
      ensureParticles(world, w, h);
      var kind = (world && world.theme && world.theme.ambientParticle) || "petals";
      var step = Math.min(dt || 0.016, 0.05);

      ctx.save();
      for (var i = 0; i < _particles.length; i++) {
        var pt = _particles[i];
        if (kind === "lanterns") {
          pt.y -= pt.vy * 0.55 * step;
          pt.x += Math.sin(time * 0.9 + pt.phase) * 14 * step;
          if (pt.y < -20) {
            pt.y = h + 20;
            pt.x = Math.random() * w;
          }
          var alpha = 0.4 + 0.35 * Math.sin(time * 2 + pt.phase);
          ctx.fillStyle = "rgba(255, 196, 92, " + alpha + ")";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === "breeze") {
          pt.x += (28 + pt.vx * 0.5) * step;
          pt.y += Math.sin(time * 1.4 + pt.phase) * 10 * step;
          if (pt.x > w + 20) {
            pt.x = -20;
            pt.y = Math.random() * h;
          }
          ctx.fillStyle = "rgba(255, 250, 220, 0.5)";
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.y, pt.size * 1.3, pt.size * 0.6, 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === "sparkles") {
          pt.y -= pt.vy * 0.35 * step;
          pt.x += Math.cos(time * 1.1 + pt.phase) * 10 * step;
          if (pt.y < -20) {
            pt.y = h + 20;
            pt.x = Math.random() * w;
          }
          var spAlpha = 0.25 + 0.55 * Math.abs(Math.sin(time * 2.5 + pt.phase));
          ctx.fillStyle = "rgba(255, 226, 128, " + spAlpha + ")";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Petals
          pt.y += pt.vy * step;
          pt.x += (12 + Math.sin(time + pt.phase) * 16) * step;
          if (pt.y > h + 20) {
            pt.y = -20;
            pt.x = Math.random() * w;
          }
          if (pt.x > w + 20) {
            pt.x = -20;
          }
          ctx.fillStyle = "rgba(255, 196, 218, 0.72)";
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.y, pt.size * 1.1, pt.size * 0.65, time + pt.phase, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  };
})(window.KW = window.KW || {});
