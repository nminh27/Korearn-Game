(function (KW) {
  "use strict";

  KW.registerWorld({
    id: "world1",
    order: 1,
    nameKo: "한옥 마을",
    romanization: "Hanok Maeul",
    nameEn: "Hanok Village",
    subtitleEn: "Level 1 · Hangul Basics & Everyday Nouns",
    theme: {
      skyTop: "#fdf3dc",
      skyBottom: "#f2d8b3",
      ambientParticle: "petals",
      palette: {
        grassA: "#8cc070",
        grassB: "#7fb363",
        pathA: "#d9be94",
        pathB: "#cbb085",
        waterA: "#4ba3c3",
        waterB: "#3d92b2",
        bridge: "#a97449",
        plazaA: "#e5d4b7",
        plazaB: "#d8c5a5",
        accent: "#d9534f",
        wallDark: "#5b4332",
        wallLight: "#8c694f"
      }
    },
    mapSize: 24,
    startPos: { x: 11, y: 12 },
    portalPos: { x: 20, y: 3 },
    tiles: [
      "tttttttttttttttttttttttt",
      "ttt...t......t....t..ttt",
      "tt.................ssstt",
      "t....t............pssstt",
      "t..t..pppppppppppppssstt",
      "wwwww.p.....p......p..tt",
      "t...wwbwww..p....t.p..tt",
      "tt..t.p..wwwbww..t.p...t",
      "t.....p.......ww...p...t",
      "t.....p.....p..ww..pp..t",
      "t..t..p...ssss..w..p...t",
      "t.....p...ssss..w..p..tt",
      "t...ppppppssssppbppppp.t",
      "t...p.....ssss..w..ss..t",
      "t...p......p....ww.ss..t",
      "t..........p.....ww...tt",
      "tt.........p......ww...t",
      "t....t..pppppsss...ww..t",
      "t.........pppsss....wwww",
      "t...t......p..p........t",
      "tt.........p...........t",
      "t..t..............t....t",
      "ttt....t......t......ttt",
      "tttttttttttttttttttttttt"
    ],
    collectibles: {
      namu: {
        id: "namu",
        ko: "나무",
        romanization: "namu",
        en: "Wood / Tree",
        category: "Nature",
        hangulBreakdown: "나 (ㄴ n + ㅏ a) + 무 (ㅁ m + ㅜ u)",
        tip: "Means both 'tree' and 'wood'. Notice the simple Consonant + Vowel (CV) rhythm: na-mu.",
        icon: "wood",
        color: "#8b5a2b"
      },
      dol: {
        id: "dol",
        ko: "돌",
        romanization: "dol",
        en: "Stone",
        category: "Nature",
        hangulBreakdown: "돌 (ㄷ d + ㅗ o + ㄹ l)",
        tip: "A single-syllable CVC block ending in ㄹ (batchim 'l'), which gives the soft ending 'dol'.",
        icon: "stone",
        color: "#7f8c8d"
      },
      mul: {
        id: "mul",
        ko: "물",
        romanization: "mul",
        en: "Water",
        category: "Elements",
        hangulBreakdown: "물 (ㅁ m + ㅜ u + ㄹ l)",
        tip: "Shares the same vowel+batchim ending '-ul' as 불 (bul, fire) and 풀 (pul, grass).",
        icon: "water",
        color: "#3b9ec4"
      },
      heuk: {
        id: "heuk",
        ko: "흙",
        romanization: "heuk",
        en: "Clay / Soil",
        category: "Elements",
        hangulBreakdown: "흙 (ㅎ h + ㅡ eu + ㄺ k)",
        tip: "Uses the double final consonant ㄺ. When spoken on its own, only the ㄱ [k] sound is heard: 'heuk'.",
        icon: "clay",
        color: "#9b6a44"
      },
      bul: {
        id: "bul",
        ko: "불",
        romanization: "bul",
        en: "Fire / Flame",
        category: "Elements",
        hangulBreakdown: "불 (ㅂ b + ㅜ u + ㄹ l)",
        tip: "Combines with 물 (water) and 등 (lamp) in words like 등불 (deungbul, lantern light).",
        icon: "fire",
        color: "#e65c3b"
      },
      kkot: {
        id: "kkot",
        ko: "꽃",
        romanization: "kkot",
        en: "Flower",
        category: "Nature",
        hangulBreakdown: "꽃 (ㄲ kk + ㅗ o + ㅊ t)",
        tip: "Starts with tense double consonant ㄲ (kk). At the end of a syllable alone, ㅊ sounds like a crisp 't'.",
        icon: "flower",
        color: "#e86f99"
      },
      pul: {
        id: "pul",
        ko: "풀",
        romanization: "pul",
        en: "Herb / Grass",
        category: "Nature",
        hangulBreakdown: "풀 (ㅍ p + ㅜ u + ㄹ l)",
        tip: "Starts with aspirated ㅍ (p with a burst of air), contrasting with plain ㅂ in 불 (bul, fire).",
        icon: "herb",
        color: "#55a64a"
      },
      daenamu: {
        id: "daenamu",
        ko: "대나무",
        romanization: "daenamu",
        en: "Bamboo",
        category: "Nature",
        hangulBreakdown: "대 (ㄷ d + ㅐ ae) + 나 (ㄴ n + ㅏ a) + 무 (ㅁ m + ㅜ u)",
        tip: "Literally 'dae + tree (나무)'. Traditional Korean artisans use bamboo for flutes, screens, and groves.",
        icon: "bamboo",
        color: "#67a84f"
      },
      jongi: {
        id: "jongi",
        ko: "종이",
        romanization: "jongi",
        en: "Paper",
        category: "Stationery",
        hangulBreakdown: "종 (ㅈ j + ㅗ o + ㅇ ng) + 이 (ㅇ - + ㅣ i)",
        tip: "Notice ㅇ: at the bottom of 종 it makes an 'ng' sound, while at the top of 이 it is silent.",
        icon: "paper",
        color: "#dccbb0"
      },
      meok: {
        id: "meok",
        ko: "먹",
        romanization: "meok",
        en: "Ink Stick",
        category: "Stationery",
        hangulBreakdown: "먹 (ㅁ m + ㅓ eo + ㄱ k)",
        tip: "Traditional pine-soot ink stick ground with water on an inkstone before calligraphy practice.",
        icon: "ink",
        color: "#2f3542"
      },
      but: {
        id: "but",
        ko: "붓",
        romanization: "but",
        en: "Calligraphy Brush",
        category: "Stationery",
        hangulBreakdown: "붓 (ㅂ b + ㅜ u + ㅅ t)",
        tip: "When ㅅ sits at the bottom (batchim) of a standalone word, it is pronounced like a soft stop 't'.",
        icon: "brush",
        color: "#8d5524"
      },
      giwa: {
        id: "giwa",
        ko: "기와",
        romanization: "giwa",
        en: "Roof Tile",
        category: "Architecture",
        hangulBreakdown: "기 (ㄱ g + ㅣ i) + 와 (ㅇ - + ㅘ wa)",
        tip: "Features the compound vowel ㅘ (ㅗ o + ㅏ a = wa). Curved dark giwa tiles define classic hanok roofs.",
        icon: "tile",
        color: "#4a5568"
      },
      gidung: {
        id: "gidung",
        ko: "기둥",
        romanization: "gidung",
        en: "Wooden Pillar",
        category: "Architecture",
        hangulBreakdown: "기 (ㄱ g + ㅣ i) + 둥 (ㄷ d + ㅜ u + ㅇ ng)",
        tip: "Hanok builders join wooden pillars with interlocking grooves instead of metal nails.",
        icon: "pillar",
        color: "#a0522d"
      },
      changmun: {
        id: "changmun",
        ko: "창문",
        romanization: "changmun",
        en: "Lattice Window",
        category: "Architecture",
        hangulBreakdown: "창 (ㅊ ch + ㅏ a + ㅇ ng) + 문 (ㅁ m + ㅜ u + ㄴ n)",
        tip: "Combines 창 (window) + 문 (door). Traditional hanok lattice frames let warm sunlight filter through mulberry paper.",
        icon: "window",
        color: "#c89b62"
      },
      jong: {
        id: "jong",
        ko: "종",
        romanization: "jong",
        en: "Bronze Bell",
        category: "Architecture",
        hangulBreakdown: "종 (ㅈ j + ㅗ o + ㅇ ng)",
        tip: "Korean temple and pavilion bells sit close to the ground so their deep sound resonates upward.",
        icon: "bell",
        color: "#c8962e"
      }
    },
    resourceNodes: [
      { id: "w1_n1", itemId: "namu", x: 2, y: 8 },
      { id: "w1_n2", itemId: "namu", x: 8, y: 2 },
      { id: "w1_n3", itemId: "namu", x: 15, y: 21 },

      { id: "w1_n4", itemId: "dol", x: 7, y: 14 },
      { id: "w1_n5", itemId: "dol", x: 14, y: 10 },
      { id: "w1_n6", itemId: "dol", x: 16, y: 2 },

      { id: "w1_n7", itemId: "mul", x: 3, y: 7 },
      { id: "w1_n8", itemId: "mul", x: 14, y: 9 },
      { id: "w1_n9", itemId: "mul", x: 17, y: 17 },

      { id: "w1_n10", itemId: "heuk", x: 2, y: 16 },
      { id: "w1_n11", itemId: "heuk", x: 6, y: 18 },
      { id: "w1_n12", itemId: "heuk", x: 17, y: 19 },

      { id: "w1_n13", itemId: "bul", x: 5, y: 16 },
      { id: "w1_n14", itemId: "bul", x: 15, y: 13 },
      { id: "w1_n15", itemId: "bul", x: 15, y: 19 },

      { id: "w1_n16", itemId: "kkot", x: 7, y: 19 },
      { id: "w1_n17", itemId: "kkot", x: 10, y: 16 },
      { id: "w1_n18", itemId: "kkot", x: 11, y: 2 },

      { id: "w1_n19", itemId: "pul", x: 3, y: 20 },
      { id: "w1_n20", itemId: "pul", x: 13, y: 15 },
      { id: "w1_n21", itemId: "pul", x: 21, y: 16 },

      { id: "w1_n22", itemId: "daenamu", x: 21, y: 8 },
      { id: "w1_n23", itemId: "daenamu", x: 18, y: 10 },
      { id: "w1_n24", itemId: "daenamu", x: 21, y: 11 },

      { id: "w1_n25", itemId: "jongi", x: 2, y: 11 },
      { id: "w1_n26", itemId: "jongi", x: 9, y: 14 },

      { id: "w1_n27", itemId: "meok", x: 3, y: 13 },
      { id: "w1_n28", itemId: "meok", x: 8, y: 9 },

      { id: "w1_n29", itemId: "but", x: 5, y: 9 },
      { id: "w1_n30", itemId: "but", x: 14, y: 5 },

      { id: "w1_n31", itemId: "giwa", x: 8, y: 8 },
      { id: "w1_n32", itemId: "giwa", x: 18, y: 6 },
      { id: "w1_n33", itemId: "giwa", x: 20, y: 21 },

      { id: "w1_n34", itemId: "gidung", x: 4, y: 3 },
      { id: "w1_n35", itemId: "gidung", x: 18, y: 14 },
      { id: "w1_n36", itemId: "gidung", x: 9, y: 21 },

      { id: "w1_n37", itemId: "changmun", x: 7, y: 11 },
      { id: "w1_n38", itemId: "changmun", x: 16, y: 5 },
      { id: "w1_n39", itemId: "changmun", x: 21, y: 14 },

      { id: "w1_n40", itemId: "jong", x: 21, y: 6 },
      { id: "w1_n41", itemId: "jong", x: 18, y: 17 }
    ],
    blueprints: [
      {
        id: "umul",
        order: 1,
        ko: "우물",
        romanization: "umul",
        en: "Stone Well",
        spriteType: "well",
        x: 10,
        y: 11,
        descriptionEn: "A shared stone well in the village square drawing cool spring water.",
        rewardPhrase: {
          ko: "시원한 물 주세요.",
          romanization: "Siwonhan mul juseyo.",
          en: "Please give me cool water."
        },
        recipe: { dol: 2, mul: 1 }
      },
      {
        id: "doldari",
        order: 2,
        ko: "돌다리",
        romanization: "doldari",
        en: "Stone Bridge",
        spriteType: "bridge_arch",
        x: 13,
        y: 8,
        descriptionEn: "An arched stone bridge monument framing the northern river crossing.",
        rewardPhrase: {
          ko: "다리를 조심히 건너세요.",
          romanization: "Darireul josimhi geonneoseyo.",
          en: "Please cross the bridge carefully."
        },
        recipe: { dol: 2, namu: 1 }
      },
      {
        id: "kkotbat",
        order: 3,
        ko: "꽃밭",
        romanization: "kkotbat",
        en: "Flower Garden",
        spriteType: "garden",
        x: 8,
        y: 18,
        descriptionEn: "A sunlit garden bed bursting with spring blossoms and fragrant herbs.",
        rewardPhrase: {
          ko: "봄 꽃이 참 예뻐요.",
          romanization: "Bom kkochi cham yeppeoyo.",
          en: "The spring flowers are very pretty."
        },
        recipe: { kkot: 2, pul: 2, heuk: 1 }
      },
      {
        id: "daenamu_gil",
        order: 4,
        ko: "대나무 숲길",
        romanization: "daenamu supgil",
        en: "Bamboo Grove Path",
        spriteType: "bamboo_grove",
        x: 20,
        y: 9,
        descriptionEn: "A breezy walkway lined with tall emerald bamboo stalks.",
        rewardPhrase: {
          ko: "대나무 숲이 시원해요.",
          romanization: "Daenamu supi siwonhaeyo.",
          en: "The bamboo grove feels refreshing."
        },
        recipe: { daenamu: 2, dol: 1, pul: 1 }
      },
      {
        id: "deungbul",
        order: 5,
        ko: "등불 기둥",
        romanization: "deungbul gidung",
        en: "Lantern Post",
        spriteType: "lantern_post",
        x: 13,
        y: 13,
        descriptionEn: "A warm paper-shaded wooden lantern lighting the central plaza.",
        rewardPhrase: {
          ko: "밤길이 아주 밝아요.",
          romanization: "Bamgiri aju balgayo.",
          en: "The night path is very bright."
        },
        recipe: { namu: 1, bul: 2, jongi: 1 }
      },
      {
        id: "jeongja",
        order: 6,
        ko: "작은 정자",
        romanization: "jageun jeongja",
        en: "Garden Pavilion",
        spriteType: "pavilion",
        x: 12,
        y: 20,
        descriptionEn: "An open-air wooden resting pavilion overlooking the southern meadow.",
        rewardPhrase: {
          ko: "잠시 쉬어 가세요.",
          romanization: "Jamsi swieo gaseyo.",
          en: "Please rest here for a moment."
        },
        recipe: { namu: 2, gidung: 2, giwa: 2 }
      },
      {
        id: "seodang",
        order: 7,
        ko: "서당",
        romanization: "seodang",
        en: "Village Schoolhouse",
        spriteType: "school",
        x: 4,
        y: 10,
        descriptionEn: "A traditional village study hall stocked with paper, ink, and brushes.",
        rewardPhrase: {
          ko: "한글을 함께 배워요.",
          romanization: "Hangeureul hamkke baewoyo.",
          en: "Let's learn Hangul together."
        },
        recipe: { jongi: 2, meok: 2, but: 2, namu: 1 }
      },
      {
        id: "gama",
        order: 8,
        ko: "도자기 가마",
        romanization: "dojagi gama",
        en: "Pottery Kiln",
        spriteType: "kiln",
        x: 3,
        y: 15,
        descriptionEn: "An earthen firing kiln crafting traditional jars and celadon bowls.",
        rewardPhrase: {
          ko: "흙으로 그릇을 만들어요.",
          romanization: "Heulgeuro geureuseul mandeureoyo.",
          en: "We make bowls out of clay."
        },
        recipe: { heuk: 3, bul: 2, dol: 1 }
      },
      {
        id: "chamadang",
        order: 9,
        ko: "차 마당",
        romanization: "cha madang",
        en: "Tea Courtyard",
        spriteType: "teahouse",
        x: 14,
        y: 18,
        descriptionEn: "A tranquil stone terrace where herbal and bamboo-leaf teas are brewed.",
        rewardPhrase: {
          ko: "따뜻한 차 한 잔 드세요.",
          romanization: "Ttatteuthan cha han jan deuseyo.",
          en: "Please have a warm cup of tea."
        },
        recipe: { mul: 2, pul: 1, daenamu: 1, bul: 1 }
      },
      {
        id: "jonggak",
        order: 10,
        ko: "종각",
        romanization: "jonggak",
        en: "Bell Pavilion",
        spriteType: "bell_tower",
        x: 20,
        y: 13,
        descriptionEn: "A tiled belfry housing the village bronze bell across the eastern bridge.",
        rewardPhrase: {
          ko: "종소리가 멀리 울려요.",
          romanization: "Jongsoriga meolli ullyeoyo.",
          en: "The bell sound rings far and wide."
        },
        recipe: { jong: 2, gidung: 2, giwa: 2, namu: 1 }
      },
      {
        id: "hanok",
        order: 11,
        ko: "큰 한옥",
        romanization: "keun hanok",
        en: "Grand Hanok House",
        spriteType: "hanok_house",
        x: 10,
        y: 9,
        descriptionEn: "A stately traditional timber residence with curved roof tiles and lattice windows.",
        rewardPhrase: {
          ko: "우리 집에 어서 오세요!",
          romanization: "Uri jibe eoseo oseyo!",
          en: "Welcome to our home!"
        },
        recipe: { gidung: 3, giwa: 3, changmun: 2, heuk: 2 }
      },
      {
        id: "jeongmun",
        order: 12,
        ko: "마을 정문",
        romanization: "maeul jeongmun",
        en: "Village Gate",
        spriteType: "village_gate",
        x: 18,
        y: 3,
        descriptionEn: "The ceremonial gate welcoming travelers toward the mystic portal beyond.",
        rewardPhrase: {
          ko: "다음 마을로 출발해요!",
          romanization: "Daeum maeullo chulbalhaeyo!",
          en: "Let's depart for the next village!"
        },
        recipe: { namu: 2, giwa: 2, changmun: 2, jong: 1 }
      }
    ],
    decorations: [
      {
        id: "w1_dec_lantern",
        ko: "작은 등불",
        romanization: "jageun deungbul",
        en: "Small Lantern",
        spriteType: "decor_lantern",
        recipe: { namu: 1, bul: 1 }
      },
      {
        id: "w1_dec_blossom",
        ko: "벚나무",
        romanization: "beonnamu",
        en: "Cherry Blossom Tree",
        spriteType: "decor_blossom",
        recipe: { namu: 1, kkot: 2 }
      },
      {
        id: "w1_dec_jar",
        ko: "장독",
        romanization: "jangdok",
        en: "Clay Jar",
        spriteType: "decor_jar",
        recipe: { heuk: 2, bul: 1 }
      },
      {
        id: "w1_dec_bench",
        ko: "나무 의자",
        romanization: "namu uija",
        en: "Wooden Bench",
        spriteType: "decor_bench",
        recipe: { namu: 2, dol: 1 }
      }
    ],
    npcs: [
      {
        id: "w1_npc_1",
        ko: "촌장 할아버지",
        romanization: "Chonjang Harabeoji",
        en: "Village Elder",
        x: 12,
        y: 11,
        outfitColor: "#3b6e8c",
        lines: [
          {
            ko: "한옥 마을에 오신 것을 환영합니다!",
            romanization: "Hanok maeure osin geoseul hwanyeonghamnida!",
            en: "Welcome to Hanok Village!"
          },
          {
            ko: "나무, 돌, 물을 모아서 마을 건물 열두 개를 지어 보세요.",
            romanization: "Namu, dol, mureul moaseo maeul geonmul yeoldu gaereul jieo boseyo.",
            en: "Gather wood, stone, and water to build all twelve village landmarks."
          },
          {
            ko: "모든 건물을 완성하면 북동쪽 차원문이 열립니다.",
            romanization: "Modeun geonmureul wanseonghamyeon bukdongjjok chawonmuni yeollimnida.",
            en: "Once every building is complete, the northeast portal will open."
          }
        ]
      },
      {
        id: "w1_npc_2",
        ko: "서예 선생님",
        romanization: "Seoye Seonsaengnim",
        en: "Calligrapher Teacher",
        x: 5,
        y: 11,
        outfitColor: "#6d4c7d",
        lines: [
          {
            ko: "안녕하세요! 서당에서 한글 글자를 배워 봅시다.",
            romanization: "Annyeonghaseyo! Seodangeseo hangeul geuljareul baewo bopsida.",
            en: "Hello! Let's learn Hangul characters here at the schoolhouse."
          },
          {
            ko: "한글은 자음과 모음이 네모 안에 모여 한 글자가 됩니다.",
            romanization: "Hangeureun jaeumgwa moeumi nemo ane moyeo han geuljaga doemnida.",
            en: "In Hangul, consonants and vowels combine inside a square to form a syllable."
          },
          {
            ko: "종이, 먹, 붓을 찾으면 서당을 지을 수 있어요.",
            romanization: "Jongi, meok, buseul chajeumyeon seodangeul jieul su isseoyo.",
            en: "When you find paper, ink, and a brush, we can build the schoolhouse."
          }
        ]
      },
      {
        id: "w1_npc_3",
        ko: "차 명인",
        romanization: "Cha Myeongin",
        en: "Tea Master",
        x: 13,
        y: 17,
        outfitColor: "#4c8c64",
        lines: [
          {
            ko: "향이 좋은 풀과 꽃으로 차를 끓이고 있어요.",
            romanization: "Hyangi joeun pulgwa kkocheuro chareul kkeurigo isseoyo.",
            en: "I am brewing tea with fragrant herbs and blossoms."
          },
          {
            ko: "차 한 잔을 마시려면 맑은 물과 따뜻한 불이 필요해요.",
            romanization: "Cha han janeul masiryeomyeon malgeun mulgwa ttatteuthan buri piryohaeyo.",
            en: "To enjoy a cup of tea, you need clear water and a warm flame."
          },
          {
            ko: "가마에서 만든 도자기 찻잔은 정말 멋집니다.",
            romanization: "Gamaeseo mandeun dojagi chatjaneun jeongmal meotjimnida.",
            en: "Ceramic teacups fired in a pottery kiln are truly wonderful."
          }
        ]
      }
    ]
  });
})(window.KW = window.KW || {});
