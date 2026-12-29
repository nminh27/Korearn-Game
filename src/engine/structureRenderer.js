(function (KW) {
  "use strict";

  function drawPillLabel(ctx, x, y, koText, romText, enText, settings, accentColor, badgeText) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    var showRom = !!(settings && settings.showRomanization && romText);
    var showEn = !!(settings && settings.showEnglish && enText);

    ctx.font = "700 12px 'Noto Sans KR', 'Malgun Gothic', sans-serif";
    var wKo = ctx.measureText(koText || "").width;
    var wRom = 0;
    if (showRom) {
      ctx.font = "600 9.5px 'Outfit', sans-serif";
      wRom = ctx.measureText(romText).width;
    }
    var wEn = 0;
    if (showEn) {
      ctx.font = "600 9.5px 'Outfit', sans-serif";
      wEn = ctx.measureText(enText).width;
    }

    var boxW = Math.max(wKo, wRom, wEn) + 16;
    var lines = 1 + (showRom ? 1 : 0) + (showEn ? 1 : 0);
    var boxH = 14 + lines * 11;
    var top = y - boxH;

    // Rounded pill card
    ctx.fillStyle = "rgba(255, 252, 245, 0.92)";
    ctx.strokeStyle = accentColor || "#8d6e63";
    ctx.lineWidth = 1.4;
    roundRect(ctx, x - boxW / 2, top, boxW, boxH, 7);
    ctx.fill();
    ctx.stroke();

    if (badgeText) {
      ctx.font = "700 9px 'Noto Sans KR', sans-serif";
      var bw = ctx.measureText(badgeText).width + 10;
      ctx.fillStyle = "#2e7d32";
      roundRect(ctx, x - bw / 2, top - 13, bw, 13, 6);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillText(badgeText, x, top - 6.5);
    }

    var cy = top + 11;
    ctx.font = "700 12px 'Noto Sans KR', 'Malgun Gothic', sans-serif";
    ctx.fillStyle = "#2b2118";
    ctx.fillText(koText || "", x, cy);

    if (showRom) {
      cy += 11;
      ctx.font = "600 9.5px 'Outfit', sans-serif";
      ctx.fillStyle = "#6d5d52";
      ctx.fillText(romText, x, cy);
    }
    if (showEn) {
      cy += 11;
      ctx.font = "600 9.5px 'Outfit', sans-serif";
      ctx.fillStyle = "#2a6f75";
      ctx.fillText(enText, x, cy);
    }
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function isoBox(ctx, cx, cy, w, d, h, topCol, leftCol, rightCol) {
    var hw = w * 0.5;
    var hd = d * 0.5;
    // Top
    ctx.beginPath();
    ctx.moveTo(cx, cy - h - hd);
    ctx.lineTo(cx + hw, cy - h);
    ctx.lineTo(cx, cy - h + hd);
    ctx.lineTo(cx - hw, cy - h);
    ctx.closePath();
    ctx.fillStyle = topCol;
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.16)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Left wall
    ctx.beginPath();
    ctx.moveTo(cx - hw, cy - h);
    ctx.lineTo(cx, cy - h + hd);
    ctx.lineTo(cx, cy + hd);
    ctx.lineTo(cx - hw, cy);
    ctx.closePath();
    ctx.fillStyle = leftCol;
    ctx.fill();
    ctx.stroke();

    // Right wall
    ctx.beginPath();
    ctx.moveTo(cx + hw, cy - h);
    ctx.lineTo(cx, cy - h + hd);
    ctx.lineTo(cx, cy + hd);
    ctx.lineTo(cx + hw, cy);
    ctx.closePath();
    ctx.fillStyle = rightCol;
    ctx.fill();
    ctx.stroke();
  }

  function drawGiwaRoof(ctx, cx, cy, w, h, roofCol, trimCol) {
    var hw = w * 0.54;
    ctx.save();
    // Eave shadow/trim
    ctx.beginPath();
    ctx.moveTo(cx - hw - 3, cy + 3);
    ctx.quadraticCurveTo(cx, cy - h * 0.35, cx, cy - h);
    ctx.quadraticCurveTo(cx, cy - h * 0.35, cx + hw + 3, cy + 3);
    ctx.quadraticCurveTo(cx, cy + 9, cx - hw - 3, cy + 3);
    ctx.closePath();
    ctx.fillStyle = roofCol || "#3e4c5e";
    ctx.fill();
    ctx.strokeStyle = trimCol || "#242c37";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Ridge beam
    ctx.strokeStyle = "#d9c6a3";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - hw * 0.45, cy - h + 4);
    ctx.lineTo(cx + hw * 0.45, cy - h + 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawHanokBase(ctx, cx, cy, wallW, wallH, roofCol, wallCol, woodCol) {
    isoBox(ctx, cx, cy, wallW, wallW * 0.52, 4, "#c9bfa8", "#a89d85", "#8a7f69");
    isoBox(ctx, cx, cy - 4, wallW * 0.86, wallW * 0.45, wallH, wallCol || "#f2e7d5", "#e2d4be", "#ccbba3");

    // Wooden pillars
    ctx.fillStyle = woodCol || "#7a4d2c";
    ctx.fillRect(cx - wallW * 0.4, cy - wallH - 4, 3, wallH);
    ctx.fillRect(cx - 1.5, cy - wallH + wallW * 0.19, 3, wallH);
    ctx.fillRect(cx + wallW * 0.37, cy - wallH - 4, 3, wallH);

    // Lattice window
    ctx.fillStyle = "#fff8e7";
    ctx.fillRect(cx - wallW * 0.25, cy - wallH * 0.68, 8, 9);
    ctx.strokeStyle = "#7a4d2c";
    ctx.lineWidth = 0.9;
    ctx.strokeRect(cx - wallW * 0.25, cy - wallH * 0.68, 8, 9);

    drawGiwaRoof(ctx, cx, cy - wallH - 3, wallW + 6, 15, roofCol || "#374759", "#212b36");
  }

  function drawStallBase(ctx, cx, cy, awningCol1, awningCol2, foodType, time) {
    isoBox(ctx, cx, cy, 34, 18, 12, "#d7a976", "#a87446", "#875a33");
    // Poles
    ctx.fillStyle = "#5c3d28";
    ctx.fillRect(cx - 15, cy - 30, 2.5, 22);
    ctx.fillRect(cx + 12.5, cy - 30, 2.5, 22);

    // Striped canopy
    for (var s = -2; s <= 2; s++) {
      ctx.fillStyle = (s % 2 === 0) ? awningCol1 : awningCol2;
      ctx.beginPath();
      ctx.moveTo(cx + s * 7 - 3.5, cy - 28);
      ctx.lineTo(cx + s * 7 + 3.5, cy - 28);
      ctx.lineTo(cx + s * 8 + 4, cy - 19);
      ctx.lineTo(cx + s * 8 - 4, cy - 19);
      ctx.closePath();
      ctx.fill();
    }

    // Warm stall lantern + steam
    ctx.fillStyle = "#ffca28";
    ctx.beginPath();
    ctx.arc(cx - 11, cy - 17, 2.8, 0, Math.PI * 2);
    ctx.arc(cx + 11, cy - 17, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Food tray detail
    if (foodType === "tteokbokki") {
      ctx.fillStyle = "#e53935";
      ctx.fillRect(cx - 7, cy - 15, 14, 5);
    } else if (foodType === "gimbap") {
      ctx.fillStyle = "#263238";
      ctx.fillRect(cx - 7, cy - 15, 14, 4);
      ctx.fillStyle = "#fff";
      ctx.fillRect(cx - 5, cy - 14, 3, 2);
      ctx.fillRect(cx + 2, cy - 14, 3, 2);
    } else if (foodType === "fruit") {
      ctx.fillStyle = "#ff9800";
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 14, 3, 0, Math.PI * 2);
      ctx.arc(cx + 3, cy - 14, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e53935";
      ctx.beginPath();
      ctx.arc(cx, cy - 16, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#fff3e0";
      ctx.beginPath();
      ctx.arc(cx - 3, cy - 14, 3, 0, Math.PI * 2);
      ctx.arc(cx + 4, cy - 14, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rising steam
    var st = (time * 14) % 10;
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 2, cy - 18 - st * 0.5);
    ctx.quadraticCurveTo(cx + 2, cy - 22 - st * 0.5, cx - 1, cy - 26 - st * 0.5);
    ctx.stroke();
  }

  function drawCollectibleIcon(ctx, icon, color, time) {
    var col = color || "#d97706";
    ctx.save();
    switch (icon) {
      case "wood":
      case "pillar":
        ctx.fillStyle = "#8d5524";
        roundRect(ctx, -10, -4, 20, 7, 3);
        ctx.fill();
        ctx.fillStyle = "#c68642";
        ctx.beginPath();
        ctx.arc(8, -0.5, 3.2, 0, Math.PI * 2);
        ctx.fill();
        if (icon === "pillar") {
          ctx.fillStyle = "#a5382c";
          ctx.fillRect(-3, -12, 6, 16);
        }
        break;
      case "stone":
      case "basalt":
        ctx.fillStyle = icon === "basalt" ? "#3b4048" : "#8d99ae";
        ctx.beginPath();
        ctx.moveTo(-9, 3);
        ctx.lineTo(-6, -6);
        ctx.lineTo(3, -8);
        ctx.lineTo(9, 1);
        ctx.lineTo(3, 5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.arc(-2, -3, 2.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "water":
      case "ocean":
        ctx.fillStyle = icon === "ocean" ? "#00acc1" : "#29b6f6";
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.quadraticCurveTo(9, 0, 0, 7);
        ctx.quadraticCurveTo(-9, 0, 0, -10);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();
        ctx.arc(-2, -1, 1.8, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "clay":
      case "sand":
        ctx.fillStyle = icon === "sand" ? "#f4d58d" : "#b5651d";
        ctx.beginPath();
        ctx.moveTo(-10, 5);
        ctx.quadraticCurveTo(0, -9, 10, 5);
        ctx.closePath();
        ctx.fill();
        break;
      case "fire":
      case "sunlight":
        ctx.fillStyle = icon === "sunlight" ? "#ffd54f" : "#ff7043";
        ctx.beginPath();
        ctx.arc(0, -1, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff176";
        ctx.beginPath();
        ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "flower":
      case "canola":
      case "lotus":
        var petalCol = icon === "canola" ? "#fdd835" : (icon === "lotus" ? "#f48fb1" : "#ff80ab");
        ctx.fillStyle = petalCol;
        for (var p = 0; p < 5; p++) {
          var a = (p / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 5, -2 + Math.sin(a) * 5, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#ffe082";
        ctx.beginPath();
        ctx.arc(0, -2, 3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "herb":
      case "leaf":
      case "bamboo":
      case "pine":
        ctx.fillStyle = icon === "bamboo" ? "#43a047" : "#2e7d32";
        if (icon === "bamboo") {
          ctx.fillRect(-5, -10, 3.5, 16);
          ctx.fillRect(1.5, -8, 3.5, 14);
          ctx.strokeStyle = "#a5d6a7";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-6, -2);
          ctx.lineTo(-1, -2);
          ctx.moveTo(1, -1);
          ctx.lineTo(6, -1);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.ellipse(-3, -2, 6, 3.5, -0.5, 0, Math.PI * 2);
          ctx.ellipse(3, -4, 6, 3.5, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case "paper":
      case "scroll":
        ctx.fillStyle = "#fff8e1";
        ctx.strokeStyle = "#b08968";
        ctx.lineWidth = 1.3;
        roundRect(ctx, -8, -8, 16, 15, 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#c62828";
        if (icon === "scroll") {
          ctx.fillRect(-9, -8, 18, 2.5);
          ctx.fillRect(-9, 5, 18, 2.5);
        } else {
          ctx.fillRect(-4, -3, 8, 1.5);
          ctx.fillRect(-4, 1, 6, 1.5);
        }
        break;
      case "ink":
      case "pigment":
      case "dancheong":
        ctx.fillStyle = icon === "ink" ? "#263238" : (icon === "pigment" ? "#1e88e5" : "#d32f2f");
        roundRect(ctx, -7, -6, 14, 11, 3);
        ctx.fill();
        if (icon === "dancheong") {
          ctx.fillStyle = "#2e7d32";
          ctx.fillRect(-5, -3, 4, 4);
          ctx.fillStyle = "#fbc02d";
          ctx.fillRect(1, -3, 4, 4);
        }
        break;
      case "brush":
      case "chopsticks":
        ctx.strokeStyle = "#6d4c41";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-7, 6);
        ctx.lineTo(7, -8);
        ctx.stroke();
        if (icon === "chopsticks") {
          ctx.beginPath();
          ctx.moveTo(-3, 7);
          ctx.lineTo(10, -5);
          ctx.stroke();
        } else {
          ctx.fillStyle = "#212121";
          ctx.beginPath();
          ctx.arc(8, -9, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case "tile":
      case "window":
      case "awning":
        ctx.fillStyle = icon === "awning" ? "#ff7043" : (icon === "window" ? "#a1887f" : "#455a64");
        roundRect(ctx, -9, -6, 18, 11, 3);
        ctx.fill();
        if (icon === "window") {
          ctx.fillStyle = "#fffde7";
          ctx.fillRect(-6, -4, 5, 7);
          ctx.fillRect(1, -4, 5, 7);
        }
        break;
      case "bell":
      case "crown":
      case "gold":
      case "coin":
        ctx.fillStyle = "#ffca28";
        ctx.strokeStyle = "#b28704";
        ctx.lineWidth = 1.2;
        if (icon === "coin") {
          ctx.beginPath();
          ctx.arc(0, -1, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#fff8e1";
          ctx.fillRect(-2, -3, 4, 4);
        } else if (icon === "crown") {
          ctx.beginPath();
          ctx.moveTo(-8, 4);
          ctx.lineTo(-8, -5);
          ctx.lineTo(-3, -1);
          ctx.lineTo(0, -7);
          ctx.lineTo(3, -1);
          ctx.lineTo(8, -5);
          ctx.lineTo(8, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, -2, 7, Math.PI, 0);
          ctx.lineTo(8, 5);
          ctx.lineTo(-8, 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        break;
      case "rice":
      case "salt":
      case "dumpling":
      case "tteok":
        ctx.fillStyle = "#fffdf7";
        ctx.strokeStyle = "#d7ccc8";
        ctx.lineWidth = 1.2;
        if (icon === "tteok") {
          ctx.fillStyle = "#ff5252";
          roundRect(ctx, -9, -3, 18, 6, 3);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-6, -2, 4, 4);
          ctx.fillRect(2, -2, 4, 4);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, 8, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      case "seaweed":
      case "chili":
      case "fish":
      case "meat":
        if (icon === "chili") {
          ctx.fillStyle = "#e53935";
          ctx.beginPath();
          ctx.ellipse(0, 0, 8, 3.5, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#43a047";
          ctx.fillRect(6, -5, 3, 3);
        } else if (icon === "fish") {
          ctx.fillStyle = "#4fc3f7";
          ctx.beginPath();
          ctx.ellipse(-1, -1, 7, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(5, -1);
          ctx.lineTo(10, -5);
          ctx.lineTo(10, 3);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = icon === "meat" ? "#d84315" : "#263238";
          roundRect(ctx, -8, -5, 16, 10, 3);
          ctx.fill();
        }
        break;
      case "tea":
      case "honey":
      case "bowl":
      case "bulb":
      case "incense":
        if (icon === "bulb") {
          ctx.fillStyle = "#fff176";
          ctx.beginPath();
          ctx.arc(0, -3, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#78909c";
          ctx.fillRect(-3, 3, 6, 4);
        } else {
          ctx.fillStyle = icon === "honey" ? "#ffb300" : (icon === "tea" ? "#66bb6a" : "#8d6e63");
          ctx.beginPath();
          ctx.arc(0, -1, 7, 0, Math.PI);
          ctx.lineTo(-7, -3);
          ctx.lineTo(7, -3);
          ctx.closePath();
          ctx.fill();
        }
        break;
      case "tangerine":
        ctx.fillStyle = "#fb8c00";
        ctx.beginPath();
        ctx.arc(0, -1, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#43a047";
        ctx.beginPath();
        ctx.ellipse(2, -9, 4, 2, 0.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "shell":
      case "pearl":
      case "jade":
      case "starlight":
        if (icon === "starlight") {
          ctx.fillStyle = "#ffe082";
          ctx.beginPath();
          for (var i = 0; i < 8; i++) {
            var rad = i % 2 === 0 ? 9 : 3.5;
            var ang = (i * Math.PI) / 4 + time;
            if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = icon === "jade" ? "#26a69a" : (icon === "pearl" ? "#fff8f0" : "#ffccbc");
          ctx.strokeStyle = "#b0bec5";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(0, -1, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      case "wind":
      case "cloud":
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-4, 0, 5, 0, Math.PI * 2);
        ctx.arc(2, -2, 6, 0, Math.PI * 2);
        ctx.arc(6, 1, 4.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "coral":
      case "fan":
      case "silk":
        ctx.fillStyle = icon === "coral" ? "#ff7043" : (icon === "fan" ? "#ec407a" : "#ab47bc");
        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.arc(0, 5, 10, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.closePath();
        ctx.fill();
        break;
      case "rope":
      case "sail":
      case "string":
      case "compass":
      case "mirror":
      case "drum_skin":
        ctx.fillStyle = col;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, -1, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      default:
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(0, -1, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    ctx.restore();
  }

  function drawBuiltStructure(ctx, bp, time) {
    var st = bp.spriteType;
    switch (st) {
      case "well":
        isoBox(ctx, 0, 2, 22, 12, 9, "#b0bec5", "#78909c", "#546e7a");
        ctx.fillStyle = "#29b6f6";
        ctx.beginPath();
        ctx.ellipse(0, -7, 7, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#6d4c41";
        ctx.fillRect(-9, -25, 2.5, 18);
        ctx.fillRect(6.5, -25, 2.5, 18);
        drawGiwaRoof(ctx, 0, -24, 24, 9, "#455a64", "#263238");
        break;

      case "bridge_arch":
      case "royal_bridge":
      case "sky_bridge":
        var bCol = st === "sky_bridge" ? "#80deea" : (st === "royal_bridge" ? "#e0d8c8" : "#a1887f");
        isoBox(ctx, 0, 3, 38, 18, 6, bCol, "#8d6e63", "#6d4c41");
        ctx.strokeStyle = st === "royal_bridge" ? "#c93b3b" : "#fff8e1";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-16, -2);
        ctx.quadraticCurveTo(0, -14, 16, -2);
        ctx.stroke();
        break;

      case "garden":
      case "canola_hill":
      case "tangerine_grove":
        isoBox(ctx, 0, 3, 34, 18, 3, st === "canola_hill" ? "#fdd835" : "#66bb6a", "#43a047", "#2e7d32");
        for (var i = -2; i <= 2; i++) {
          ctx.fillStyle = st === "tangerine_grove" ? "#fb8c00" : (st === "canola_hill" ? "#fff176" : "#ff80ab");
          ctx.beginPath();
          ctx.arc(i * 6, -5 + Math.abs(i) * 1.5, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;

      case "bamboo_grove":
      case "pine_garden":
        isoBox(ctx, 0, 3, 32, 17, 3, "#558b2f", "#33691e", "#1b5e20");
        for (var b = -2; b <= 2; b++) {
          ctx.fillStyle = st === "bamboo_grove" ? "#66bb6a" : "#2e7d32";
          ctx.fillRect(b * 6 - 1.5, -28 + Math.abs(b) * 2, 3, 25);
          if (st === "pine_garden") {
            ctx.beginPath();
            ctx.arc(b * 6, -28 + Math.abs(b) * 2, 6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;

      case "lantern_post":
      case "lantern_arch":
        ctx.fillStyle = "#5d4037";
        ctx.fillRect(-13, -32, 3.5, 32);
        ctx.fillRect(9.5, -32, 3.5, 32);
        if (st === "lantern_arch") {
          ctx.fillStyle = "#b71c1c";
          ctx.fillRect(-16, -34, 32, 5);
        } else {
          ctx.fillRect(-15, -32, 12, 3);
        }
        var lg = 0.7 + 0.3 * Math.sin(time * 3);
        ctx.fillStyle = "rgba(255, 193, 7, " + (0.35 * lg) + ")";
        ctx.beginPath();
        ctx.arc(0, -25, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffca28";
        ctx.beginPath();
        ctx.ellipse(-6, -25, 4, 5.5, 0, 0, Math.PI * 2);
        ctx.ellipse(6, -25, 4, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        break;

      case "pavilion":
      case "lotus_pavilion":
        drawHanokBase(ctx, 0, 3, 30, 14, st === "lotus_pavilion" ? "#1e6b6b" : "#37474f", "#f5ebd6", "#9e362c");
        break;

      case "school":
      case "teahouse":
      case "teahouse_night":
      case "library":
        drawHanokBase(
          ctx,
          0,
          3,
          38,
          16,
          st === "library" ? "#2c4c63" : (st === "teahouse_night" ? "#4527a0" : "#3b4754"),
          "#faf0dc",
          st === "library" ? "#9c2b2b" : "#6d4c41"
        );
        break;

      case "kiln":
        isoBox(ctx, 0, 3, 30, 16, 14, "#b86b43", "#9c5432", "#7d4024");
        ctx.fillStyle = "#ff7043";
        ctx.beginPath();
        ctx.arc(-5, -3, 5, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#5d4037";
        ctx.fillRect(4, -26, 6, 14);
        break;

      case "bell_tower":
        drawHanokBase(ctx, 0, 4, 34, 18, "#455a64", "#d7ccc8", "#8d4925");
        ctx.fillStyle = "#ffd54f";
        ctx.beginPath();
        ctx.arc(0, -14, 6, Math.PI, 0);
        ctx.lineTo(7, -6);
        ctx.lineTo(-7, -6);
        ctx.closePath();
        ctx.fill();
        break;

      case "hanok_house":
      case "throne_hall":
        var isThrone = st === "throne_hall";
        drawHanokBase(ctx, 0, 4, isThrone ? 46 : 42, isThrone ? 22 : 18, isThrone ? "#1b4d4f" : "#374759", isThrone ? "#fff3e0" : "#f4ead5", isThrone ? "#b71c1c" : "#6d4c41");
        if (isThrone) {
          drawGiwaRoof(ctx, 0, -34, 34, 13, "#1b4d4f", "#0e2f30");
        }
        break;

      case "village_gate":
      case "harbor_gate":
      case "phoenix_gate":
        var gateWood = st === "phoenix_gate" ? "#b71c1c" : (st === "harbor_gate" ? "#1e88e5" : "#6d4c41");
        ctx.fillStyle = gateWood;
        ctx.fillRect(-16, -28, 5, 28);
        ctx.fillRect(11, -28, 5, 28);
        drawGiwaRoof(ctx, 0, -25, 42, 14, st === "phoenix_gate" ? "#1b5e57" : "#37474f", "#212121");
        break;

      case "stall_gimbap":
        drawStallBase(ctx, 0, 2, "#263238", "#fff8e1", "gimbap", time);
        break;
      case "stall_tteokbokki":
        drawStallBase(ctx, 0, 2, "#e53935", "#fff8e1", "tteokbokki", time);
        break;
      case "stall_mandu":
        drawStallBase(ctx, 0, 2, "#fb8c00", "#fff3e0", "mandu", time);
        break;
      case "stall_eomuk":
        drawStallBase(ctx, 0, 2, "#1e88e5", "#e3f2fd", "eomuk", time);
        break;
      case "stall_hotteok":
        drawStallBase(ctx, 0, 2, "#f9a825", "#fffde7", "hotteok", time);
        break;
      case "stall_fruit":
        drawStallBase(ctx, 0, 2, "#43a047", "#fff9c4", "fruit", time);
        break;

      case "dining_plaza":
        isoBox(ctx, 0, 3, 40, 20, 4, "#8d8499", "#6b6375", "#524c5c");
        isoBox(ctx, -9, -1, 10, 6, 5, "#ffb74d", "#a16e3a", "#7a5128");
        isoBox(ctx, 9, -1, 10, 6, 5, "#ffb74d", "#a16e3a", "#7a5128");
        break;

      case "busking_stage":
      case "music_hall":
        isoBox(ctx, 0, 3, 42, 21, 7, st === "music_hall" ? "#c93b3b" : "#5e35b1", "#3949ab", "#283593");
        ctx.fillStyle = "#ffca28";
        ctx.fillRect(-15, -26, 2.5, 20);
        ctx.fillRect(12.5, -26, 2.5, 20);
        ctx.fillStyle = "#ffd54f";
        ctx.fillRect(-15, -28, 30, 4);
        break;

      case "market_sign":
        ctx.fillStyle = "#311b92";
        roundRect(ctx, -18, -34, 36, 18, 5);
        ctx.fill();
        ctx.strokeStyle = "#ff4081";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#ffeb3b";
        ctx.font = "700 10px 'Noto Sans KR', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("야시장", 0, -22);
        ctx.fillStyle = "#455a64";
        ctx.fillRect(-2, -16, 4, 16);
        break;

      case "dolhareubang":
        ctx.fillStyle = "#454b54";
        isoBox(ctx, 0, 3, 18, 10, 4, "#606770", "#454b54", "#32373e");
        ctx.fillStyle = "#4a5058";
        roundRect(ctx, -7, -26, 14, 24, 6);
        ctx.fill();
        ctx.fillStyle = "#32373e";
        roundRect(ctx, -9, -28, 18, 6, 3);
        ctx.fill();
        ctx.fillStyle = "#cfd8dc";
        ctx.beginPath();
        ctx.arc(-2.5, -18, 1.5, 0, Math.PI * 2);
        ctx.arc(2.5, -18, 1.5, 0, Math.PI * 2);
        ctx.fill();
        break;

      case "sand_castle":
        isoBox(ctx, 0, 3, 30, 15, 11, "#ffe082", "#e6c367", "#c4a34d");
        ctx.fillStyle = "#ffd54f";
        ctx.fillRect(-10, -18, 6, 10);
        ctx.fillRect(4, -18, 6, 10);
        ctx.fillStyle = "#ff7043";
        ctx.beginPath();
        ctx.moveTo(-7, -23);
        ctx.lineTo(-10, -18);
        ctx.lineTo(-4, -18);
        ctx.fill();
        break;

      case "observatory":
      case "royal_observatory":
        isoBox(ctx, 0, 3, 28, 14, 16, "#b0bec5", "#90a4ae", "#607d8b");
        ctx.fillStyle = st === "royal_observatory" ? "#ffb300" : "#29b6f6";
        ctx.beginPath();
        ctx.arc(0, -14, 10, Math.PI, 0);
        ctx.fill();
        break;

      case "windmill":
        isoBox(ctx, 0, 3, 22, 12, 22, "#fff8e1", "#e0d6c3", "#bfb39b");
        drawGiwaRoof(ctx, 0, -20, 22, 9, "#e53935", "#b71c1c");
        ctx.save();
        ctx.translate(0, -16);
        ctx.rotate(time * 1.4);
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        for (var bIdx = 0; bIdx < 4; bIdx++) {
          ctx.rotate(Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -16);
          ctx.stroke();
        }
        ctx.restore();
        break;

      case "sailboat":
        var bob = Math.sin(time * 2) * 2;
        ctx.fillStyle = "#8d6e63";
        ctx.beginPath();
        ctx.moveTo(-16, -2 + bob);
        ctx.lineTo(16, -2 + bob);
        ctx.lineTo(10, 6 + bob);
        ctx.lineTo(-10, 6 + bob);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(0, -28 + bob);
        ctx.lineTo(12, -5 + bob);
        ctx.lineTo(0, -5 + bob);
        ctx.closePath();
        ctx.fill();
        break;

      case "waterfall":
      case "basalt_wall":
        isoBox(ctx, 0, 3, 30, 15, 18, "#606770", "#454b54", "#31363d");
        if (st === "waterfall") {
          ctx.fillStyle = "#4fc3f7";
          ctx.fillRect(-6, -16, 12, 19);
        }
        break;

      case "haenyeo_hut":
        drawHanokBase(ctx, 0, 3, 32, 14, "#d4a359", "#5c616b", "#4e342e");
        break;

      case "lighthouse":
        isoBox(ctx, 0, 3, 20, 10, 28, "#ffffff", "#e53935", "#b71c1c");
        ctx.fillStyle = "#fff176";
        ctx.beginPath();
        ctx.arc(0, -29, 5, 0, Math.PI * 2);
        ctx.fill();
        break;

      case "corridor":
        drawHanokBase(ctx, 0, 3, 44, 12, "#1f5a5c", "#b71c1c", "#8d2626");
        break;

      case "sundial":
        isoBox(ctx, 0, 3, 26, 14, 7, "#e0d8c8", "#bdb5a6", "#9c9486");
        ctx.fillStyle = "#ffd54f";
        ctx.beginPath();
        ctx.arc(0, -8, 8, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = "#5d4037";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(5, -14);
        ctx.stroke();
        break;

      case "royal_drum":
        ctx.fillStyle = "#8d2626";
        ctx.fillRect(-10, -14, 4, 14);
        ctx.fillRect(6, -14, 4, 14);
        ctx.fillStyle = "#c62828";
        ctx.beginPath();
        ctx.ellipse(0, -18, 12, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff8e1";
        ctx.beginPath();
        ctx.ellipse(-4, -18, 5, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        break;

      case "peace_monument":
        isoBox(ctx, 0, 3, 30, 15, 10, "#eceff1", "#cfd8dc", "#b0bec5");
        isoBox(ctx, 0, -7, 18, 9, 20, "#ffd54f", "#f9a825", "#f57f17");
        ctx.fillStyle = "#26a69a";
        ctx.beginPath();
        ctx.arc(0, -32, 6, 0, Math.PI * 2);
        ctx.fill();
        break;

      default:
        drawHanokBase(ctx, 0, 3, 34, 15, "#37474f", "#f5ebd6", "#6d4c41");
    }
  }

  KW.structureRenderer = {
    drawCollectibleNode: function (ctx, sx, sy, itemDef, time, isTargeted, settings, zoom) {
      var z = zoom || 1;
      var bob = Math.sin(time * 2.8 + (itemDef.ko ? itemDef.ko.charCodeAt(0) : 0)) * 3;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(z, z);

      // Shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 11, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pickup halo
      ctx.strokeStyle = isTargeted ? "#ffd54f" : "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = isTargeted ? 2.5 : 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, isTargeted ? 18 : 14, isTargeted ? 9 : 7, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.translate(0, -11 + bob);
      drawCollectibleIcon(ctx, itemDef.icon, itemDef.color, time);
      ctx.restore();

      drawPillLabel(
        ctx,
        0,
        -24 + bob * 0.4,
        itemDef.ko,
        itemDef.romanization,
        itemDef.en,
        settings,
        itemDef.color || "#8d6e63",
        null
      );

      ctx.restore();
    },

    drawBlueprint: function (ctx, sx, sy, bp, isBuilt, canBuild, isTargeted, time, settings, zoom) {
      var z = zoom || 1;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(z, z);

      if (!isBuilt) {
        var pulse = 0.65 + 0.35 * Math.sin(time * 3.5);
        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.lineTo(30, 0);
        ctx.lineTo(0, 15);
        ctx.lineTo(-30, 0);
        ctx.closePath();
        ctx.fillStyle = canBuild
          ? "rgba(76, 175, 80, " + (0.28 * pulse) + ")"
          : "rgba(38, 166, 154, 0.16)";
        ctx.fill();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = canBuild ? "#2e7d32" : "#00897b";
        ctx.lineWidth = isTargeted ? 2.6 : 1.8;
        ctx.stroke();
        ctx.setLineDash([]);

        // Translucent preview ghost
        ctx.globalAlpha = 0.36;
        drawBuiltStructure(ctx, bp, time);
        ctx.globalAlpha = 1;

        drawPillLabel(
          ctx,
          0,
          -28,
          bp.ko,
          bp.romanization,
          bp.en,
          settings,
          canBuild ? "#2e7d32" : "#00796b",
          canBuild ? "짓기 가능!" : null
        );
      } else {
        drawBuiltStructure(ctx, bp, time);
        if (isTargeted) {
          drawPillLabel(ctx, 0, -40, bp.ko, bp.romanization, bp.en, settings, "#f57c00", "완성!");
        }
      }

      ctx.restore();
    },

    drawDecor: function (ctx, sx, sy, decorDef, time, zoom) {
      if (!decorDef) return;
      var z = zoom || 1;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(z, z);

      var st = decorDef.spriteType;
      if (st === "decor_lantern" || st === "decor_stone_lantern" || st === "decor_string_lamp") {
        ctx.fillStyle = st === "decor_stone_lantern" ? "#90a4ae" : "#5d4037";
        ctx.fillRect(-2, -20, 4, 20);
        ctx.fillStyle = "#ffca28";
        ctx.beginPath();
        ctx.arc(0, -21, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (st === "decor_blossom" || st === "decor_tangerine_tree" || st === "decor_royal_pine" || st === "decor_potted_bamboo") {
        ctx.fillStyle = "#6d4c41";
        ctx.fillRect(-2, -16, 4, 16);
        ctx.fillStyle = st === "decor_blossom" ? "#f48fb1" : "#43a047";
        ctx.beginPath();
        ctx.arc(0, -21, 9, 0, Math.PI * 2);
        ctx.fill();
        if (st === "decor_tangerine_tree") {
          ctx.fillStyle = "#fb8c00";
          ctx.beginPath();
          ctx.arc(-3, -20, 2, 0, Math.PI * 2);
          ctx.arc(3, -22, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (st === "decor_jar" || st === "decor_lotus_basin" || st === "decor_basalt_cairn") {
        ctx.fillStyle = st === "decor_basalt_cairn" ? "#454b54" : "#795548";
        ctx.beginPath();
        ctx.ellipse(0, -6, 7, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        if (st === "decor_lotus_basin") {
          ctx.fillStyle = "#f48fb1";
          ctx.beginPath();
          ctx.arc(0, -14, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (st === "decor_umbrella") {
        ctx.fillStyle = "#fff";
        ctx.fillRect(-1, -22, 2, 22);
        ctx.fillStyle = "#ff7043";
        ctx.beginPath();
        ctx.arc(0, -20, 11, Math.PI, 0);
        ctx.fill();
      } else if (st === "decor_canola_patch") {
        ctx.fillStyle = "#fdd835";
        ctx.beginPath();
        ctx.arc(-4, -3, 4, 0, Math.PI * 2);
        ctx.arc(4, -3, 4, 0, Math.PI * 2);
        ctx.arc(0, -6, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (st === "decor_market_banner" || st === "decor_silk_banner") {
        ctx.fillStyle = "#5d4037";
        ctx.fillRect(-2, -26, 3, 26);
        ctx.fillStyle = st === "decor_silk_banner" ? "#c62828" : "#ff8f00";
        ctx.fillRect(1, -25, 9, 13);
      } else if (st === "decor_bench") {
        isoBox(ctx, 0, 1, 20, 9, 5, "#b88652", "#8d5b32", "#6d4524");
        ctx.fillStyle = "#5d3a1e";
        ctx.fillRect(-8, -8, 16, 3);
      } else if (st === "decor_street_table") {
        isoBox(ctx, 0, 1, 18, 12, 7, "#ff7043", "#c63f17", "#8e2408");
        ctx.fillStyle = "#fff8e1";
        ctx.beginPath();
        ctx.arc(-3, -7, 2.5, 0, Math.PI * 2);
        ctx.arc(3, -7, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        isoBox(ctx, 0, 1, 18, 10, 6, "#d7a976", "#a16e3a", "#7a5128");
      }

      ctx.restore();
    },

    drawPortal: function (ctx, sx, sy, isOpen, time, isTargeted, settings, zoom) {
      var z = zoom || 1;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(z, z);

      isoBox(ctx, 0, 3, 36, 18, 4, "#cfd8dc", "#90a4ae", "#607d8b");
      // Arch pillars
      ctx.fillStyle = "#455a64";
      ctx.fillRect(-15, -36, 5, 34);
      ctx.fillRect(10, -36, 5, 34);
      drawGiwaRoof(ctx, 0, -34, 42, 13, "#263238", "#102027");

      if (isOpen) {
        var r = 10 + Math.sin(time * 4) * 1.5;
        var grad = ctx.createRadialGradient(0, -18, 2, 0, -18, r + 4);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.5, "#80deea");
        grad.addColorStop(1, "rgba(126, 87, 194, 0.2)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(0, -18, r, r * 1.35, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(80, 90, 105, 0.45)";
        ctx.beginPath();
        ctx.ellipse(0, -18, 9, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      drawPillLabel(
        ctx,
        0,
        -48,
        isOpen ? "다음 세계 문" : "세계 문 (잠김)",
        isOpen ? "Daeum Segye Mun" : "Segye Mun",
        isOpen ? "Enter Next World!" : "Complete 12/12 to open",
        settings,
        isOpen ? "#7e57c2" : "#607d8b",
        isOpen ? "열림!" : null
      );

      ctx.restore();
    },

    drawPlayer: function (ctx, sx, sy, player, time, zoom) {
      var z = zoom || 1;
      var bob = player.moving ? Math.abs(Math.sin(player.walkPhase)) * 3.5 : Math.sin(time * 2.5) * 1;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(z, z);

      // Drop shadow
      ctx.fillStyle = "rgba(0,0,0,0.24)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Legs
      var stride = player.moving ? Math.sin(player.walkPhase) * 3 : 0;
      ctx.fillStyle = "#37474f";
      ctx.fillRect(-4, -8 + stride * 0.5, 3, 8);
      ctx.fillRect(1, -8 - stride * 0.5, 3, 8);

      // Backpack satchel
      ctx.fillStyle = "#8d5524";
      roundRect(ctx, -8, -21 - bob, 16, 11, 4);
      ctx.fill();

      // Hanbok-inspired explorer tunic
      ctx.fillStyle = "#2b7a78";
      roundRect(ctx, -6, -22 - bob, 12, 14, 4);
      ctx.fill();
      ctx.fillStyle = "#ffe082";
      ctx.fillRect(-6, -15 - bob, 12, 2);

      // Head
      ctx.fillStyle = "#ffdbac";
      ctx.beginPath();
      ctx.arc(0, -28 - bob, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Hair / Cap
      ctx.fillStyle = "#2b2118";
      ctx.beginPath();
      ctx.arc(0, -30 - bob, 6.6, Math.PI, 0);
      ctx.fill();

      // Eyes oriented slightly by facing
      var ex = (player.facing === "se" || player.facing === "ne") ? 1.5 : -1.5;
      if (player.facing === "se" || player.facing === "sw") {
        ctx.fillStyle = "#212121";
        ctx.beginPath();
        ctx.arc(-2 + ex, -27.5 - bob, 1, 0, Math.PI * 2);
        ctx.arc(2 + ex, -27.5 - bob, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    },

    drawNPC: function (ctx, sx, sy, npc, time, isTargeted, settings, zoom) {
      var z = zoom || 1;
      var bob = Math.sin(time * 2 + (npc.x || 0)) * 1.2;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(z, z);

      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hanbok robe
      ctx.fillStyle = npc.outfitColor || "#3b6e8c";
      ctx.beginPath();
      ctx.moveTo(-7, 0);
      ctx.lineTo(-5, -22 - bob);
      ctx.lineTo(5, -22 - bob);
      ctx.lineTo(7, 0);
      ctx.closePath();
      ctx.fill();

      // Collar
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-3, -22 - bob, 6, 3);

      // Head
      ctx.fillStyle = "#ffdbac";
      ctx.beginPath();
      ctx.arc(0, -28 - bob, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#3e2723";
      ctx.beginPath();
      ctx.arc(0, -30 - bob, 6.2, Math.PI, 0);
      ctx.fill();

      // Speech bubble badge
      if (isTargeted) {
        drawPillLabel(ctx, 0, -40 - bob, npc.ko, npc.romanization, npc.en, settings, "#5c6bc0", "대화하기");
      } else {
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        roundRect(ctx, -9, -46 - bob, 18, 11, 5);
        ctx.fill();
        ctx.fillStyle = "#5c6bc0";
        ctx.font = "700 9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("...", 0, -38 - bob);
      }

      ctx.restore();
    }
  };
})(window.KW = window.KW || {});
