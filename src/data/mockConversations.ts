export interface MockConversation {
  id: string;
  characterId: string;
  characterName: string;
  characterAvatar: string;
  title: string;
  lastMessage: string;
  updatedAt: string;
  messageCount: number;
}

export const mockConversations: MockConversation[] = [
  {
    id: "conv-1",
    characterId: "david",
    characterName: "다윗",
    characterAvatar: "👑",
    title: "자신감이 없을 때",
    lastMessage: "네 마음속에 이미 용기가 있어. 나도 골리앗 앞에서 떨렸거든...",
    updatedAt: "2분 전",
    messageCount: 12,
  },
  {
    id: "conv-2",
    characterId: "esther",
    characterName: "에스더",
    characterAvatar: "👸",
    title: "내가 뭘 해야 할지 모르겠어요",
    lastMessage: "네가 지금 이 자리에 있는 건 이유가 있어. 함께 찾아보자!",
    updatedAt: "1시간 전",
    messageCount: 8,
  },
  {
    id: "conv-3",
    characterId: "peter",
    characterName: "베드로",
    characterAvatar: "⚓",
    title: "친구와 싸웠을 때",
    lastMessage: "실수해도 괜찮아. 중요한 건 다시 돌아가서 먼저 손 내미는 거야.",
    updatedAt: "어제",
    messageCount: 15,
  },
];

export interface MockMessage {
  id: string;
  role: "user" | "assistant" | "bible-verse" | "prayer";
  content: string;
  timestamp: string;
}

export const mockChatMessages: MockMessage[] = [
  {
    id: "msg-1",
    role: "assistant",
    content: "안녕! 나는 다윗이야. 나도 네 나이쯤에 들판에서 양을 치며 많은 생각을 했었어. 무슨 이야기를 나눠볼까?",
    timestamp: "오후 3:00",
  },
  {
    id: "msg-2",
    role: "user",
    content: "요즘 자신감이 없어서 힘들어요. 다른 애들은 다 잘하는 것 같은데 나만 뒤처지는 느낌이에요.",
    timestamp: "오후 3:01",
  },
  {
    id: "msg-3",
    role: "assistant",
    content: "그 마음 정말 잘 알아. 나도 형들 사이에서 제일 작고, 아무도 신경 쓰지 않는 막내였거든. 양 치는 건 아무도 하기 싫은 일이었어. 근데 있잖아, 바로 그 시간이 나를 가장 강하게 만들어줬어.",
    timestamp: "오후 3:01",
  },
  {
    id: "msg-4",
    role: "user",
    content: "어떻게요? 혼자 양을 치는 게 뭘 도와줬어요?",
    timestamp: "오후 3:02",
  },
  {
    id: "msg-5",
    role: "assistant",
    content: "혼자 있는 시간에 하나님과 이야기하고, 노래하고, 별을 바라봤어. 그때 나는 내가 누구인지, 하나님이 나를 어떻게 보시는지 알게 됐거든. 다른 사람들이 나를 어떻게 보든, 하나님의 시선이 더 중요했어.",
    timestamp: "오후 3:02",
  },
  {
    id: "msg-6",
    role: "bible-verse",
    content: "여호와께서 사무엘에게 이르시되 그의 용모와 키를 보지 말라 내가 이미 그를 버렸노라 내가 보는 것은 사람과 같지 아니하니 사람은 외모를 보거니와 나 여호와는 중심을 보느니라 — 사무엘상 16:7",
    timestamp: "오후 3:03",
  },
  {
    id: "msg-7",
    role: "assistant",
    content: "넌 지금 자신감이 없다고 했지? 그런데 용기를 내서 이렇게 이야기하는 것 자체가 대단한 거야. 혹시 요즘 특별히 비교하게 되는 순간이 있어?",
    timestamp: "오후 3:03",
  },
  {
    id: "msg-8",
    role: "user",
    content: "학교에서 발표할 때요. 다른 애들은 자연스럽게 하는데 저는 너무 떨려요.",
    timestamp: "오후 3:04",
  },
  {
    id: "msg-9",
    role: "assistant",
    content: "나도 골리앗 앞에 설 때 떨렸어. 온 군대가 무서워서 도망쳤는데 나만 앞에 서야 했거든. 근데 있잖아, 떨리는 건 나약한 게 아니야. 중요한 순간이라는 걸 아는 거야. 함께 기도해 볼까?",
    timestamp: "오후 3:04",
  },
  {
    id: "msg-10",
    role: "prayer",
    content: "하나님, 이 친구가 자신감을 잃어가고 있을 때, 당신이 이 친구를 얼마나 소중히 여기시는지 깨닫게 해 주세요. 비교의 눈이 아닌, 당신의 눈으로 자신을 볼 수 있게 해 주세요. 떨리는 순간에도 함께하시는 당신의 임재를 느끼게 해 주세요. 아멘.",
    timestamp: "오후 3:05",
  },
];
