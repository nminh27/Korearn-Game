(function (KW) {
  "use strict";

  /**
   * Hangul Guide & Korean Curriculum Reference for 한글 마을 (Hangul Maeul).
   * Consumed by src/ui/codexModal.js to render interactive Hangul charts,
   * syllable block builders, categorized practical phrases, and per-world notes.
   */
  KW.HANGUL_GUIDE = {
    consonants: [
      {
        jamo: "ㄱ",
        type: "basic",
        nameKo: "기역",
        romanization: "g / k",
        soundEn: "Soft 'g' as in 'go' at the start; light 'k' between vowels.",
        finalSound: "k (unreleased stop, as in 'book' without releasing air)",
        exampleKo: "가방",
        exampleRom: "gabang",
        exampleEn: "Bag",
        mnemonic: "Shaped like a tongue raised to the back of the mouth—or a carpenter's 'gun' / angle."
      },
      {
        jamo: "ㄴ",
        type: "basic",
        nameKo: "니은",
        romanization: "n",
        soundEn: "Clear 'n' as in 'noon'.",
        finalSound: "n (nasal 'n' at the end of a syllable)",
        exampleKo: "나무",
        exampleRom: "namu",
        exampleEn: "Tree / Wood",
        mnemonic: "Looks like the tongue tip touching the upper ridge behind your teeth—and like an 'L' lying down for 'n'."
      },
      {
        jamo: "ㄷ",
        type: "basic",
        nameKo: "디귿",
        romanization: "d / t",
        soundEn: "Soft 'd' as in 'door'; slightly crisper at the start of a word.",
        finalSound: "t (unreleased stop)",
        exampleKo: "돌",
        exampleRom: "dol",
        exampleEn: "Stone",
        mnemonic: "Looks like a 'D'oorway frame—remember 'd' for door."
      },
      {
        jamo: "ㄹ",
        type: "basic",
        nameKo: "리을",
        romanization: "r / l",
        soundEn: "Quick tapped 'r' between vowels (like Spanish 'pero').",
        finalSound: "l (smooth 'l' with tongue tip on the roof of the mouth)",
        exampleKo: "물",
        exampleRom: "mul",
        exampleEn: "Water",
        mnemonic: "Winds back and forth like a 'r'attlesnake or 'l'adder."
      },
      {
        jamo: "ㅁ",
        type: "basic",
        nameKo: "미음",
        romanization: "m",
        soundEn: "Crisp 'm' as in 'moon'.",
        finalSound: "m (closed-lip 'm')",
        exampleKo: "마을",
        exampleRom: "maeul",
        exampleEn: "Village",
        mnemonic: "A closed square shaped like a 'm'outh—and in fact it looks like the box for mouth!"
      },
      {
        jamo: "ㅂ",
        type: "basic",
        nameKo: "비읍",
        romanization: "b / p",
        soundEn: "Soft 'b' as in 'boat'; lightly unaspirated.",
        finalSound: "p (unreleased lip stop)",
        exampleKo: "불",
        exampleRom: "bul",
        exampleEn: "Fire / Light",
        mnemonic: "Shaped like a 'b'ucket filled halfway with water."
      },
      {
        jamo: "ㅅ",
        type: "basic",
        nameKo: "시옷",
        romanization: "s",
        soundEn: "Gentle 's' as in 'sun' (becomes 'sh' before 이, 야, 여, 요, 유).",
        finalSound: "t (unreleased stop, like ㄷ)",
        exampleKo: "산",
        exampleRom: "san",
        exampleEn: "Mountain",
        mnemonic: "Looks like a person 's'tanding or a pointed 's'ummit (산 means mountain!)."
      },
      {
        jamo: "ㅇ",
        type: "basic",
        nameKo: "이응",
        romanization: "— / ng",
        soundEn: "Completely silent at the start of a syllable—acts as a placeholder before vowels.",
        finalSound: "ng (as in 'song')",
        exampleKo: "아이",
        exampleRom: "ai",
        exampleEn: "Child",
        mnemonic: "A round zero ('0'): zero sound at the beginning, open 'ng' resonance at the bottom."
      },
      {
        jamo: "ㅈ",
        type: "basic",
        nameKo: "지읒",
        romanization: "j",
        soundEn: "Soft 'j' as in 'jam' (without heavy breath).",
        finalSound: "t (unreleased stop)",
        exampleKo: "집",
        exampleRom: "jip",
        exampleEn: "House",
        mnemonic: "Like ㅅ (person) wearing a hat, or a 'j'ug resting on legs."
      },
      {
        jamo: "ㅊ",
        type: "basic",
        nameKo: "치읓",
        romanization: "ch",
        soundEn: "Strong breathy 'ch' as in 'chair' (aspirated version of ㅈ).",
        finalSound: "t (unreleased stop)",
        exampleKo: "차",
        exampleRom: "cha",
        exampleEn: "Tea",
        mnemonic: "ㅈ with an extra top stroke representing a puff of breath: j -> ch."
      },
      {
        jamo: "ㅋ",
        type: "basic",
        nameKo: "키읔",
        romanization: "k",
        soundEn: "Strong breathy 'k' as in 'kite' (aspirated version of ㄱ).",
        finalSound: "k (unreleased stop)",
        exampleKo: "코",
        exampleRom: "ko",
        exampleEn: "Nose",
        mnemonic: "ㄱ with an extra horizontal bar for extra air: g -> k."
      },
      {
        jamo: "ㅌ",
        type: "basic",
        nameKo: "티읕",
        romanization: "t",
        soundEn: "Strong breathy 't' as in 'top' (aspirated version of ㄷ).",
        finalSound: "t (unreleased stop)",
        exampleKo: "토끼",
        exampleRom: "tokki",
        exampleEn: "Rabbit",
        mnemonic: "ㄷ with an extra middle bar for extra breath: d -> t."
      },
      {
        jamo: "ㅍ",
        type: "basic",
        nameKo: "피읖",
        romanization: "p",
        soundEn: "Strong breathy 'p' as in 'park' (aspirated version of ㅂ).",
        finalSound: "p (unreleased stop)",
        exampleKo: "풀",
        exampleRom: "pul",
        exampleEn: "Grass / Herb",
        mnemonic: "Looks like a Roman 'P'illar gate or two posts holding a roof: b -> p."
      },
      {
        jamo: "ㅎ",
        type: "basic",
        nameKo: "히읗",
        romanization: "h",
        soundEn: "Breathy 'h' as in 'hat'.",
        finalSound: "t (silent before vowels; merges with ㄱ/ㄷ/ㅂ/ㅈ to make them aspirated)",
        exampleKo: "하늘",
        exampleRom: "haneul",
        exampleEn: "Sky",
        mnemonic: "A person wearing a 'h'at (top stroke + brim over a round head ㅇ)."
      },
      {
        jamo: "ㄲ",
        type: "double",
        nameKo: "쌍기역",
        romanization: "kk",
        soundEn: "Tense, crisp 'k' with no puff of air—like 'k' in 'sky'.",
        finalSound: "k (unreleased stop)",
        exampleKo: "꽃",
        exampleRom: "kkot",
        exampleEn: "Flower",
        mnemonic: "Twin ㄱs pressed together: hold tension in your throat and release cleanly without breath."
      },
      {
        jamo: "ㄸ",
        type: "double",
        nameKo: "쌍디귿",
        romanization: "tt",
        soundEn: "Tense, firm 't' with no puff of air—like 't' in 'stop'.",
        finalSound: "Not used as a final consonant (batchim) in standard words.",
        exampleKo: "떡",
        exampleRom: "tteok",
        exampleEn: "Rice Cake",
        mnemonic: "Twin ㄷs locked side by side—snap the tongue firmly with zero breath."
      },
      {
        jamo: "ㅃ",
        type: "double",
        nameKo: "쌍비읍",
        romanization: "pp",
        soundEn: "Tense, firm 'p' with no puff of air—like 'p' in 'spin'.",
        finalSound: "Not used as a final consonant (batchim) in standard words.",
        exampleKo: "빵",
        exampleRom: "ppang",
        exampleEn: "Bread",
        mnemonic: "Twin ㅂs sealed together—press your lips tightly before popping open."
      },
      {
        jamo: "ㅆ",
        type: "double",
        nameKo: "쌍시옷",
        romanization: "ss",
        soundEn: "Sharp, hissed 'ss' as in 'hiss' (stronger and tighter than ㅅ).",
        finalSound: "t (unreleased stop, like ㅅ)",
        exampleKo: "쌀",
        exampleRom: "ssal",
        exampleEn: "Uncooked Rice",
        mnemonic: "Twin ㅅs: double the sharpness of a single 's'."
      },
      {
        jamo: "ㅉ",
        type: "double",
        nameKo: "쌍지읒",
        romanization: "jj",
        soundEn: "Tense, sharp 'jj' with zero breath—harder than ㅈ.",
        finalSound: "Not used as a final consonant (batchim) in standard words.",
        exampleKo: "찌개",
        exampleRom: "jjigae",
        exampleEn: "Stew",
        mnemonic: "Twin ㅈs side by side—squeeze the sound forward sharply without air."
      }
    ],

    vowels: [
      {
        jamo: "ㅏ",
        type: "basic",
        romanization: "a",
        soundEn: "'ah' as in 'father'.",
        exampleKo: "바다",
        exampleRom: "bada",
        exampleEn: "Sea",
        strokeNote: "Vertical line, tick pointing RIGHT (bright/outward vowel: 1 down, 2 right)."
      },
      {
        jamo: "ㅑ",
        type: "basic",
        romanization: "ya",
        soundEn: "'yah' as in 'yard'.",
        exampleKo: "야시장",
        exampleRom: "yasijang",
        exampleEn: "Night Market",
        strokeNote: "Like ㅏ with TWO right ticks—adding a second tick adds a 'y' glide."
      },
      {
        jamo: "ㅓ",
        type: "basic",
        romanization: "eo",
        soundEn: "Open 'uh/aw' as in 'cup' or 'song' (relaxed jaw, unrounded lips).",
        exampleKo: "서울",
        exampleRom: "Seoul",
        exampleEn: "Seoul",
        strokeNote: "Vertical line, tick pointing LEFT (dark/inward vowel: 1 left, 2 down)."
      },
      {
        jamo: "ㅕ",
        type: "basic",
        romanization: "yeo",
        soundEn: "'yuh' as in 'young'.",
        exampleKo: "여름",
        exampleRom: "yeoreum",
        exampleEn: "Summer",
        strokeNote: "Like ㅓ with TWO left ticks—second tick adds the 'y' glide."
      },
      {
        jamo: "ㅗ",
        type: "basic",
        romanization: "o",
        soundEn: "Rounded 'oh' as in 'go' (keep lips round).",
        exampleKo: "고추",
        exampleRom: "gochu",
        exampleEn: "Chili Pepper",
        strokeNote: "Horizontal base line with short tick pointing UP (bright vowel: 1 up, 2 across)."
      },
      {
        jamo: "ㅛ",
        type: "basic",
        romanization: "yo",
        soundEn: "'yo' as in 'yoga'.",
        exampleKo: "요리",
        exampleRom: "yori",
        exampleEn: "Cooking",
        strokeNote: "Like ㅗ with TWO upward ticks—sits beneath a consonant."
      },
      {
        jamo: "ㅜ",
        type: "basic",
        romanization: "u",
        soundEn: "'oo' as in 'moon' (tightly rounded lips).",
        exampleKo: "우물",
        exampleRom: "umul",
        exampleEn: "Well",
        strokeNote: "Horizontal top line with short tick pointing DOWN (1 across, 2 down)."
      },
      {
        jamo: "ㅠ",
        type: "basic",
        romanization: "yu",
        soundEn: "'yoo' as in 'you'.",
        exampleKo: "유리",
        exampleRom: "yuri",
        exampleEn: "Glass",
        strokeNote: "Like ㅜ with TWO downward ticks—sits beneath a consonant."
      },
      {
        jamo: "ㅡ",
        type: "basic",
        romanization: "eu",
        soundEn: "Flat 'uh' made with lips pulled flat (like saying 'oo' while smiling).",
        exampleKo: "그릇",
        exampleRom: "geureut",
        exampleEn: "Bowl",
        strokeNote: "Single flat horizontal stroke (left to right), symbolizing Earth."
      },
      {
        jamo: "ㅣ",
        type: "basic",
        romanization: "i",
        soundEn: "'ee' as in 'tree'.",
        exampleKo: "김치",
        exampleRom: "gimchi",
        exampleEn: "Kimchi",
        strokeNote: "Single straight vertical stroke (top to bottom), symbolizing Human."
      },
      {
        jamo: "ㅐ",
        type: "compound",
        romanization: "ae",
        soundEn: "'eh' as in 'bed' or 'care' (historically slightly more open than ㅔ).",
        exampleKo: "새",
        exampleRom: "sae",
        exampleEn: "Bird",
        strokeNote: "Combines ㅏ + ㅣ into an H-like shape; placed to the right of the initial consonant."
      },
      {
        jamo: "ㅔ",
        type: "compound",
        romanization: "e",
        soundEn: "'eh' as in 'bet' (in modern Seoul Korean, sounds nearly identical to ㅐ).",
        exampleKo: "세상",
        exampleRom: "sesang",
        exampleEn: "World",
        strokeNote: "Combines ㅓ + ㅣ; tick points left inside the vertical bars."
      },
      {
        jamo: "ㅘ",
        type: "compound",
        romanization: "wa",
        soundEn: "'wah' as in 'water' (smooth glide from ㅗ into ㅏ).",
        exampleKo: "과일",
        exampleRom: "gwail",
        exampleEn: "Fruit",
        strokeNote: "Combines ㅗ (under the consonant) + ㅏ (to the right), wrapping around the initial consonant."
      },
      {
        jamo: "ㅝ",
        type: "compound",
        romanization: "wo",
        soundEn: "'wuh' as in 'wonder' (smooth glide from ㅜ into ㅓ).",
        exampleKo: "원",
        exampleRom: "won",
        exampleEn: "Won (Korean Currency)",
        strokeNote: "Combines ㅜ (under the consonant) + ㅓ (to the right)."
      },
      {
        jamo: "ㅢ",
        type: "compound",
        romanization: "ui",
        soundEn: "Quick glide 'eu-i' (often sounds like 'e' in the possessive particle 의, or 'i' in word-medial position).",
        exampleKo: "의자",
        exampleRom: "uija",
        exampleEn: "Chair",
        strokeNote: "Combines ㅡ (horizontal) + ㅣ (vertical), wrapping cleanly around the initial consonant."
      }
    ],

    syllableBlocks: [
      {
        pattern: "CV (Side-by-Side)",
        title: "Consonant + Vertical Vowel",
        description: "Hangul letters aren't written in a straight line—they pack into neat square syllable blocks. When a vowel has a tall vertical stroke (ㅏ, ㅓ, ㅣ, ㅐ, ㅔ), the vowel stands to the RIGHT of the initial consonant.",
        examples: [
          {
            ko: "가",
            romanization: "ga",
            en: "go (stem) / 'ga' syllable",
            breakdown: "ㄱ (g) + ㅏ (a)"
          },
          {
            ko: "나",
            romanization: "na",
            en: "I / me (casual)",
            breakdown: "ㄴ (n) + ㅏ (a)"
          },
          {
            ko: "차",
            romanization: "cha",
            en: "tea",
            breakdown: "ㅊ (ch) + ㅏ (a)"
          }
        ]
      },
      {
        pattern: "CV (Stacked)",
        title: "Consonant + Horizontal Vowel",
        description: "When a vowel is flat and horizontal (ㅗ, ㅜ, ㅡ, ㅛ, ㅠ), the initial consonant sits on TOP and the vowel rests underneath it like a foundation.",
        examples: [
          {
            ko: "무",
            romanization: "mu",
            en: "radish (also 'mu' in 나무, tree)",
            breakdown: "ㅁ (m) + ㅜ (u)"
          },
          {
            ko: "소",
            romanization: "so",
            en: "cow",
            breakdown: "ㅅ (s) + ㅗ (o)"
          },
          {
            ko: "고",
            romanization: "go",
            en: "'and' / high ('go' in 고추)",
            breakdown: "ㄱ (g) + ㅗ (o)"
          }
        ]
      },
      {
        pattern: "CVC (Batchim)",
        title: "Consonant + Vowel + Final Consonant",
        description: "A syllable can also end with a bottom consonant called 받침 (batchim, meaning 'support'). It always sits at the bottom of the square block and closes the syllable cleanly.",
        examples: [
          {
            ko: "한",
            romanization: "han",
            en: "Korean / one (as in 한옥, 한글)",
            breakdown: "ㅎ (h) + ㅏ (a) + ㄴ (n)"
          },
          {
            ko: "물",
            romanization: "mul",
            en: "water",
            breakdown: "ㅁ (m) + ㅜ (u) + ㄹ (l)"
          },
          {
            ko: "돌",
            romanization: "dol",
            en: "stone",
            breakdown: "ㄷ (d) + ㅗ (o) + ㄹ (l)"
          },
          {
            ko: "꽃",
            romanization: "kkot",
            en: "flower (ㅊ sounds like 't' at the end)",
            breakdown: "ㄲ (kk) + ㅗ (o) + ㅊ (t)"
          }
        ]
      },
      {
        pattern: "CVVC (Wrap + Batchim)",
        title: "Compound Vowel + Final Consonant",
        description: "When a syllable uses a combined vowel like ㅘ or ㅝ, the horizontal part sits under the consonant, the vertical part hugs the right side, and any batchim consonant sits beneath both.",
        examples: [
          {
            ko: "원",
            romanization: "won",
            en: "Korean won (currency)",
            breakdown: "ㅇ (silent) + ㅜ (u) + ㅓ (eo) + ㄴ (n)"
          },
          {
            ko: "왕",
            romanization: "wang",
            en: "king",
            breakdown: "ㅇ (silent) + ㅗ (o) + ㅏ (a) + ㅇ (ng)"
          },
          {
            ko: "빛",
            romanization: "bit",
            en: "light (for contrast: simple CVC with ㅊ batchim)",
            breakdown: "ㅂ (b) + ㅣ (i) + ㅊ (t)"
          }
        ]
      }
    ],

    usefulPhrases: [
      {
        category: "Greetings",
        ko: "안녕하세요?",
        romanization: "Annyeonghaseyo?",
        en: "Hello! / How are you?",
        grammarTip: "Literally 'Are you at peace?' Use this standard polite greeting with almost anyone."
      },
      {
        category: "Greetings",
        ko: "반갑습니다.",
        romanization: "Bangapseumnida.",
        en: "Nice to meet you.",
        grammarTip: "The ending -습니다 (-seumnida) is formal polite; notice ㅂ before ㄴ sounds like 'm'."
      },
      {
        category: "Greetings",
        ko: "감사합니다.",
        romanization: "Gamsahamnida.",
        en: "Thank you.",
        grammarTip: "감사 (gratitude) + 합니다 (to do, formal). Everyday polite alternative: 고마워요 (gomawoyo)."
      },
      {
        category: "Greetings",
        ko: "안녕히 가세요.",
        romanization: "Annyeonghi gaseyo.",
        en: "Goodbye (to someone leaving).",
        grammarTip: "Use 가세요 (go well) when the other person is leaving, and 계세요 (gyeseyo, stay well) if you are leaving."
      },
      {
        category: "Market & Food",
        ko: "이거 얼마예요?",
        romanization: "Igeo eolmayeyo?",
        en: "How much is this?",
        grammarTip: "이거 (this thing) + 얼마 (how much) + 예요 (is it?). Essential at any market stall!"
      },
      {
        category: "Market & Food",
        ko: "물 한 잔 주세요.",
        romanization: "Mul han jan juseyo.",
        en: "Please give me one glass of water.",
        grammarTip: "Pattern: [Noun] + [Number] + [Counter] + 주세요 (juseyo, please give me). 잔 counts cups/glasses."
      },
      {
        category: "Market & Food",
        ko: "떡볶이 일 인분 주세요.",
        romanization: "Tteokbokki il inbun juseyo.",
        en: "One serving of tteokbokki, please.",
        grammarTip: "Use Sino-Korean numbers (일, 이, 삼) with 인분 (servings), and Native Korean numbers (하나/한, 둘/두) with 개 (items)."
      },
      {
        category: "Market & Food",
        ko: "정말 맛있어요!",
        romanization: "Jeongmal masisseoyo!",
        en: "It's really delicious!",
        grammarTip: "맛 (flavor) + 있어요 (exists / has) = delicious! Pronounced [마시써요] via liaison."
      },
      {
        category: "Nature & Travel",
        ko: "여기가 어디예요?",
        romanization: "Yeogiga eodiyeyo?",
        en: "Where is this place?",
        grammarTip: "여기 (here) + 가 (subject particle) + 어디 (where) + 예요 (is)."
      },
      {
        category: "Nature & Travel",
        ko: "산에 가고 싶어요.",
        romanization: "Sane gago sipeoyo.",
        en: "I want to go to the mountain.",
        grammarTip: "에 (-e) marks destination ('to'), and -고 싶어요 (-go sipeoyo) means 'want to [verb]'."
      },
      {
        category: "Nature & Travel",
        ko: "바다가 정말 예뻐요.",
        romanization: "Badaga jeongmal yeppeoyo.",
        en: "The sea is really pretty.",
        grammarTip: "Attach 가 after nouns ending in a vowel (바다 + 가), and 이 after consonants (산 + 이)."
      },
      {
        category: "Nature & Travel",
        ko: "사진 찍어도 돼요?",
        romanization: "Sajin jjigeodo dwaeyo?",
        en: "May I take a photo?",
        grammarTip: "Verb stem + -아/어도 돼요? is a handy polite pattern for asking permission."
      },
      {
        category: "Polite Honorifics",
        ko: "어서 오세요!",
        romanization: "Eoseo oseyo!",
        en: "Welcome! (Please come in.)",
        grammarTip: "오다 (to come) + -(으)세요 (honorific polite request) shows warmth and respect to guests."
      },
      {
        category: "Polite Honorifics",
        ko: "잠시만 기다려 주세요.",
        romanization: "Jamsiman gidaryeo juseyo.",
        en: "Please wait just a moment.",
        grammarTip: "잠시만 (just a moment) + 기다려 주세요 (please wait for me)—softens requests politely."
      },
      {
        category: "Polite Honorifics",
        ko: "잘 먹겠습니다.",
        romanization: "Jal meokgesseumnida.",
        en: "Thank you for the meal (said before eating).",
        grammarTip: "Literally 'I will eat well.' After eating, say 잘 먹었습니다 (Jal meogeotseumnida, 'I ate well')."
      },
      {
        category: "Polite Honorifics",
        ko: "수고하셨습니다.",
        romanization: "Sugohasyeotseumnida.",
        en: "Thank you for your hard work.",
        grammarTip: "Includes the honorific infix -시- (-si-) + past tense to thank someone for their effort."
      }
    ],

    worldTips: {
      world1: {
        titleKo: "한옥 마을",
        titleEn: "Hanok Village",
        grammarFocus: "Hangul Syllable Blocks (CV & CVC) & Basic Nouns",
        tips: [
          "Hanok (한옥) are traditional Korean wooden homes designed to harmonize with nearby mountains (배산) and streams (임수).",
          "Watch how village words build from simple blocks: 나 + 무 = 나무 (tree), while 돌 (stone) and 물 (water) add a bottom ㄹ batchim.",
          "In Korean, nouns don't change for singular or plural—나무 can mean 'tree', 'trees', or 'wood' depending on context.",
          "Practice the polite sentence ending -요 (-yo) when talking with Village Elder and Calligrapher Teacher."
        ]
      },
      world2: {
        titleKo: "야시장",
        titleEn: "Night Market",
        grammarFocus: "Korean Number Systems, Counters & Ordering (-주세요)",
        tips: [
          "Korean uses TWO number systems: Native Korean (하나, 둘, 셋) for counting items (개), cups (잔), and hours; Sino-Korean (일, 이, 삼) for money (원), minutes, and servings (인분).",
          "Notice how 하나, 둘, 셋, 넷 shorten to 한, 두, 세, 네 right before a counter: 물 한 잔 (one glass of water), 떡 두 개 (two rice cakes).",
          "Double consonants (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) appear everywhere in market foods—compare 쌀 (ssal, raw rice) and 떡 (tteok, rice cake)!",
          "To order politely at any stall, pair what you want with 주세요 (juseyo, 'please give me')."
        ]
      },
      world3: {
        titleKo: "해변과 산길",
        titleEn: "Coast & Mountain Trails",
        grammarFocus: "Location Particles (에 / 에서) & Everyday Action Verbs",
        tips: [
          "Use -에 (-e) for destinations and static locations ('to/at the mountain': 산에), and -에서 (-eseo) for where an action takes place ('walk on the trail': 산길에서 걷다).",
          "Descriptive verbs (adjectives) in Korean conjugate just like action verbs—예쁘다 (to be pretty) becomes 예뻐요 (is pretty) without needing 'is'.",
          "Pay attention to batchim sound blending (liaison): when a consonant at the bottom of a syllable is followed by ㅇ, it slides smoothly into the next syllable—산이 sounds like [사니] (sani).",
          "Korean nature vocabulary often blends Sino-Korean roots (산 mountain, 해 sun/sea) with pure Korean words (바다 sea, 바람 wind, 별 star)."
        ]
      },
      world4: {
        titleKo: "고궁과 별빛 정원",
        titleEn: "Royal Palace & Starlight Courtyard",
        grammarFocus: "Honorifics (-시-, 께서), Formal Speech (-(스)ㅂ니다) & Cultural Etiquette",
        tips: [
          "Korean speech levels express respect and social warmth: -(으)세요 and -(스)ㅂ니다 are used with elders, teachers, and formal ceremonies.",
          "The honorific marker -(으)시- elevates the subject of an action—for example, 가다 (to go) becomes 가시다, and 오다 (to come) becomes 오시다.",
          "Traditional Korean architecture reflects Neo-Confucian balance and the five cardinal colors (오방색: blue, red, yellow, white, black) seen on palace eaves (단청).",
          "Review the Phrasebook tab in your Codex to combine vocabulary from all four worlds into full, natural Korean sentences!"
        ]
      }
    }
  };
})(window.KW = window.KW || {});
