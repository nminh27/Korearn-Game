(function (KW) {
  "use strict";

  var world2 = {
    id: "world2",
    order: 2,
    nameKo: "야시장",
    romanization: "Yasijang",
    nameEn: "Night Market",
    subtitleEn: "Level 2 · Korean Food, Numbers & Shopping",
    theme: {
      skyTop: "#191d3a",
      skyBottom: "#2d2852",
      ambientParticle: "lanterns",
      palette: {
        grassA: "#3a425e",
        grassB: "#323a54",
        pathA: "#5c556e",
        pathB: "#504a61",
        waterA: "#1f456e",
        waterB: "#18385c",
        bridge: "#8c5a3c",
        plazaA: "#6c637a",
        plazaB: "#60586d",
        accent: "#ff8c42",
        wallDark: "#262138",
        wallLight: "#494066"
      }
    },
    mapSize: 24,
    startPos: { x: 11, y: 12 },
    portalPos: { x: 20, y: 2 },
    tiles: [
      "wwwwwwwwwwwwwwwwwwwwwwww",
      "wt...pp...spps..t..ssstw",
      "w.pppppppppppppppppsss.w",
      "w...tpp...tpp...tpp.ss.w",
      "w....pp....pp....pp..t.w",
      "wwwwwbbwwwwbbwwwwbbwwwww",
      "wwwwwbbwwwwbbwwwwbbwwwww",
      "w.t..pp....pp....pp..t.w",
      "w..pppppppppppppppppp..w",
      "w..pppppppppppppppppp..w",
      "w....pp.t..pp..t.pp....w",
      "w....pp..ssssss..pp....w",
      "w.pppppppssssssppppppp.w",
      "w.pppppppssssssppppppp.w",
      "w....pp..ssssss..pp....w",
      "w.t..pp.tsssssst.pp.t..w",
      "w....pp....pp....pp...ww",
      "w..pppppppppppppppp...ww",
      "w..pppppppppppppppp.wwww",
      "w....pp....pp....pp.wwww",
      "w.t..pp.t..pp.t..pp.wwww",
      "w..........pp........www",
      "wt....t....pp...t....www",
      "wtttttttttttttttttttwwww"
    ],

    collectibles: {
      ssal: {
        id: "ssal",
        ko: "쌀",
        romanization: "ssal",
        en: "Rice",
        category: "Food",
        hangulBreakdown: "ㅆ (ss) + ㅏ (a) + ㄹ (l)",
        tip: "Uncooked rice is 쌀 (ssal), while cooked rice is 밥 (bap). Double consonant ㅆ is pronounced with extra tension.",
        icon: "rice",
        color: "#f5efe0"
      },
      tteok: {
        id: "tteok",
        ko: "떡",
        romanization: "tteok",
        en: "Rice Cake",
        category: "Food",
        hangulBreakdown: "ㄸ (tt) + ㅓ (eo) + ㄱ (k)",
        tip: "Chewy steamed rice cakes! Cylinder-shaped 가래떡 (garaetteok) is simmered in chili sauce to make spicy 떡볶이 (tteokbokki).",
        icon: "tteok",
        color: "#f2d6b3"
      },
      gim: {
        id: "gim",
        ko: "김",
        romanization: "gim",
        en: "Seaweed",
        category: "Food",
        hangulBreakdown: "ㄱ (g) + ㅣ (i) + ㅁ (m)",
        tip: "Roasted sheets of laver seaweed. Combine 김 (seaweed) + 밥 (cooked rice) to make 김밥 (gimbap)!",
        icon: "seaweed",
        color: "#2f5d46"
      },
      gochu: {
        id: "gochu",
        ko: "고추",
        romanization: "gochu",
        en: "Red Chili",
        category: "Food",
        hangulBreakdown: "고 (g+o) + 추 (ch+u)",
        tip: "Red chili peppers bring heat to night-market dishes and make 고추장 (gochujang), Korea's savory-sweet chili paste.",
        icon: "chili",
        color: "#e63946"
      },
      saengseon: {
        id: "saengseon",
        ko: "생선",
        romanization: "saengseon",
        en: "Fish",
        category: "Food",
        hangulBreakdown: "생 (s+ae+ng) + 선 (s+eo+n)",
        tip: "생선 means fish as food, while living fish in water are 물고기 (mulgogi). Ground fish makes steaming 어묵 (eomuk) skewers!",
        icon: "fish",
        color: "#5fa8d3"
      },
      gogi: {
        id: "gogi",
        ko: "고기",
        romanization: "gogi",
        en: "Meat",
        category: "Food",
        hangulBreakdown: "고 (g+o) + 기 (g+i)",
        tip: "Notice ㄱ sounds like a soft 'g' between vowels. Add 불 (fire) in front for 불고기 (bulgogi, fire-grilled marinated beef).",
        icon: "meat",
        color: "#c85a53"
      },
      mandu: {
        id: "mandu",
        ko: "만두",
        romanization: "mandu",
        en: "Dumpling",
        category: "Food",
        hangulBreakdown: "만 (m+a+n) + 두 (d+u)",
        tip: "Korean dumplings are served steamed (찐만두), pan-fried crispy (군만두), or in warm broth (만둣국).",
        icon: "dumpling",
        color: "#f3c98b"
      },
      cha: {
        id: "cha",
        ko: "차",
        romanization: "cha",
        en: "Roasted Tea",
        category: "Drink & Seasoning",
        hangulBreakdown: "ㅊ (ch) + ㅏ (a)",
        tip: "Aspirated ㅊ adds a crisp burst of air. In Korea, 차 includes tea leaves as well as roasted barley tea (보리차) and citron tea (유자차).",
        icon: "tea",
        color: "#7ea172"
      },
      kkul: {
        id: "kkul",
        ko: "꿀",
        romanization: "kkul",
        en: "Honey",
        category: "Drink & Seasoning",
        hangulBreakdown: "ㄲ (kk) + ㅜ (u) + ㄹ (l)",
        tip: "Tense ㄲ starts sharply without a puff of air. Sweet honey fills warm street-market 호떡 (hotteok) pancakes!",
        icon: "honey",
        color: "#f4a226"
      },
      sogeum: {
        id: "sogeum",
        ko: "소금",
        romanization: "sogeum",
        en: "Sea Salt",
        category: "Drink & Seasoning",
        hangulBreakdown: "소 (s+o) + 금 (g+eu+m)",
        tip: "Sun-dried sea salt from Korea's tidal flats. To say vowel ㅡ (eu), pull your lips flat as if smiling while voicing 'oo'.",
        icon: "salt",
        color: "#dce4ee"
      },
      geureut: {
        id: "geureut",
        ko: "그릇",
        romanization: "geureut",
        en: "Ceramic Bowl",
        category: "Utensils",
        hangulBreakdown: "그 (g+eu) + 릇 (r+eu+t)",
        tip: "When ㅅ sits at the bottom of a syllable (받침), it closes cleanly as a 't' sound. 한 그릇 also counts 'one bowl' of food!",
        icon: "bowl",
        color: "#8d99ae"
      },
      jeotgarak: {
        id: "jeotgarak",
        ko: "젓가락",
        romanization: "jeotgarak",
        en: "Chopsticks",
        category: "Utensils",
        hangulBreakdown: "젓 (j+eo+t) + 가 (g+a) + 락 (r+a+k)",
        tip: "Korean chopsticks are traditionally flat metal rather than wood or plastic. Together with a spoon (숟가락), the set is called 수저 (sujeo).",
        icon: "chopsticks",
        color: "#b5835a"
      },
      jeongu: {
        id: "jeongu",
        ko: "전구",
        romanization: "jeongu",
        en: "Market Light Bulb",
        category: "Market Gear",
        hangulBreakdown: "전 (j+eo+n) + 구 (g+u)",
        tip: "Literally 'electric sphere' (전기 + 구). Warm glowing bulbs strung across night stalls light up Korea's late-evening street markets.",
        icon: "bulb",
        color: "#ffd166"
      },
      cheonmak: {
        id: "cheonmak",
        ko: "천막",
        romanization: "cheonmak",
        en: "Stall Awning",
        category: "Market Gear",
        hangulBreakdown: "천 (ch+eo+n) + 막 (m+a+k)",
        tip: "Bright canvas awnings give 포장마차 (pojangmacha, covered street stalls) their iconic cozy shelter for eating and chatting at night.",
        icon: "awning",
        color: "#ff7f50"
      },
      dongjeon: {
        id: "dongjeon",
        ko: "동전",
        romanization: "dongjeon",
        en: "Brass Coin",
        category: "Market Gear",
        hangulBreakdown: "동 (d+o+ng) + 전 (j+eo+n)",
        tip: "Prices at Korean markets use Sino-Korean numbers plus 원 (won), like 천 원 (1,000 won) or 오천 원 (5,000 won).",
        icon: "coin",
        color: "#eab308"
      }
    },

    resourceNodes: [
      { id: "w2_n1", itemId: "jeongu", x: 6, y: 5 },
      { id: "w2_n2", itemId: "jeongu", x: 12, y: 10 },
      { id: "w2_n3", itemId: "jeongu", x: 17, y: 15 },
      { id: "w2_n4", itemId: "jeongu", x: 18, y: 2 },

      { id: "w2_n5", itemId: "dongjeon", x: 5, y: 13 },
      { id: "w2_n6", itemId: "dongjeon", x: 11, y: 19 },
      { id: "w2_n7", itemId: "dongjeon", x: 17, y: 6 },
      { id: "w2_n8", itemId: "dongjeon", x: 21, y: 13 },

      { id: "w2_n9", itemId: "cheonmak", x: 2, y: 9 },
      { id: "w2_n10", itemId: "cheonmak", x: 13, y: 21 },
      { id: "w2_n11", itemId: "cheonmak", x: 19, y: 8 },

      { id: "w2_n12", itemId: "geureut", x: 10, y: 13 },
      { id: "w2_n13", itemId: "geureut", x: 21, y: 10 },
      { id: "w2_n14", itemId: "geureut", x: 4, y: 8 },

      { id: "w2_n15", itemId: "kkul", x: 6, y: 20 },
      { id: "w2_n16", itemId: "kkul", x: 15, y: 8 },
      { id: "w2_n17", itemId: "kkul", x: 22, y: 14 },

      { id: "w2_n18", itemId: "ssal", x: 2, y: 11 },
      { id: "w2_n19", itemId: "ssal", x: 9, y: 21 },
      { id: "w2_n20", itemId: "ssal", x: 14, y: 1 },

      { id: "w2_n21", itemId: "tteok", x: 1, y: 15 },
      { id: "w2_n22", itemId: "tteok", x: 10, y: 18 },
      { id: "w2_n23", itemId: "tteok", x: 15, y: 4 },

      { id: "w2_n24", itemId: "saengseon", x: 2, y: 2 },
      { id: "w2_n25", itemId: "saengseon", x: 11, y: 5 },
      { id: "w2_n26", itemId: "saengseon", x: 19, y: 17 },

      { id: "w2_n27", itemId: "cha", x: 21, y: 15 },
      { id: "w2_n28", itemId: "cha", x: 20, y: 14 },
      { id: "w2_n29", itemId: "cha", x: 4, y: 2 },

      { id: "w2_n30", itemId: "sogeum", x: 7, y: 3 },
      { id: "w2_n31", itemId: "sogeum", x: 12, y: 6 },
      { id: "w2_n32", itemId: "sogeum", x: 18, y: 19 },

      { id: "w2_n33", itemId: "gim", x: 1, y: 13 },
      { id: "w2_n34", itemId: "gim", x: 12, y: 2 },

      { id: "w2_n35", itemId: "gochu", x: 4, y: 16 },
      { id: "w2_n36", itemId: "gochu", x: 16, y: 9 },

      { id: "w2_n37", itemId: "gogi", x: 6, y: 8 },
      { id: "w2_n38", itemId: "gogi", x: 16, y: 12 },

      { id: "w2_n39", itemId: "mandu", x: 9, y: 9 },
      { id: "w2_n40", itemId: "mandu", x: 13, y: 12 },

      { id: "w2_n41", itemId: "jeotgarak", x: 12, y: 15 },
      { id: "w2_n42", itemId: "jeotgarak", x: 4, y: 12 }
    ],

    blueprints: [
      {
        id: "gimbap_gage",
        order: 1,
        ko: "김밥 가게",
        romanization: "Gimbap Gage",
        en: "Gimbap Stall",
        spriteType: "stall_gimbap",
        x: 3,
        y: 11,
        descriptionEn: "A bustling counter rolling fresh rice, beef, and crisp vegetables in toasted seaweed.",
        rewardPhrase: {
          ko: "김밥 두 줄 주세요.",
          romanization: "Gimbap du jul juseyo.",
          en: "Please give me two rolls of gimbap."
        },
        recipe: { ssal: 2, gim: 2, gogi: 1, cheonmak: 1 }
      },
      {
        id: "tteokbokki_cart",
        order: 2,
        ko: "떡볶이 포장마차",
        romanization: "Tteokbokki Pojangmacha",
        en: "Tteokbokki Cart",
        spriteType: "stall_tteokbokki",
        x: 3,
        y: 14,
        descriptionEn: "A glowing red street cart simmering chewy rice cakes in sweet-spicy chili sauce.",
        rewardPhrase: {
          ko: "떡볶이 일 인분 얼마예요?",
          romanization: "Tteokbokki il inbun eolmayeyo?",
          en: "How much is one serving of tteokbokki?"
        },
        recipe: { tteok: 2, gochu: 2, gim: 1, cheonmak: 1 }
      },
      {
        id: "mandu_jip",
        order: 3,
        ko: "만두 집",
        romanization: "Mandu Jip",
        en: "Dumpling House",
        spriteType: "stall_mandu",
        x: 8,
        y: 7,
        descriptionEn: "Bamboo steamers rising with fragrant savory dumplings along the market avenue.",
        rewardPhrase: {
          ko: "고기만두 다섯 개 주세요.",
          romanization: "Gogimandu daseot gae juseyo.",
          en: "Please give me five meat dumplings."
        },
        recipe: { mandu: 2, gogi: 2, gochu: 1, geureut: 1 }
      },
      {
        id: "eomuk_bar",
        order: 4,
        ko: "어묵 바",
        romanization: "Eomuk Ba",
        en: "Fish Cake Stand",
        spriteType: "stall_eomuk",
        x: 8,
        y: 3,
        descriptionEn: "A harbor-side stand serving skewered fish cakes in hot, comforting kelp broth.",
        rewardPhrase: {
          ko: "뜨거운 어묵 세 꼬치 주세요.",
          romanization: "Tteugeoun eomuk se kkochi juseyo.",
          en: "Please give me three skewers of hot fish cake."
        },
        recipe: { saengseon: 2, sogeum: 2, jeotgarak: 1, geureut: 1 }
      },
      {
        id: "hotteok_cart",
        order: 5,
        ko: "호떡 수레",
        romanization: "Hotteok Sure",
        en: "Hotteok Cart",
        spriteType: "stall_hotteok",
        x: 8,
        y: 19,
        descriptionEn: "A sizzling griddle cart flipping golden sweet pancakes filled with molten honey.",
        rewardPhrase: {
          ko: "꿀 호떡 한 개에 이천 원이에요.",
          romanization: "Kkul hotteok han gae-e icheon won-ieyo.",
          en: "One honey hotteok is two thousand won."
        },
        recipe: { kkul: 2, tteok: 1, dongjeon: 2 }
      },
      {
        id: "chatjip",
        order: 6,
        ko: "전통 찻집",
        romanization: "Jeontong Chatjip",
        en: "Night Teahouse",
        spriteType: "teahouse_night",
        x: 20,
        y: 11,
        descriptionEn: "A lantern-lit wooden teahouse pouring roasted barley, jujube, and honey citron teas.",
        rewardPhrase: {
          ko: "따뜻한 차 두 잔 주문할게요.",
          romanization: "Ttatteuthan cha du jan jumunhalgeyo.",
          en: "I will order two cups of warm tea."
        },
        recipe: { cha: 2, kkul: 2, geureut: 2 }
      },
      {
        id: "gwail_stand",
        order: 7,
        ko: "과일 가판대",
        romanization: "Gwail Gapandae",
        en: "Fruit Stand",
        spriteType: "stall_fruit",
        x: 14,
        y: 7,
        descriptionEn: "A colorful open-air produce stand stacked with sweet glazed fruits and chilled tea cups.",
        rewardPhrase: {
          ko: "사과 네 개랑 귤 여섯 개 주세요.",
          romanization: "Sagwa ne gae-rang gyul yeoseot gae juseyo.",
          en: "Please give me four apples and six tangerines."
        },
        recipe: { kkul: 1, cha: 1, cheonmak: 2, dongjeon: 1 }
      },
      {
        id: "lantern_arch",
        order: 8,
        ko: "등불 아치",
        romanization: "Deungbul Achi",
        en: "Lantern Archway",
        spriteType: "lantern_arch",
        x: 10,
        y: 16,
        descriptionEn: "An overhead festoon archway draped in warm bulbs welcoming hungry night strollers.",
        rewardPhrase: {
          ko: "여기가 야시장 입구예요.",
          romanization: "Yeogiga yasijang ipguyeyo.",
          en: "Here is the night market entrance."
        },
        recipe: { jeongu: 3, cheonmak: 1, dongjeon: 1 }
      },
      {
        id: "siktak_madang",
        order: 9,
        ko: "식탁 마당",
        romanization: "Siktak Madang",
        en: "Dining Plaza",
        spriteType: "dining_plaza",
        x: 13,
        y: 14,
        descriptionEn: "A lively communal courtyard of shared tables, clinking chopsticks, and steaming bowls.",
        rewardPhrase: {
          ko: "여기 자리 있어요? 셋이서 먹을게요.",
          romanization: "Yeogi jari isseoyo? Sesiseo meogeulgeyo.",
          en: "Is this seat available? Three of us will eat here."
        },
        recipe: { ssal: 1, mandu: 1, geureut: 2, jeotgarak: 2 }
      },
      {
        id: "norae_mudae",
        order: 10,
        ko: "노래 무대",
        romanization: "Norae Mudae",
        en: "Busking Stage",
        spriteType: "busking_stage",
        x: 9,
        y: 12,
        descriptionEn: "An evening performance deck where acoustic musicians gather crowds beneath glowing lights.",
        rewardPhrase: {
          ko: "오늘 밤 여덟 시에 공연 시작해요!",
          romanization: "Oneul bam yeodeol si-e gongyeon sijakhaeyo!",
          en: "Tonight at eight o'clock, the show begins!"
        },
        recipe: { jeongu: 2, cheonmak: 2, dongjeon: 2 }
      },
      {
        id: "neon_sign",
        order: 11,
        ko: "야시장 간판",
        romanization: "Yasijang Ganpan",
        en: "Neon Market Sign",
        spriteType: "market_sign",
        x: 14,
        y: 11,
        descriptionEn: "A bright retro-neon Hangul signboard shining across the festival square.",
        rewardPhrase: {
          ko: "모두 합쳐서 만 원이에요. 카드 돼요?",
          romanization: "Modu hapchyeoseo man won-ieyo. Kadeu dwaeyo?",
          en: "Altogether it is ten thousand won. Do you take card?"
        },
        recipe: { jeongu: 3, dongjeon: 2 }
      },
      {
        id: "hanggu_mun",
        order: 12,
        ko: "항구 문",
        romanization: "Hanggu Mun",
        en: "Harbor Gate",
        spriteType: "harbor_gate",
        x: 19,
        y: 3,
        descriptionEn: "An illuminated waterfront gate overlooking the harbor pier and the portal beyond.",
        rewardPhrase: {
          ko: "야시장에서 맛있는 거 많이 샀어요!",
          romanization: "Yasijang-eseo masinneun geo mani sasseoyo!",
          en: "I bought lots of delicious things at the night market!"
        },
        recipe: { jeongu: 2, saengseon: 1, sogeum: 1, dongjeon: 2 }
      }
    ],

    decorations: [
      {
        id: "w2_dec_string_lamp",
        ko: "전구 줄",
        romanization: "jeongu jul",
        en: "Neon String Lamp",
        spriteType: "decor_string_lamp",
        recipe: { jeongu: 1, dongjeon: 1 }
      },
      {
        id: "w2_dec_street_table",
        ko: "포장마차 테이블",
        romanization: "pojangmacha teibeul",
        en: "Street Table",
        spriteType: "decor_street_table",
        recipe: { geureut: 1, jeotgarak: 1 }
      },
      {
        id: "w2_dec_potted_bamboo",
        ko: "화분",
        romanization: "hwabun",
        en: "Potted Bamboo",
        spriteType: "decor_potted_bamboo",
        recipe: { cha: 1, geureut: 1 }
      },
      {
        id: "w2_dec_market_banner",
        ko: "시장 깃발",
        romanization: "sijang gitbal",
        en: "Market Banner",
        spriteType: "decor_market_banner",
        recipe: { cheonmak: 1, jeongu: 1 }
      }
    ],

    npcs: [
      {
        id: "w2_npc_1",
        ko: "이모님",
        romanization: "Imonim",
        en: "Auntie Chef",
        x: 7,
        y: 12,
        outfitColor: "#e06d53",
        lines: [
          {
            ko: "어서 오세요! 야시장에 잘 왔어요.",
            romanization: "Eoseo oseyo! Yasijang-e jal wasseoyo.",
            en: "Welcome! You came to the right place at the night market."
          },
          {
            ko: "떡볶이랑 김밥은 일 인분씩 주문할 수 있어요.",
            romanization: "Tteokbokki-rang gimbap-eun il inbun-ssik jumunhal su isseoyo.",
            en: "You can order tteokbokki and gimbap one serving at a time."
          },
          {
            ko: "매운 걸 좋아하면 고추를 많이 모아 보세요!",
            romanization: "Maeun geol joahamyeon gochu-reul mani moa boseyo!",
            en: "If you like spicy food, try gathering lots of red chilies!"
          }
        ]
      },
      {
        id: "w2_npc_2",
        ko: "거리 가수",
        romanization: "Geori Gasu",
        en: "Street Musician",
        x: 11,
        y: 14,
        outfitColor: "#6c63ff",
        lines: [
          {
            ko: "밤하늘 아래서 노래하면 기분이 정말 좋아요.",
            romanization: "Bamhaneul arae-seo noraehamyeon gibuni jeongmal joayo.",
            en: "Singing under the night sky feels wonderful."
          },
          {
            ko: "전구랑 천막을 모아서 노래 무대를 지어 주세요!",
            romanization: "Jeongu-rang cheonmak-eul moaseo norae mudae-reul jieo juseyo!",
            en: "Please gather light bulbs and awnings to build the busking stage!"
          },
          {
            ko: "공연은 저녁 여덟 시에 시작해요. 하나, 둘, 셋!",
            romanization: "Gongyeon-eun jeonyeok yeodeol si-e sijakhaeyo. Hana, dul, set!",
            en: "The show starts at eight in the evening. One, two, three!"
          }
        ]
      },
      {
        id: "w2_npc_3",
        ko: "상인",
        romanization: "Sangin",
        en: "Friendly Merchant",
        x: 15,
        y: 9,
        outfitColor: "#2a9d8f",
        lines: [
          {
            ko: "물건 살 때는 '얼마예요?'라고 물어보세요.",
            romanization: "Mulgeon sal ttaeneun 'Eolmayeyo?'rago mureoboseyo.",
            en: "When buying something, try asking 'How much is it?'"
          },
          {
            ko: "동전이 부족하면 항구 산책로를 둘러보세요.",
            romanization: "Dongjeon-i bujokhamyeon hanggu sanchaekno-reul dulleoboseyo.",
            en: "If you're short on coins, check around the harbor boardwalk."
          },
          {
            ko: "포장마차에는 두 개, 세 개처럼 고유어 숫자를 자주 써요.",
            romanization: "Pojangmacha-eneun du gae, se gae-cheoreom goyueo sutja-reul jaju sseoyo.",
            en: "At street stalls, we often use native Korean numbers like two or three items."
          }
        ]
      }
    ]
  };

  KW.registerWorld(world2);
})(window.KW = window.KW || {});
