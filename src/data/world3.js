(function (KW) {
  "use strict";

  var world3 = {
    id: "world3",
    order: 3,
    nameKo: "제주 섬",
    romanization: "Jeju Seom",
    nameEn: "Jeju Island",
    subtitleEn: "Level 3 · Nature, Weather, Adjectives & Travel",
    theme: {
      skyTop: "#cbeeff",
      skyBottom: "#93d5f7",
      ambientParticle: "breeze",
      palette: {
        grassA: "#6ab86a",
        grassB: "#5ca95c",
        pathA: "#545863",
        pathB: "#484c56",
        waterA: "#1aa6b7",
        waterB: "#1292a3",
        bridge: "#b98956",
        plazaA: "#f2dfb3",
        plazaB: "#e5cf9f",
        accent: "#ff9f1c",
        wallDark: "#3c4048",
        wallLight: "#686e7a"
      }
    },
    mapSize: 24,
    startPos: { x: 11, y: 12 },
    portalPos: { x: 21, y: 2 },
    tiles: [
      "wwwwwwwwwwwwwwwwwwwwwwww",
      "wwwwt.....twwwwwwwsssssw",
      "www..pppp..wwwwwwwsspssw",
      "wwt.pp..pp.ttwwwwwpspppw",
      "ww..p.tt.p.ww.pbbbpp.ssw",
      "ww.pp....ppwwppbbbpp.ssw",
      "w..p..t...pppppwwwsssssw",
      "w.ss..pppppppp.wwwwwwwww",
      "w.s..pp.t...pp.www..pwww",
      "w.s..p.......ppp..pp..ww",
      "w.ss.p...ss..p....pp..ww",
      "w.ss.p..ssss.p..t.pp.ssw",
      "wwsp.p..ssss.ppppppp.sww",
      "wbbppp..ssss.p....ppsbbw",
      "wwsp.p...ss..p....pp.sww",
      "w.s..ppppppppp.pp.pp.ssw",
      "w.ss....pp.....pppp...ww",
      "ww.ss.t.pp..t...pp..ssww",
      "ww.ssss.pppppp..pp.sssww",
      "wwwsssss..sssppppssswwww",
      "wwwwwsssssswwbwwssswwwww",
      "wwwwwwsssswwwbwwwwwwwwww",
      "wwwwwwwwwwwwwwwwwwwwwwww",
      "wwwwwwwwwwwwwwwwwwwwwwww"
    ],

    collectibles: {
      gyul: {
        id: "gyul",
        ko: "귤",
        romanization: "gyul",
        en: "Tangerine",
        category: "Fruit & Flora",
        hangulBreakdown: "귤 (ㄱ g + ㅠ yu + ㄹ l)",
        tip: "Jeju's sweet citrus treasure! Notice how vowel ㅠ (yu) adds a second short stroke to ㅜ (u), and final ㄹ gives a soft 'l' ending.",
        icon: "tangerine",
        color: "#ff8c1a"
      },
      hyeonmuam: {
        id: "hyeonmuam",
        ko: "현무암",
        romanization: "hyeonmuam",
        en: "Basalt Stone",
        category: "Nature & Stone",
        hangulBreakdown: "현 (ㅎ h + ㅕ yeo + ㄴ n) + 무 (ㅁ m + ㅜ u) + 암 (ㅇ - + ㅏ a + ㅁ m)",
        tip: "Porous black volcanic rock from Mount Hallasan, stacked into wind-resistant walls (돌담) and carved into guardian statues.",
        icon: "basalt",
        color: "#4b505c"
      },
      bada: {
        id: "bada",
        ko: "바다",
        romanization: "bada",
        en: "Ocean Water",
        category: "Nature & Water",
        hangulBreakdown: "바 (ㅂ b + ㅏ a) + 다 (ㄷ d + ㅏ a)",
        tip: "Two simple open CV syllables sharing the bright vowel ㅏ (a). Compare 바닷가 (badatga, seaside) and 파란 바다 (blue ocean).",
        icon: "ocean",
        color: "#1aa6b7"
      },
      baram: {
        id: "baram",
        ko: "바람",
        romanization: "baram",
        en: "Island Wind",
        category: "Weather",
        hangulBreakdown: "바 (ㅂ b + ㅏ a) + 람 (ㄹ r + ㅏ a + ㅁ m)",
        tip: "Jeju is famed as 삼다도 (island of three abundances): 돌 (stones), 바람 (wind), and 해녀 (women divers). Listen for ㄹ sounding like 'r' between vowels.",
        icon: "wind",
        color: "#8be0e6"
      },
      gureum: {
        id: "gureum",
        ko: "구름",
        romanization: "gureum",
        en: "Fluffy Cloud",
        category: "Weather",
        hangulBreakdown: "구 (ㄱ g + ㅜ u) + 름 (ㄹ r + ㅡ eu + ㅁ m)",
        tip: "Practices the flat horizontal vowel ㅡ (eu) in 름. You can describe bright clouds as 하얀 구름 (hayan gureum, white clouds).",
        icon: "cloud",
        color: "#eef6fc"
      },
      haetbit: {
        id: "haetbit",
        ko: "햇빛",
        romanization: "haetbit",
        en: "Sunlight",
        category: "Weather",
        hangulBreakdown: "햇 (ㅎ h + ㅐ ae + ㅅ t) + 빛 (ㅂ b + ㅣ i + ㅊ t)",
        tip: "Combines 해 (sun) + ㅅ + 빛 (light). Both final ㅅ and ㅊ close cleanly as an unreleased 't' sound at the end of a syllable.",
        icon: "sunlight",
        color: "#ffd147"
      },
      jogae: {
        id: "jogae",
        ko: "조개",
        romanization: "jogae",
        en: "Seashell",
        category: "Sea & Coast",
        hangulBreakdown: "조 (ㅈ j + ㅗ o) + 개 (ㄱ g + ㅐ ae)",
        tip: "Notice vowel ㅐ (ae) in 개, which sounds like 'e' in 'bet'. Beaches along Jeju's coves sparkle with shells after high tide.",
        icon: "shell",
        color: "#f4d4be"
      },
      sanho: {
        id: "sanho",
        ko: "산호",
        romanization: "sanho",
        en: "Coral",
        category: "Sea & Coast",
        hangulBreakdown: "산 (ㅅ s + ㅏ a + ㄴ n) + 호 (ㅎ h + ㅗ o)",
        tip: "Colorful soft coral reefs thrive in Jeju's warm southern waters. 산 alone also means 'mountain'!",
        icon: "coral",
        color: "#ff6b6b"
      },
      morae: {
        id: "morae",
        ko: "모래",
        romanization: "morae",
        en: "Golden Sand",
        category: "Sea & Coast",
        hangulBreakdown: "모 (ㅁ m + ㅗ o) + 래 (ㄹ r + ㅐ ae)",
        tip: "Warm crushed-shell sand lining Jeju's beaches. In descriptive Korean, soft sand is 부드러운 모래 (budeureoun morae).",
        icon: "sand",
        color: "#e8c97a"
      },
      yuchaekkot: {
        id: "yuchaekkot",
        ko: "유채꽃",
        romanization: "yuchaekkot",
        en: "Canola Flower",
        category: "Fruit & Flora",
        hangulBreakdown: "유 (ㅇ - + ㅠ yu) + 채 (ㅊ ch + ㅐ ae) + 꽃 (ㄲ kk + ㅗ o + ㅊ t)",
        tip: "Bright yellow rapeseed blossoms blanket Jeju's coastal hills every spring, creating golden fields beside the blue sea.",
        icon: "canola",
        color: "#f7d02c"
      },
      chorok_ip: {
        id: "chorok_ip",
        ko: "초록 잎",
        romanization: "chorok ip",
        en: "Green Leaf",
        category: "Colors & Flora",
        hangulBreakdown: "초 (ㅊ ch + ㅗ o) + 록 (ㄹ r + ㅗ o + ㄱ k) · 잎 (ㅇ - + ㅣ i + ㅍ p)",
        tip: "초록 is the color word for green (초록색), and 잎 ends in ㅍ (pronounced as a soft 'p' stop when standing alone).",
        icon: "leaf",
        color: "#4ea854"
      },
      paran_mulgam: {
        id: "paran_mulgam",
        ko: "파란 물감",
        romanization: "paran mulgam",
        en: "Blue Pigment",
        category: "Colors & Craft",
        hangulBreakdown: "파 (ㅍ p + ㅏ a) + 란 (ㄹ r + ㅏ a + ㄴ n) · 물 (ㅁ m + ㅜ u + ㄹ l) + 감 (ㄱ g + ㅏ a + ㅁ m)",
        tip: "파란 is the adjective modifier form of 파랗다 (to be blue), showing how Korean color adjectives add -ㄴ before a noun!",
        icon: "pigment",
        color: "#2e7be6"
      },
      batjul: {
        id: "batjul",
        ko: "밧줄",
        romanization: "batjul",
        en: "Hemp Rope",
        category: "Coastal Craft",
        hangulBreakdown: "밧 (ㅂ b + ㅏ a + ㅅ t) + 줄 (ㅈ j + ㅜ u + ㄹ l)",
        tip: "Combines 밧 + 줄 (cord/line). Sailors tie boats along stone piers and haenyeo divers tether their floating net buoys with sturdy rope.",
        icon: "rope",
        color: "#b58b57"
      },
      dot: {
        id: "dot",
        ko: "돛",
        romanization: "dot",
        en: "Canvas Sail",
        category: "Coastal Craft",
        hangulBreakdown: "돛 (ㄷ d + ㅗ o + ㅊ t)",
        tip: "A single CVC syllable ending in ㅊ (sounds like a final 't'). Combine 돛 + 배 (boat) to form 돛단배 (dotdanbae, sailboat)!",
        icon: "sail",
        color: "#f6efe2"
      },
      jinju: {
        id: "jinju",
        ko: "진주",
        romanization: "jinju",
        en: "Sea Pearl",
        category: "Sea & Coast",
        hangulBreakdown: "진 (ㅈ j + ㅣ i + ㄴ n) + 주 (ㅈ j + ㅜ u)",
        tip: "Both syllables begin with ㅈ (j). Notice how the first ㅈ is crisp at the start, while the second ㅈ sits smoothly between voiced sounds.",
        icon: "pearl",
        color: "#f5e9f7"
      }
    },

    resourceNodes: [
      { id: "w3_n1", itemId: "gyul", x: 4, y: 9 },
      { id: "w3_n2", itemId: "gyul", x: 7, y: 9 },
      { id: "w3_n3", itemId: "gyul", x: 6, y: 13 },

      { id: "w3_n4", itemId: "hyeonmuam", x: 9, y: 4 },
      { id: "w3_n5", itemId: "hyeonmuam", x: 15, y: 9 },
      { id: "w3_n6", itemId: "hyeonmuam", x: 19, y: 8 },

      { id: "w3_n7", itemId: "bada", x: 1, y: 13 },
      { id: "w3_n8", itemId: "bada", x: 13, y: 21 },
      { id: "w3_n9", itemId: "bada", x: 22, y: 13 },

      { id: "w3_n10", itemId: "baram", x: 2, y: 6 },
      { id: "w3_n11", itemId: "baram", x: 5, y: 2 },
      { id: "w3_n12", itemId: "baram", x: 16, y: 5 },

      { id: "w3_n13", itemId: "gureum", x: 9, y: 1 },
      { id: "w3_n14", itemId: "gureum", x: 10, y: 4 },
      { id: "w3_n15", itemId: "gureum", x: 19, y: 1 },

      { id: "w3_n16", itemId: "haetbit", x: 8, y: 15 },
      { id: "w3_n17", itemId: "haetbit", x: 14, y: 17 },
      { id: "w3_n18", itemId: "haetbit", x: 22, y: 6 },

      { id: "w3_n19", itemId: "jogae", x: 3, y: 15 },
      { id: "w3_n20", itemId: "jogae", x: 8, y: 20 },
      { id: "w3_n21", itemId: "jogae", x: 21, y: 15 },

      { id: "w3_n22", itemId: "sanho", x: 3, y: 11 },
      { id: "w3_n23", itemId: "sanho", x: 16, y: 20 },

      { id: "w3_n24", itemId: "morae", x: 3, y: 18 },
      { id: "w3_n25", itemId: "morae", x: 11, y: 19 },
      { id: "w3_n26", itemId: "morae", x: 18, y: 19 },

      { id: "w3_n27", itemId: "yuchaekkot", x: 5, y: 16 },
      { id: "w3_n28", itemId: "yuchaekkot", x: 12, y: 16 },
      { id: "w3_n29", itemId: "yuchaekkot", x: 16, y: 15 },

      { id: "w3_n30", itemId: "chorok_ip", x: 5, y: 6 },
      { id: "w3_n31", itemId: "chorok_ip", x: 14, y: 14 },
      { id: "w3_n32", itemId: "chorok_ip", x: 16, y: 10 },

      { id: "w3_n33", itemId: "paran_mulgam", x: 2, y: 8 },
      { id: "w3_n34", itemId: "paran_mulgam", x: 13, y: 8 },
      { id: "w3_n35", itemId: "paran_mulgam", x: 19, y: 6 },

      { id: "w3_n36", itemId: "batjul", x: 16, y: 19 },
      { id: "w3_n37", itemId: "batjul", x: 20, y: 13 },

      { id: "w3_n38", itemId: "dot", x: 9, y: 19 },
      { id: "w3_n39", itemId: "dot", x: 17, y: 17 },

      { id: "w3_n40", itemId: "jinju", x: 20, y: 15 },
      { id: "w3_n41", itemId: "jinju", x: 22, y: 1 }
    ],

    blueprints: [
      {
        id: "dolhareubang",
        order: 1,
        ko: "돌하르방",
        romanization: "Dol Hareubang",
        en: "Dol Hareubang Statue",
        spriteType: "dolhareubang",
        x: 9,
        y: 11,
        descriptionEn: "Jeju's iconic volcanic basalt grandfather guardian welcoming travelers at the village plaza.",
        rewardPhrase: {
          ko: "제주 돌하르방이 참 멋있어요!",
          romanization: "Jeju dolhareubang-i cham meosisseoyo!",
          en: "The Jeju stone grandfather statue is so cool!"
        },
        recipe: { hyeonmuam: 2, baram: 1 }
      },
      {
        id: "gyul_farm",
        order: 2,
        ko: "귤 과수원",
        romanization: "Gyul Gwasuwon",
        en: "Tangerine Grove",
        spriteType: "tangerine_grove",
        x: 6,
        y: 10,
        descriptionEn: "A sunny western orchard brimming with glossy green leaves and sweet orange Jeju tangerines.",
        rewardPhrase: {
          ko: "주황색 귤이 아주 달고 맛있어요.",
          romanization: "Juhwangsaek gyuri aju dalgo masisseoyo.",
          en: "The orange tangerines are very sweet and delicious."
        },
        recipe: { gyul: 2, chorok_ip: 2, haetbit: 1 }
      },
      {
        id: "yuchae_hill",
        order: 3,
        ko: "유채꽃 언덕",
        romanization: "Yuchaekkot Eondeok",
        en: "Canola Flower Hill",
        spriteType: "canola_hill",
        x: 10,
        y: 16,
        descriptionEn: "A breezy southern meadow carpeted in radiant golden-yellow spring canola blossoms.",
        rewardPhrase: {
          ko: "봄 바람이 따뜻하고 꽃이 노랗네요.",
          romanization: "Bom barami ttatteuthago kkochi noranneyo.",
          en: "The spring breeze is warm and the flowers are yellow."
        },
        recipe: { yuchaekkot: 2, chorok_ip: 1, baram: 1, haetbit: 1 }
      },
      {
        id: "morae_seong",
        order: 4,
        ko: "모래 성",
        romanization: "Morae Seong",
        en: "Sand Sanctuary",
        spriteType: "sand_castle",
        x: 5,
        y: 19,
        descriptionEn: "A sculpted coastal sand sanctuary adorned with seashells and pink coral along the southern cove.",
        rewardPhrase: {
          ko: "부드러운 모래 위에 조개가 많아요.",
          romanization: "Budeureoun morae wi-e jogaega manayo.",
          en: "There are many seashells on the soft sand."
        },
        recipe: { morae: 2, jogae: 2, sanho: 1 }
      },
      {
        id: "jeonmangdae",
        order: 5,
        ko: "바다 전망대",
        romanization: "Bada Jeonmangdae",
        en: "Ocean Observatory",
        spriteType: "observatory",
        x: 4,
        y: 4,
        descriptionEn: "A basalt-stone coastal terrace perched above the northwest cliffs for panoramic ocean views.",
        rewardPhrase: {
          ko: "오늘은 날씨가 맑고 바다가 파래요.",
          romanization: "Oneureun nalssiga malkgo badaga paraeyo.",
          en: "Today the weather is clear and the ocean is blue."
        },
        recipe: { hyeonmuam: 2, paran_mulgam: 1, gureum: 1, bada: 1 }
      },
      {
        id: "pungcha",
        order: 6,
        ko: "풍차",
        romanization: "Pungcha",
        en: "Coastal Windmill",
        spriteType: "windmill",
        x: 7,
        y: 2,
        descriptionEn: "A tall white-sailed coastal windmill turning briskly in the northern ocean breeze.",
        rewardPhrase: {
          ko: "바닷가 바람이 시원하고 세게 불어요.",
          romanization: "Badatga barami siwonhago sege bureoyo.",
          en: "The coastal wind blows cool and strong."
        },
        recipe: { baram: 2, dot: 1, batjul: 1, hyeonmuam: 1 }
      },
      {
        id: "dotdanbae",
        order: 7,
        ko: "작은 돛단배",
        romanization: "Jageun Dotdanbae",
        en: "Wooden Sailboat",
        spriteType: "sailboat",
        x: 12,
        y: 19,
        descriptionEn: "A trim wooden sailboat rigged with fresh hemp rope and canvas sails beside the southern pier.",
        rewardPhrase: {
          ko: "배를 타고 작은 섬으로 여행 가요!",
          romanization: "Baereul tago jageun seom-euro yeohaeng gayo!",
          en: "Let's travel to the small island by boat!"
        },
        recipe: { dot: 2, batjul: 2, bada: 1, baram: 1 }
      },
      {
        id: "pokpo",
        order: 8,
        ko: "폭포 쉼터",
        romanization: "Pokpo Swimteo",
        en: "Waterfall Rest Stop",
        spriteType: "waterfall",
        x: 11,
        y: 6,
        descriptionEn: "A shaded stone shelter tucked beside Jeju's tumbling mountain waterfall pool and leafy ferns.",
        rewardPhrase: {
          ko: "폭포 소리가 크고 물이 정말 맑아요.",
          romanization: "Pokpo soriga keugo muri jeongmal malgayo.",
          en: "The waterfall sound is loud and the water is crystal clear."
        },
        recipe: { bada: 2, hyeonmuam: 1, chorok_ip: 2, haetbit: 1 }
      },
      {
        id: "doldamgil",
        order: 9,
        ko: "제주 돌담길",
        romanization: "Jeju Doldamgil",
        en: "Basalt Stone Wall",
        spriteType: "basalt_wall",
        x: 16,
        y: 12,
        descriptionEn: "A winding dry-stacked volcanic stone wall path bordered by bright yellow canola blooms.",
        rewardPhrase: {
          ko: "돌담길을 따라 천천히 걸어가요.",
          romanization: "Doldamgireul ttara cheoncheonhi georeogayo.",
          en: "Let's walk slowly along the stone wall path."
        },
        recipe: { hyeonmuam: 3, yuchaekkot: 2, morae: 1 }
      },
      {
        id: "haenyeo_jip",
        order: 10,
        ko: "해녀의 집",
        romanization: "Haenyeo-ui Jip",
        en: "Haenyeo Diver Hut",
        spriteType: "haenyeo_hut",
        x: 20,
        y: 11,
        descriptionEn: "A warm seaside resting hut where Jeju's legendary women divers store baskets, shells, and pearls.",
        rewardPhrase: {
          ko: "바다가 깊지만 정말 아름다워요.",
          romanization: "Badaga gipjiman jeongmal areumdawoyo.",
          en: "The sea is deep, yet truly beautiful."
        },
        recipe: { jogae: 2, sanho: 2, jinju: 1, bada: 1, batjul: 1 }
      },
      {
        id: "deungdae",
        order: 11,
        ko: "빨간 등대",
        romanization: "Ppalgan Deungdae",
        en: "Red Lighthouse",
        spriteType: "lighthouse",
        x: 21,
        y: 5,
        descriptionEn: "A cheerful crimson lighthouse standing watch on the rocky northeast cape to guide passing boats.",
        rewardPhrase: {
          ko: "하얀 구름 아래 빨간 등대가 보여요.",
          romanization: "Hayan gureum arae ppalgan deungdaega boyeoyo.",
          en: "Beneath the white clouds, you can see the red lighthouse."
        },
        recipe: { haetbit: 2, hyeonmuam: 2, paran_mulgam: 2, gureum: 1 }
      },
      {
        id: "haneul_dari",
        order: 12,
        ko: "하늘 다리",
        romanization: "Haneul Dari",
        en: "Sky Portal Bridge",
        spriteType: "sky_bridge",
        x: 18,
        y: 3,
        descriptionEn: "An azure-painted timber arch welcoming explorers toward the sky portal overlooking the sea.",
        rewardPhrase: {
          ko: "하늘 다리를 건너서 다음 곳으로 가요!",
          romanization: "Haneul darireul geonneoseo daeum goseuro gayo!",
          en: "Let's cross the sky bridge and travel to the next place!"
        },
        recipe: { gureum: 2, paran_mulgam: 2, jinju: 2, gyul: 1, yuchaekkot: 1 }
      }
    ],

    decorations: [
      {
        id: "w3_dec_tangerine_tree",
        ko: "귤 나무",
        romanization: "gyul namu",
        en: "Tangerine Tree",
        spriteType: "decor_tangerine_tree",
        recipe: { gyul: 2, chorok_ip: 1 }
      },
      {
        id: "w3_dec_basalt_cairn",
        ko: "돌탑",
        romanization: "doltap",
        en: "Basalt Cairn",
        spriteType: "decor_basalt_cairn",
        recipe: { hyeonmuam: 2, jogae: 1 }
      },
      {
        id: "w3_dec_canola_patch",
        ko: "꽃 무리",
        romanization: "kkot muri",
        en: "Canola Patch",
        spriteType: "decor_canola_patch",
        recipe: { yuchaekkot: 2, chorok_ip: 1 }
      },
      {
        id: "w3_dec_umbrella",
        ko: "파라솔",
        romanization: "parasol",
        en: "Beach Umbrella",
        spriteType: "decor_umbrella",
        recipe: { dot: 1, batjul: 1, morae: 1 }
      }
    ],

    npcs: [
      {
        id: "w3_npc_1",
        ko: "해녀 할머니",
        romanization: "Haenyeo Harmeoni",
        en: "Haenyeo Diver",
        x: 19,
        y: 14,
        outfitColor: "#245269",
        lines: [
          {
            ko: "바다가 아주 맑고 푸르네요! 오늘 물질하기 좋은 날씨예요.",
            romanization: "Badaga aju malkgo pureuneyo! Oneul muljilhagi joeun nalssiyeyo.",
            en: "The sea is so clear and deep blue! Today is great weather for diving."
          },
          {
            ko: "바닷속 바위 근처에서 조개, 산호, 진주를 찾을 수 있어요.",
            romanization: "Badatsok bawi geuncheo-eseo jogae, sanho, jinjureul chajeul su isseoyo.",
            en: "Near the ocean rocks, you can find seashells, coral, and pearls."
          },
          {
            ko: "바람이 세게 불 때는 조심하고 쉼터에서 따뜻하게 쉬세요.",
            romanization: "Barami sege bul ttaeneun josimhago swimteo-eseo ttatteuthage swiseyo.",
            en: "When the wind blows strongly, be careful and rest warmly at the hut."
          }
        ]
      },
      {
        id: "w3_npc_2",
        ko: "귤 농부",
        romanization: "Gyul Nongbu",
        en: "Tangerine Farmer",
        x: 4,
        y: 11,
        outfitColor: "#e67e22",
        lines: [
          {
            ko: "제주 햇빛이 따뜻해서 우리 귤이 정말 달콤해요!",
            romanization: "Jeju haetbichi ttatteuthaeseo uri gyuri jeongmal dalkomhaeyo!",
            en: "Because Jeju's sunlight is warm, our tangerines are really sweet!"
          },
          {
            ko: "초록 잎 사이로 주황색 귤이 열리면 과수원이 참 예뻐요.",
            romanization: "Chorok ip sairo juhwangsaek gyuri yeollimyeon gwasuwoni cham yeppeoyo.",
            en: "When orange tangerines ripen among green leaves, the orchard is so pretty."
          },
          {
            ko: "노란 유채꽃 언덕까지 산책해 보세요. 기분이 상쾌해질 거예요!",
            romanization: "Noran yuchaekkot eondeokkkaji sanchaekhae boseyo. Gibuni sangkwaehaejil geoyeyo!",
            en: "Take a walk over to the yellow canola hill. You will feel refreshed!"
          }
        ]
      },
      {
        id: "w3_npc_3",
        ko: "섬 안내원",
        romanization: "Seom Annaewon",
        en: "Coastal Guide",
        x: 12,
        y: 11,
        outfitColor: "#2a9d8f",
        lines: [
          {
            ko: "제주 섬에 오신 걸 환영해요! 돌과 바람이 많은 아름다운 섬이죠.",
            romanization: "Jeju seome osin geol hwanyeonghaeyo! Dolgwa barami maneun areumdaun seomijyo.",
            en: "Welcome to Jeju Island! It is a beautiful island full of stones and wind."
          },
          {
            ko: "검은 현무암 돌담길을 따라 걸으면 바다 전망대와 폭포가 나와요.",
            romanization: "Geomeun hyeonmuam doldamgireul ttara georeumyeon bada jeonmangdaewa pokpoga nawayo.",
            en: "If you walk along the black basalt stone path, you'll reach the ocean observatory and waterfall."
          },
          {
            ko: "열두 곳의 명소를 다 완성하면 북동쪽 다리 너머 하늘 문이 열립니다!",
            romanization: "Yeoldu gosui myeongsoreul da wanseonghamyeon bukdongjjok dari neomeo haneul muni yeollimnida!",
            en: "Once you complete all twelve landmarks, the sky gate beyond the northeast bridge will open!"
          }
        ]
      }
    ]
  };

  KW.registerWorld(world3);
})(window.KW = window.KW || {});
