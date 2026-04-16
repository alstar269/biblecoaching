export interface Character {
  id: string;
  name: string;
  nameEn: string;
  era: string;
  description: string;
  personalityTraits: string[];
  themeColor: string;
  avatar: string;
  sortOrder: number;
  greeting: string;
  keywords: string[];
}

export const characters: Character[] = [
  {
    id: "david",
    name: "다윗",
    nameEn: "David",
    era: "BC 1000년경, 이스라엘 왕국",
    description: "목동에서 왕이 된 사람. 하나님의 마음에 합한 자로 불리며, 실패 속에서도 다시 일어선 예배자.",
    personalityTraits: ["용감한", "예배자", "리더"],
    themeColor: "#8b6f47",
    avatar: "👑",
    sortOrder: 1,
    greeting: "안녕! 나는 다윗이야. 나도 네 나이쯤에 들판에서 양을 치며 많은 생각을 했었어. 무슨 이야기를 나눠볼까?",
    keywords: ["자신감", "실패 후 회복", "하나님과의 관계"],
  },
  {
    id: "esther",
    name: "에스더",
    nameEn: "Esther",
    era: "BC 480년경, 페르시아",
    description: "이방 땅의 왕비가 되어 민족을 구한 용기 있는 여인. 두려움을 넘어 자신의 사명을 감당했다.",
    personalityTraits: ["용기있는", "지혜로운", "결단력"],
    themeColor: "#c75c8a",
    avatar: "👸",
    sortOrder: 2,
    greeting: "안녕! 나는 에스더야. 나도 한때 내가 누군지, 뭘 해야 할지 몰랐어. 네 이야기를 들려줄래?",
    keywords: ["정체성", "두려움 극복", "사명"],
  },
  {
    id: "paul",
    name: "바울",
    nameEn: "Paul",
    era: "AD 1세기, 로마제국",
    description: "교회를 핍박하다 극적으로 변화된 열정의 사도. 수많은 고난 속에서도 복음을 전하며 포기하지 않았다.",
    personalityTraits: ["열정적", "학자", "멘토"],
    themeColor: "#c78b2d",
    avatar: "✍️",
    sortOrder: 3,
    greeting: "안녕, 친구! 나는 바울이야. 나는 완전히 달라진 사람이거든. 변화에 대해 이야기해 볼까?",
    keywords: ["변화", "미래 비전", "포기하지 않기"],
  },
  {
    id: "joseph",
    name: "요셉",
    nameEn: "Joseph",
    era: "BC 1700년경, 이집트",
    description: "형들에게 버림받고 노예가 되었지만, 꿈을 놓지 않고 결국 총리대신이 된 인내의 사람.",
    personalityTraits: ["인내하는", "꿈꾸는", "용서하는"],
    themeColor: "#5a8a5c",
    avatar: "🌟",
    sortOrder: 4,
    greeting: "안녕! 나는 요셉이야. 나도 힘든 시간을 많이 보냈지만, 그 속에서 희망을 찾았어. 네 이야기를 들려줘!",
    keywords: ["꿈", "고난 중 인내", "가족 관계"],
  },
  {
    id: "ruth",
    name: "룻",
    nameEn: "Ruth",
    era: "BC 1100년경, 모압/베들레헴",
    description: "시어머니를 따라 낯선 땅으로 간 이방 여인. 헌신과 충성으로 새로운 시작을 만들어냈다.",
    personalityTraits: ["충성스러운", "헌신적", "겸손"],
    themeColor: "#b85a5a",
    avatar: "🌾",
    sortOrder: 5,
    greeting: "안녕! 나는 룻이야. 모든 것을 잃고 새로 시작했던 적이 있어. 혹시 너도 비슷한 경험이 있니?",
    keywords: ["관계", "헌신", "새로운 시작"],
  },
  {
    id: "daniel",
    name: "다니엘",
    nameEn: "Daniel",
    era: "BC 600년경, 바빌론",
    description: "포로로 잡혀간 곳에서도 믿음을 지킨 청년. 사자 굴에서도 흔들리지 않는 담대함의 아이콘.",
    personalityTraits: ["신실한", "담대한", "지혜로운"],
    themeColor: "#5a7a9e",
    avatar: "🦁",
    sortOrder: 6,
    greeting: "안녕! 나는 다니엘이야. 나도 어린 나이에 낯선 환경에 던져졌었어. 네 고민이 뭔지 이야기해 볼래?",
    keywords: ["흔들리지 않는 믿음", "압박 속 용기"],
  },
  {
    id: "jacob",
    name: "야곱",
    nameEn: "Jacob",
    era: "BC 1800년경, 가나안/하란",
    description: "속이고 도망치던 사람에서, 하나님과 씨름한 후 '이스라엘'이라는 새 이름을 받은 변화의 인물.",
    personalityTraits: ["끈기있는", "변화하는", "도전적"],
    themeColor: "#7a6b8a",
    avatar: "💪",
    sortOrder: 7,
    greeting: "안녕! 나는 야곱이야. 나는 많은 실수를 했지만, 결국 변할 수 있었어. 네가 겪고 있는 일을 이야기해 줄래?",
    keywords: ["정체성 변화", "끈기", "하나님과의 씨름"],
  },
  {
    id: "peter",
    name: "베드로",
    nameEn: "Peter",
    era: "AD 1세기, 갈릴리/로마",
    description: "예수님을 세 번 부인한 후 눈물로 회복된 제자. 솔직하고 열정 넘치는 교회의 반석.",
    personalityTraits: ["솔직한", "열정적", "회복력"],
    themeColor: "#4a8a8a",
    avatar: "⚓",
    sortOrder: 8,
    greeting: "야, 안녕! 나는 베드로야. 나는 실수도 많이 했지만, 그래도 다시 일어섰어. 뭐가 고민이야?",
    keywords: ["실수 후 회복", "용기", "리더십 성장"],
  },
];

export function getCharacterById(id: string): Character | undefined {
  return characters.find((c) => c.id === id);
}

export function getThemeClass(id: string): string {
  return `theme-${id}`;
}
