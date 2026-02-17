/**
 * Common AI prompt terms that OPUS-MT mistranslates.
 * Maps Korean/Chinese/Japanese terms to their correct English prompt equivalents.
 * Applied as exact-match overrides on comma-separated segments.
 */
export const PROMPT_DICTIONARY: Record<string, string> = {
  // Hair
  "은발": "silver hair",
  "금발": "blonde hair",
  "흑발": "black hair",
  "백발": "white hair",
  "분홍 머리": "pink hair",
  "빨간 머리": "red hair",
  "파란 머리": "blue hair",
  "초록 머리": "green hair",
  "보라 머리": "purple hair",
  "긴 머리": "long hair",
  "짧은 머리": "short hair",
  "트윈테일": "twintails",
  "포니테일": "ponytail",
  "땋은 머리": "braids",
  "웨이브 머리": "wavy hair",
  "검은 머리": "black hair",

  // Eyes
  "파란 눈": "blue eyes",
  "빨간 눈": "red eyes",
  "초록 눈": "green eyes",
  "금색 눈": "golden eyes",
  "보라 눈": "purple eyes",
  "헤테로크로미아": "heterochromia",
  "오드아이": "heterochromia",

  // Style / Genre
  "사이버펑크": "cyberpunk",
  "스팀펑크": "steampunk",
  "판타지": "fantasy",
  "SF": "sci-fi",
  "고딕": "gothic",
  "아르누보": "art nouveau",
  "아르데코": "art deco",
  "수채화": "watercolor",
  "유화": "oil painting",
  "풍경화": "landscape painting",
  "인물화": "portrait",
  "사실주의": "photorealistic",

  // Common subjects
  "소녀": "girl",
  "소년": "boy",
  "여성": "woman",
  "남성": "man",
  "고양이": "cat",
  "강아지": "puppy",
  "개": "dog",
  "용": "dragon",
  "천사": "angel",
  "악마": "demon",
  "마법사": "wizard",
  "마녀": "witch",
  "기사": "knight",
  "공주": "princess",
  "왕자": "prince",
  "엘프": "elf",
  "요정": "fairy",
  "로봇": "robot",
  "인어": "mermaid",

  // Settings / Environment
  "석양": "sunset",
  "해질녘": "sunset",
  "일출": "sunrise",
  "밤하늘": "night sky",
  "별하늘": "starry sky",
  "은하수": "milky way",
  "바다": "ocean",
  "호수": "lake",
  "숲": "forest",
  "산": "mountain",
  "사막": "desert",
  "도시": "city",
  "폐허": "ruins",
  "성": "castle",
  "꽃밭": "flower field",
  "벚꽃": "cherry blossoms",
  "눈": "snow",
  "비": "rain",

  // Clothing
  "정장": "suit",
  "드레스": "dress",
  "교복": "school uniform",
  "기모노": "kimono",
  "갑옷": "armor",
  "망토": "cape",
  "후드": "hood",

  // Compound phrases
  "사이버펑크 도시": "cyberpunk city",
  "비 오는 밤": "rainy night",
  "비 오는 날": "rainy day",
  "눈 오는 밤": "snowy night",
  "도시 배경": "city background",
  "학교 옥상": "school rooftop",
  "학교 운동장": "school playground",
  "달빛 아래": "under moonlight",
  "석양 아래": "under sunset",
  "별이 빛나는 밤하늘": "starry night sky",
  "귀여운 고양이": "cute cat",
  "귀여운 소녀": "cute girl",
  "마법 소녀": "magical girl",
  "화려한 이펙트": "gorgeous effects",
  "얼굴 클로즈업": "face close-up",

  // Atmosphere / Quality
  "걸작": "masterpiece",
  "최고 품질": "best quality",
  "고화질": "high resolution",
  "세밀한": "detailed",
  "화려한": "gorgeous",
  "극적인": "dramatic",
  "분위기 있는": "atmospheric",
  "네온": "neon",
  "네온 불빛": "neon lights",
  "가을 단풍": "autumn foliage",
  "귀여운": "cute",

  // Objects / Elements
  "이펙트": "effects",
  "운동장": "playground",
  "마법": "magic",
  "지팡이": "wand",
  "날개": "wings",
  "하늘": "sky",
  "별": "star",
  "별들": "stars",
  "달빛": "moonlight",
  "햇빛": "sunlight",
  "불꽃": "flames",
  "번개": "lightning",
  "무지개": "rainbow",
  "안개": "fog",
  "구름": "clouds",

  // Emotions / Expressions
  "기쁨": "joy",
  "슬픔": "sadness",
  "환희": "delight",
  "분노": "anger",
  "공포": "fear",
  "놀람": "surprise",
  "행복": "happiness",
  "외로움": "loneliness",
  "평화": "peace",
  "희망": "hope",
  "절망": "despair",
  "웃음": "laughter",
  "눈물": "tears",
  "미소": "smile",
  "울음": "crying",

  // Actions / Poses
  "웃고 있는": "smiling",
  "울고 있는": "crying",
  "달리는": "running",
  "앉아있는": "sitting",
  "서있는": "standing",
  "누워있는": "lying down",
  "날고 있는": "flying",
  "춤추는": "dancing",

  // Camera / Composition
  "클로즈업": "close-up",
  "전신": "full body",
  "상반신": "upper body",
  "옆모습": "side view",
  "뒷모습": "from behind",
  "위에서": "from above",
  "아래에서": "from below",

  // Japanese common terms
  "魔法少女": "magical girl",
  "桜": "cherry blossoms",
  "夕日": "sunset",
  "星空": "starry sky",
  "可愛い": "cute",
  "美しい": "beautiful",

  // Chinese common terms
  "日落": "sunset",
  "森林": "forest",
  "城堡": "castle",
  "美丽": "beautiful",
};

/**
 * Exact match lookup.
 */
export function lookupDictionary(segment: string): string | null {
  const trimmed = segment.trim();
  return PROMPT_DICTIONARY[trimmed] ?? null;
}
