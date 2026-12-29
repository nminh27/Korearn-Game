(function (KW) {
  "use strict";

  var world4 = {
    id: "world4",
    order: 4,
    nameKo: "경복 궁",
    romanization: "Gyeongbokgung",
    nameEn: "Royal Palace",
    subtitleEn: "Level 4 · Culture, Verbs, Honorifics & Sentences",
    theme: {
      skyTop: "#f8e6d0",
      skyBottom: "#e3c09d",
      ambientParticle: "sparkles",
      palette: {
        grassA: "#5f8f61",
        grassB: "#538055",
        pathA: "#d9d3c7",
        pathB: "#c9c2b4",
        waterA: "#2b7a8c",
        waterB: "#216778",
        bridge: "#d6cfc2",
        plazaA: "#ece6da",
        plazaB: "#ded7c9",
        accent: "#c93b3b",
        wallDark: "#7a2525",
        wallLight: "#b8423e"
      }
    },
    mapSize: 24,
    startPos: { x: 11, y: 19 },
    portalPos: { x: 11, y: 2 },
    tiles: [
      "tttttttttttttttttttttttt",
      "tt.t..pp.ssssss.pp..t.tt",
      "t....ppp.ssssss.ppp....t",
      "t..ssppp.ssssss.pppss..t",
      "t....pp..ssssss..pp....t",
      "twwwwbbwwwwbbwwwwbbwwwwt",
      "t....pp.ssssssss.pp....t",
      "t.t.ppp.ssssssss.ppp.t.t",
      "t..sspp.ssssssss.ppss..t",
      "t..sspp.ssssssss.ppss..t",
      "t..sspppsssssssspppss..t",
      "t....pp.ssssssss.pp....t",
      "t.t..pp.ssssssss.pp..t.t",
      "t....pp.ssssssss.pp....t",
      "t....pp..ssssss..pp....t",
      "t....pp..ssssss..pp....t",
      "twwwwbbwwwwbbwwwwbbwwwwt",
      "twwwwbbwwssssss..pp..t.t",
      "twwwssswwssssss..pp....t",
      "twwwsssbbsssssspppp....t",
      "twwwssswwssssss.tpp....t",
      "twwwwbwww..ss....pp..t.t",
      "tt.........ss..t......tt",
      "tttttttttttttttttttttttt"
    ],

    collectibles: {
      ok: {
        id: "ok",
        ko: "옥",
        romanization: "ok",
        en: "Jade",
        category: "Royal Treasures",
        hangulBreakdown: "옥 (ㅇ - + ㅗ o + ㄱ k)",
        tip: "A single-syllable word with silent initial ㅇ and crisp final ㄱ [k]. Royal seals (옥새, oksae) were carved from pure jade.",
        icon: "jade",
        color: "#4eb89a"
      },
      geum: {
        id: "geum",
        ko: "금",
        romanization: "geum",
        en: "Gold",
        category: "Royal Treasures",
        hangulBreakdown: "금 (ㄱ g + ㅡ eu + ㅁ m)",
        tip: "Uses the flat vowel ㅡ (eu) closed by nasal batchim ㅁ (m). Gold adorned royal crowns, seals, and palace eaves.",
        icon: "gold",
        color: "#e6b83a"
      },
      bidan: {
        id: "bidan",
        ko: "비단",
        romanization: "bidan",
        en: "Silk",
        category: "Crafts & Textiles",
        hangulBreakdown: "비 (ㅂ b + ㅣ i) + 단 (ㄷ d + ㅏ a + ㄴ n)",
        tip: "Fine woven silk used for Joseon royal dragon robes (곤룡포) and ceremonial banners fluttering in the courtyard.",
        icon: "silk",
        color: "#d95b7a"
      },
      dancheong: {
        id: "dancheong",
        ko: "단청",
        romanization: "dancheong",
        en: "Dancheong Paint",
        category: "Crafts & Textiles",
        hangulBreakdown: "단 (ㄷ d + ㅏ a + ㄴ n) + 청 (ㅊ ch + ㅓ eo + ㅇ ng)",
        tip: "Literally 'red and blue-green'. Traditional five-color palace brushwork protects wooden beams and symbolizes cosmic harmony.",
        icon: "dancheong",
        color: "#d64545"
      },
      sonamu: {
        id: "sonamu",
        ko: "소나무",
        romanization: "sonamu",
        en: "Royal Pine",
        category: "Palace Nature",
        hangulBreakdown: "소 (ㅅ s + ㅗ o) + 나 (ㄴ n + ㅏ a) + 무 (ㅁ m + ㅜ u)",
        tip: "Combines 소 + 나무 (tree). Evergreen pines stand around Korean palaces as emblems of steadfast loyalty and longevity.",
        icon: "pine",
        color: "#3f7d4c"
      },
      yeonkkot: {
        id: "yeonkkot",
        ko: "연꽃",
        romanization: "yeonkkot",
        en: "Lotus Flower",
        category: "Palace Nature",
        hangulBreakdown: "연 (ㅇ - + ㅕ yeo + ㄴ n) + 꽃 (ㄲ kk + ㅗ o + ㅊ t)",
        tip: "Pairs y-glide vowel ㅕ (yeo) with tense double consonant ㄲ (kk) and final ㅊ [t]. Lotuses bloom serenely across palace moats.",
        icon: "lotus",
        color: "#f29bb2"
      },
      durumari: {
        id: "durumari",
        ko: "두루마리",
        romanization: "durumari",
        en: "Royal Scroll",
        category: "Scholar & Music",
        hangulBreakdown: "두 (ㄷ d + ㅜ u) + 루 (ㄹ r + ㅜ u) + 마 (ㅁ m + ㅏ a) + 리 (ㄹ r + ㅣ i)",
        tip: "A rhythmic four-syllable CV word where ㄹ between vowels sounds like a light tapped 'r'. Scholars kept decrees on rolled scrolls.",
        icon: "scroll",
        color: "#e5d3a7"
      },
      buchae: {
        id: "buchae",
        ko: "부채",
        romanization: "buchae",
        en: "Folding Fan",
        category: "Crafts & Textiles",
        hangulBreakdown: "부 (ㅂ b + ㅜ u) + 채 (ㅊ ch + ㅐ ae)",
        tip: "Features aspirated ㅊ (ch) and compound vowel ㅐ (ae). Bamboo-and-hanji folding fans accompanied court scholars and dancers.",
        icon: "fan",
        color: "#d98c4a"
      },
      gayageum_jul: {
        id: "gayageum_jul",
        ko: "가야금 줄",
        romanization: "gayageum jul",
        en: "Gayageum String",
        category: "Scholar & Music",
        hangulBreakdown: "가 (ㄱ g+ㅏ a) + 야 (ㅇ -+ㅑ ya) + 금 (ㄱ g+ㅡ eu+ㅁ m) + 줄 (ㅈ j+ㅜ u+ㄹ l)",
        tip: "The 12-string gayageum zither uses twisted silk 줄 (strings) resting over movable bridges to voice delicate court melodies.",
        icon: "string",
        color: "#f0c975"
      },
      nachimban: {
        id: "nachimban",
        ko: "나침반",
        romanization: "nachimban",
        en: "Brass Compass",
        category: "Astronomy & Ritual",
        hangulBreakdown: "나 (ㄴ n + ㅏ a) + 침 (ㅊ ch + ㅣ i + ㅁ m) + 반 (ㅂ b + ㅏ a + ㄴ n)",
        tip: "Joseon astronomers aligned palace halls, sundials, and star maps precisely with north-south brass compasses.",
        icon: "compass",
        color: "#c79438"
      },
      geoul: {
        id: "geoul",
        ko: "거울",
        romanization: "geoul",
        en: "Bronze Mirror",
        category: "Astronomy & Ritual",
        hangulBreakdown: "거 (ㄱ g + ㅓ eo) + 울 (ㅇ - + ㅜ u + ㄹ l)",
        tip: "Notice silent ㅇ in 울 after ㄱ+ㅓ in 거. Polished bronze mirrors symbolized clarity of mind and wise governance.",
        icon: "mirror",
        color: "#a7b8c9"
      },
      wanggwan: {
        id: "wanggwan",
        ko: "왕관 조각",
        romanization: "wanggwan jogak",
        en: "Crown Piece",
        category: "Royal Treasures",
        hangulBreakdown: "왕 (ㅇ -+ㅘ wa+ㅇ ng) + 관 (ㄱ g+ㅘ wa+ㄴ n) + 조 (ㅈ j+ㅗ o) + 각 (ㄱ g+ㅏ a+ㄱ k)",
        tip: "Both 왕 (king) and 관 (crown/cap) use the compound vowel ㅘ (wa). 조각 means a piece or fragment.",
        icon: "crown",
        color: "#f5c542"
      },
      buk_gajuk: {
        id: "buk_gajuk",
        ko: "북 가죽",
        romanization: "buk gajuk",
        en: "Drum Skin",
        category: "Scholar & Music",
        hangulBreakdown: "북 (ㅂ b + ㅜ u + ㄱ k) + 가 (ㄱ g + ㅏ a) + 죽 (ㅈ j + ㅜ u + ㄱ k)",
        tip: "북 means barrel drum and 가죽 means leather hide. Ceremonial palace drums marked royal audiences and court rituals.",
        icon: "drum_skin",
        color: "#b87b4b"
      },
      hyang: {
        id: "hyang",
        ko: "향",
        romanization: "hyang",
        en: "Incense",
        category: "Astronomy & Ritual",
        hangulBreakdown: "향 (ㅎ h + ㅑ ya + ㅇ ng)",
        tip: "Combines breathy ㅎ (h), y-vowel ㅑ (ya), and final ㅇ (ng). Fragrant pine and sandalwood incense rose from bronze censers.",
        icon: "incense",
        color: "#9b7ebd"
      },
      byeolbit: {
        id: "byeolbit",
        ko: "별빛",
        romanization: "byeolbit",
        en: "Starlight",
        category: "Astronomy & Ritual",
        hangulBreakdown: "별 (ㅂ b + ㅕ yeo + ㄹ l) + 빛 (ㅂ b + ㅣ i + ㅊ t)",
        tip: "Joins 별 (star) and 빛 (light). At the bottom of 빛, ㅊ closes cleanly with a crisp 't' sound: 'byeolbit'.",
        icon: "starlight",
        color: "#f7e896"
      }
    },

    resourceNodes: [
      { id: "w4_n1", itemId: "ok", x: 4, y: 18 },
      { id: "w4_n2", itemId: "ok", x: 10, y: 11 },
      { id: "w4_n3", itemId: "ok", x: 10, y: 3 },

      { id: "w4_n4", itemId: "geum", x: 14, y: 18 },
      { id: "w4_n5", itemId: "geum", x: 13, y: 7 },
      { id: "w4_n6", itemId: "geum", x: 16, y: 12 },

      { id: "w4_n7", itemId: "bidan", x: 10, y: 15 },
      { id: "w4_n8", itemId: "bidan", x: 2, y: 13 },
      { id: "w4_n9", itemId: "bidan", x: 21, y: 11 },

      { id: "w4_n10", itemId: "dancheong", x: 7, y: 11 },
      { id: "w4_n11", itemId: "dancheong", x: 16, y: 8 },
      { id: "w4_n12", itemId: "dancheong", x: 13, y: 14 },

      { id: "w4_n13", itemId: "sonamu", x: 17, y: 20 },
      { id: "w4_n14", itemId: "sonamu", x: 22, y: 18 },
      { id: "w4_n15", itemId: "sonamu", x: 2, y: 2 },

      { id: "w4_n16", itemId: "yeonkkot", x: 6, y: 20 },
      { id: "w4_n17", itemId: "yeonkkot", x: 3, y: 22 },
      { id: "w4_n18", itemId: "yeonkkot", x: 7, y: 6 },

      { id: "w4_n19", itemId: "durumari", x: 2, y: 8 },
      { id: "w4_n20", itemId: "durumari", x: 4, y: 4 },

      { id: "w4_n21", itemId: "buchae", x: 4, y: 11 },
      { id: "w4_n22", itemId: "buchae", x: 19, y: 13 },

      { id: "w4_n23", itemId: "gayageum_jul", x: 21, y: 9 },
      { id: "w4_n24", itemId: "gayageum_jul", x: 17, y: 13 },

      { id: "w4_n25", itemId: "nachimban", x: 18, y: 2 },
      { id: "w4_n26", itemId: "nachimban", x: 21, y: 4 },
      { id: "w4_n27", itemId: "nachimban", x: 14, y: 12 },

      { id: "w4_n28", itemId: "geoul", x: 15, y: 9 },
      { id: "w4_n29", itemId: "geoul", x: 21, y: 2 },

      { id: "w4_n30", itemId: "wanggwan", x: 12, y: 9 },
      { id: "w4_n31", itemId: "wanggwan", x: 14, y: 2 },
      { id: "w4_n32", itemId: "wanggwan", x: 9, y: 20 },

      { id: "w4_n33", itemId: "buk_gajuk", x: 8, y: 14 },
      { id: "w4_n34", itemId: "buk_gajuk", x: 18, y: 7 },

      { id: "w4_n35", itemId: "hyang", x: 9, y: 2 },
      { id: "w4_n36", itemId: "hyang", x: 3, y: 14 },
      { id: "w4_n37", itemId: "hyang", x: 14, y: 22 },

      { id: "w4_n38", itemId: "byeolbit", x: 16, y: 3 },
      { id: "w4_n39", itemId: "byeolbit", x: 21, y: 1 },
      { id: "w4_n40", itemId: "byeolbit", x: 2, y: 1 }
    ],

    blueprints: [
      {
        id: "yeonmot_jeongja",
        order: 1,
        ko: "연못 정자",
        romanization: "yeonmot jeongja",
        en: "Lotus Pavilion",
        spriteType: "lotus_pavilion",
        x: 5,
        y: 19,
        descriptionEn: "An elevated royal banquet pavilion resting atop a stone island amidst blooming lotus waters.",
        rewardPhrase: {
          ko: "연못 위의 정자에서 풍경을 감상하세요.",
          romanization: "Yeonmot wi-ui jeongja-eseo punggyeong-eul gamsanghaseyo.",
          en: "Please admire the scenery from the pavilion over the lotus pond."
        },
        recipe: { yeonkkot: 2, sonamu: 1, ok: 1 }
      },
      {
        id: "sonamu_garden",
        order: 2,
        ko: "소나무 정원",
        romanization: "sonamu jeongwon",
        en: "Royal Pine Garden",
        spriteType: "pine_garden",
        x: 19,
        y: 19,
        descriptionEn: "A tranquil eastern garden bed shaded by sculpted royal pine trees and stone borders.",
        rewardPhrase: {
          ko: "푸른 소나무 정원을 천천히 걸어 보세요.",
          romanization: "Pureun sonamu jeongwon-eul cheoncheonhi georeo boseyo.",
          en: "Please take a slow walk through the evergreen pine garden."
        },
        recipe: { sonamu: 2, ok: 1, yeonkkot: 1 }
      },
      {
        id: "mujigae_dari",
        order: 3,
        ko: "무지개 다리",
        romanization: "mujigae dari",
        en: "Rainbow Arch Bridge",
        spriteType: "royal_bridge",
        x: 13,
        y: 17,
        descriptionEn: "A carved ceremonial stone arch monument standing beside the grand royal moat crossing.",
        rewardPhrase: {
          ko: "무지개 다리를 건너서 궁궐 안으로 들어가세요.",
          romanization: "Mujigae dari-reul geonneoseo gunggwol an-euro deureogaseyo.",
          en: "Please cross the rainbow bridge and enter the royal palace."
        },
        recipe: { ok: 2, dancheong: 2, geum: 1 }
      },
      {
        id: "cheonmundae",
        order: 4,
        ko: "천문대",
        romanization: "cheonmundae",
        en: "Royal Observatory",
        spriteType: "royal_observatory",
        x: 19,
        y: 3,
        descriptionEn: "A northeastern stone star-viewing deck equipped with celestial instruments and star charts.",
        rewardPhrase: {
          ko: "별빛이 빛나는 밤하늘을 함께 바라봅시다.",
          romanization: "Byeolbichi binnaneun bamhaneur-eul hamkke barabopsida.",
          en: "Let us gaze together at the night sky shining with starlight."
        },
        recipe: { byeolbit: 2, nachimban: 2, geoul: 1, durumari: 1 }
      },
      {
        id: "doseogwan",
        order: 5,
        ko: "집현전 도서관",
        romanization: "Jiphyeonjeon doseogwan",
        en: "Hall of Scholars",
        spriteType: "library",
        x: 3,
        y: 9,
        descriptionEn: "The famed royal academy where Joseon scholars compiled Hangul texts and royal chronicles.",
        rewardPhrase: {
          ko: "학자님께서 귀한 두루마리를 정성껏 읽으십니다.",
          romanization: "Hakjanim-kkeseo gwihan durumari-reul jeongseongkkeot ilgeusimnida.",
          en: "The royal scholar carefully reads the precious scroll."
        },
        recipe: { durumari: 2, buchae: 1, hyang: 1, sonamu: 1 }
      },
      {
        id: "eumakdang",
        order: 6,
        ko: "음악당",
        romanization: "eumakdang",
        en: "Court Music Hall",
        spriteType: "music_hall",
        x: 20,
        y: 9,
        descriptionEn: "An eastern timber hall resonating with silk-string gayageum melodies and ceremonial percussion.",
        rewardPhrase: {
          ko: "아름다운 가야금 연주를 조용히 들어 주시겠어요?",
          romanization: "Areumdaun gayageum yeonju-reul joyonghi deureo jusigesseoyo?",
          en: "Would you kindly listen quietly to the beautiful gayageum performance?"
        },
        recipe: { gayageum_jul: 2, buk_gajuk: 2, bidan: 1, buchae: 1 }
      },
      {
        id: "hoerang",
        order: 7,
        ko: "단청 회랑",
        romanization: "dancheong hoerang",
        en: "Painted Corridor",
        spriteType: "corridor",
        x: 8,
        y: 10,
        descriptionEn: "An ornate covered colonnade painted in vibrant five-color dancheong along the royal plaza.",
        rewardPhrase: {
          ko: "오색 단청이 그려진 회랑을 따라 걸어가십시오.",
          romanization: "Osaek dancheong-i geuryeojin hoerang-eul ttara georeogasipsio.",
          en: "Please walk along the corridor painted with five-color dancheong."
        },
        recipe: { dancheong: 3, bidan: 1, sonamu: 1 }
      },
      {
        id: "haesigye",
        order: 8,
        ko: "앙부일구 해시계",
        romanization: "Angbuilgu haesigye",
        en: "Royal Sundial",
        spriteType: "sundial",
        x: 14,
        y: 10,
        descriptionEn: "King Sejong's concave bronze sundial engineered to tell both the hour and season by sunlight.",
        rewardPhrase: {
          ko: "해시계 그림자를 보시면 지금 몇 시인지 알 수 있습니다.",
          romanization: "Haesigye geurimja-reul bosimyeon jigeum myeot si-inji al su isseumnida.",
          en: "If you look at the sundial shadow, you can tell what time it is now."
        },
        recipe: { nachimban: 2, geoul: 2, geum: 1 }
      },
      {
        id: "wang_buk",
        order: 9,
        ko: "왕의 북",
        romanization: "wang-ui buk",
        en: "Grand Royal Drum",
        spriteType: "royal_drum",
        x: 9,
        y: 13,
        descriptionEn: "A towering lacquered ceremonial drum sounded at dawn and royal court assemblies.",
        rewardPhrase: {
          ko: "큰 북소리가 울리면 모두 예를 갖추어 인사합니다.",
          romanization: "Keun buksori-ga ullimyeon modu ye-reul gatchueo insahamnida.",
          en: "When the grand drum resounds, everyone greets with proper courtesy."
        },
        recipe: { buk_gajuk: 2, gayageum_jul: 1, dancheong: 1, geum: 1 }
      },
      {
        id: "bonghwang_mun",
        order: 10,
        ko: "봉황 문",
        romanization: "bonghwang mun",
        en: "Phoenix Inner Gate",
        spriteType: "phoenix_gate",
        x: 11,
        y: 14,
        descriptionEn: "A vermilion royal gate adorned with gilded phoenix motifs opening onto the grand throne courtyard.",
        rewardPhrase: {
          ko: "수문장님께서 궁궐의 문을 든든하게 지키고 계십니다.",
          romanization: "Sumunjangnim-kkeseo gunggwol-ui mun-eul deundeunhage jikigo gyesimnida.",
          en: "The palace guardian steadfastly guards the gate of the royal palace."
        },
        recipe: { dancheong: 2, geum: 2, bidan: 2 }
      },
      {
        id: "geunjeongjeon",
        order: 11,
        ko: "근정전",
        romanization: "Geunjeongjeon",
        en: "Grand Throne Hall",
        spriteType: "throne_hall",
        x: 11,
        y: 8,
        descriptionEn: "The double-tiered heart of Gyeongbokgung where royal coronations and state affairs were held.",
        rewardPhrase: {
          ko: "전하께서 근정전에 오르시어 백성의 이야기를 들으셨습니다.",
          romanization: "Jeonha-kkeseo Geunjeongjeon-e oreusieo baekseong-ui iyagi-reul deureusyeotseumnida.",
          en: "His Majesty ascended to Geunjeongjeon and listened to the stories of the people."
        },
        recipe: { wanggwan: 2, geum: 2, ok: 2, bidan: 1 }
      },
      {
        id: "taepyeong_tap",
        order: 12,
        ko: "태평 성대 탑",
        romanization: "Taepyeong Seongdae Tap",
        en: "Grand Peace Monument",
        spriteType: "peace_monument",
        x: 13,
        y: 3,
        descriptionEn: "A luminous jade-and-gold monument crowning the northern terrace in honor of an era of peace.",
        rewardPhrase: {
          ko: "경복궁의 지혜와 문화를 끝까지 배워 주셔서 감사합니다!",
          romanization: "Gyeongbokgung-ui jihye-wa munhwa-reul kkeutkkaji baewo jusyeoseo gamsahamnida!",
          en: "Thank you for learning the wisdom and culture of Gyeongbokgung to the very end!"
        },
        recipe: { ok: 2, byeolbit: 2, hyang: 2, wanggwan: 1 }
      }
    ],

    decorations: [
      {
        id: "w4_dec_stone_lantern",
        ko: "석등",
        romanization: "seokdeung",
        en: "Palace Stone Lantern",
        spriteType: "decor_stone_lantern",
        recipe: { ok: 1, hyang: 1 }
      },
      {
        id: "w4_dec_lotus_basin",
        ko: "연꽃 화분",
        romanization: "yeonkkot hwabun",
        en: "Lotus Basin",
        spriteType: "decor_lotus_basin",
        recipe: { yeonkkot: 2, ok: 1 }
      },
      {
        id: "w4_dec_royal_pine",
        ko: "분재 소나무",
        romanization: "bunjae sonamu",
        en: "Royal Pine",
        spriteType: "decor_royal_pine",
        recipe: { sonamu: 2, ok: 1 }
      },
      {
        id: "w4_dec_silk_banner",
        ko: "비단 깃발",
        romanization: "bidan gitbal",
        en: "Silk Banner",
        spriteType: "decor_silk_banner",
        recipe: { bidan: 1, dancheong: 1, geum: 1 }
      }
    ],

    npcs: [
      {
        id: "w4_npc_1",
        ko: "집현전 학자",
        romanization: "Jiphyeonjeon Hakja",
        en: "Royal Scholar",
        x: 5,
        y: 8,
        outfitColor: "#4a5d8a",
        lines: [
          {
            ko: "경복궁에 오신 것을 진심으로 환영합니다.",
            romanization: "Gyeongbokgung-e osin geoseul jinsimeuro hwanyeonghamnida.",
            en: "We sincerely welcome you to Gyeongbokgung Royal Palace."
          },
          {
            ko: "학자님들께서는 집현전에서 두루마리를 펼치고 한글과 천문을 연구하셨습니다.",
            romanization: "Hakjanimdeulkkeseoneun Jiphyeonjeon-eseo durumari-reul pyeolchigo Hangeulgwa cheonmun-eul yeonguhasyeotseumnida.",
            en: "The royal scholars unrolled scrolls in Jiphyeonjeon and studied Hangul and astronomy."
          },
          {
            ko: "두루마리와 나침반을 모으시면 도서관과 천문대를 세우실 수 있습니다.",
            romanization: "Durumari-wa nachimban-eul moeusimyeon doseogwangwa cheonmundaereul seusil su isseumnida.",
            en: "If you gather scrolls and compasses, you will be able to build the library and observatory."
          }
        ]
      },
      {
        id: "w4_npc_2",
        ko: "궁중 악사",
        romanization: "Gungjung Aksa",
        en: "Court Musician",
        x: 18,
        y: 10,
        outfitColor: "#9c3d54",
        lines: [
          {
            ko: "아름다운 궁중 음악이 연못 위로 울려 퍼지고 있습니다.",
            romanization: "Areumdaun gungjung eumagi yeonmot wiro ullyeo peojigo isseumnida.",
            en: "Beautiful court music is echoing out across the lotus pond."
          },
          {
            ko: "가야금 줄을 조심스럽게 고른 뒤에 정성껏 연주해 보시겠어요?",
            romanization: "Gayageum jur-eul josimseureopge goreun dwie jeongseongkkeot yeonjuhae bosigesseoyo?",
            en: "After carefully tuning the gayageum strings, would you like to try playing earnestly?"
          },
          {
            ko: "북 가죽과 비단도 챙기시면 음악당과 왕의 북을 완성할 수 있어요.",
            romanization: "Buk gajukgwa bidando chaenggisimyeon eumakdanggwa wang-ui bugeul wanseonghal su isseoyo.",
            en: "If you also bring drum skin and silk, you can complete the music hall and royal drum."
          }
        ]
      },
      {
        id: "w4_npc_3",
        ko: "수문장",
        romanization: "Sumunjang",
        en: "Palace Guardian",
        x: 10,
        y: 18,
        outfitColor: "#b8423e",
        lines: [
          {
            ko: "안녕하십니까! 저는 경복궁의 문을 지키는 수문장입니다.",
            romanization: "Annyeonghasimnikka! Jeoneun Gyeongbokgung-ui mun-eul jikineun Sumunjang-imnida.",
            en: "Greetings! I am the palace guardian who protects the gates of Gyeongbokgung."
          },
          {
            ko: "무지개 다리를 건너 봉황 문과 근정전까지 차근차근 복원해 주십시오.",
            romanization: "Mujigae dari-reul geonneo Bonghwang mun-gwa Geunjeongjeon-kkaji chageunchageun bogwonhae jusipsio.",
            en: "Please cross the rainbow bridge and restore everything step by step up to Phoenix Gate and Geunjeongjeon."
          },
          {
            ko: "열두 개의 궁궐 유산을 모두 세우시면 북쪽 태평 성대 탑 너머 차원문이 열립니다.",
            romanization: "Yeoldu gae-ui gunggwol yusan-eul modu seusimyeon bukjjok Taepyeong Seongdae Tap neomeo chawonmuni yeollimnida.",
            en: "When you build all twelve palace landmarks, the portal beyond the northern Grand Peace Monument will open."
          }
        ]
      }
    ]
  };

  KW.registerWorld(world4);
})(window.KW = window.KW || {});
