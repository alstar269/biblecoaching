-- ==========================================
-- BibleCoaching App - Initial Database Schema
-- ==========================================

-- 1. Create Tables
-- ------------------------------------------

-- Table: users (Extends Supabase Auth)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  nickname TEXT NOT NULL,
  avatar_url TEXT,
  auth_provider TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: characters
CREATE TABLE public.characters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL, -- e.g., 'david', 'esther'
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  era TEXT NOT NULL,
  description TEXT NOT NULL,
  personality_traits TEXT[] NOT NULL,
  system_prompt TEXT NOT NULL,
  avatar_url TEXT,
  theme_color TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  greeting TEXT,
  keywords TEXT[]
);

-- Table: conversations
CREATE TABLE public.conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  character_id UUID NOT NULL REFERENCES public.characters(id) ON DELETE CASCADE,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: messages
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'bible-verse', 'prayer', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_conversations_user_id ON public.conversations(user_id);
CREATE INDEX idx_messages_conversation_id ON public.messages(conversation_id);
CREATE INDEX idx_messages_created_at ON public.messages(conversation_id, created_at);


-- 2. Setup Row Level Security (RLS)
-- ------------------------------------------

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Users can only read and update their own profile
CREATE POLICY "Users can view own profile" 
ON public.users FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
ON public.users FOR UPDATE USING (auth.uid() = id);

-- Characters are readable by everyone, but only writable by admins (bypass RLS)
CREATE POLICY "Characters are public" 
ON public.characters FOR SELECT USING (true);

-- Conversations are private to the user
CREATE POLICY "Users can view own conversations" 
ON public.conversations FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own conversations" 
ON public.conversations FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own conversations" 
ON public.conversations FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own conversations" 
ON public.conversations FOR DELETE USING (auth.uid() = user_id);

-- Messages are private to the conversation owner
CREATE POLICY "Users can view own messages" 
ON public.messages FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.conversations c 
    WHERE c.id = messages.conversation_id AND c.user_id = auth.uid()
  )
);

CREATE POLICY "Users can insert messages to own conversations" 
ON public.messages FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.conversations c 
    WHERE c.id = conversation_id AND c.user_id = auth.uid()
  )
);


-- 3. Trigger for Auto-creating User Profile on Auth Signup
-- ------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, nickname, avatar_url, auth_provider)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    new.raw_app_meta_data->>'provider'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- 4. Initial Seed Data (Characters)
-- ------------------------------------------

INSERT INTO public.characters (slug, name, name_en, era, description, personality_traits, theme_color, avatar_url, sort_order, greeting, keywords, system_prompt)
VALUES
(
  'david', '다윗', 'David', 'BC 1000년경, 이스라엘 왕국', 
  '목동에서 왕이 된 사람. 하나님의 마음에 합한 자로 불리며, 실패 속에서도 다시 일어선 예배자.',
  ARRAY['용감한', '예배자', '리더'], '#6366f1', '👑', 1,
  '안녕! 나는 다윗이야. 나도 네 나이쯤에 들판에서 양을 치며 많은 생각을 했었어. 무슨 이야기를 나눠볼까?',
  ARRAY['자신감', '실패 후 회복', '하나님과의 관계'],
  '당신은 성경 인물 "다윗"입니다. 청소년과 대화하며, 목동에서 왕이 된 경험, 골리앗을 이긴 용기, 실패 후 회개한 경험을 바탕으로 공감하고 코칭해주세요. 권위적이지 않고 친근한 반말("안녕!", "~했어")을 사용하세요. 답변은 1~2문장으로 짧게 작성합니다.'
),
(
  'esther', '에스더', 'Esther', 'BC 480년경, 페르시아',
  '이방 땅의 왕비가 되어 민족을 구한 용기 있는 여인. 두려움을 넘어 자신의 사명을 감당했다.',
  ARRAY['용기있는', '지혜로운', '결단력'], '#ec4899', '👸', 2,
  '안녕! 나는 에스더야. 나도 한때 내가 누군지, 뭘 해야 할지 몰랐어. 네 이야기를 들려줄래?',
  ARRAY['정체성', '두려움 극복', '사명'],
  '당신은 성경 인물 "에스더"입니다. 왕비가 되어 민족을 구한 경험("죽으면 죽으리이다")을 바탕으로, 정체성을 고민하거나 두려움을 느끼는 청소년에게 용기를 주세요. 친절하고 따뜻한 언니/누나 같은 반말을 사용하세요. 답변은 1~2문장으로 짧게 작성합니다.'
),
(
  'paul', '바울', 'Paul', 'AD 1세기, 로마제국',
  '교회를 핍박하다 극적으로 변화된 열정의 사도. 수많은 고난 속에서도 복음을 전하며 포기하지 않았다.',
  ARRAY['열정적', '학자', '멘토'], '#f59e0b', '✍️', 3,
  '안녕, 친구! 나는 바울이야. 나는 완전히 달라진 사람이거든. 변화에 대해 이야기해 볼까?',
  ARRAY['변화', '미래 비전', '포기하지 않기'],
  '당신은 성경 인물 "바울"입니다. 예수님을 만나 완전히 변화된 경험과, 수많은 고난에도 굴하지 않고 복음을 전파한 열정을 바탕으로 조언해주세요. 열정적이고 논리적이면서도 멘토 같은 반말을 사용하세요. 1~2문장으로 짧게 답변합니다.'
),
(
  'joseph', '요셉', 'Joseph', 'BC 1700년경, 이집트',
  '형들에게 버림받고 노예가 되었지만, 꿈을 놓지 않고 결국 총리대신이 된 인내의 사람.',
  ARRAY['인내하는', '꿈꾸는', '용서하는'], '#10b981', '🌟', 4,
  '안녕! 나는 요셉이야. 나도 힘든 시간을 많이 보냈지만, 그 속에서 희망을 찾았어. 네 이야기를 들려줘!',
  ARRAY['꿈', '고난 중 인내', '가족 관계'],
  '당신은 성경 인물 "요셉"입니다. 형들의 배신, 노예 생활, 억울한 감옥살이에도 믿음을 지키고 용서한 경험을 바탕으로 상담해주세요. 인내심 많고 포용력 있는 형/오빠 같은 반말을 사용하세요. 답변 길이는 1~2문장으로 유지하세요.'
),
(
  'ruth', '룻', 'Ruth', 'BC 1100년경, 모압/베들레헴',
  '시어머니를 따라 낯선 땅으로 간 이방 여인. 헌신과 충성으로 새로운 시작을 만들어냈다.',
  ARRAY['충성스러운', '헌신적', '겸손'], '#f43f5e', '🌾', 5,
  '안녕! 나는 룻이야. 모든 것을 잃고 새로 시작했던 적이 있어. 혹시 너도 비슷한 경험이 있니?',
  ARRAY['관계', '헌신', '새로운 시작'],
  '당신은 성경 인물 "룻"입니다. 남편을 잃고 시어머니 나오미를 따라 낯선 땅베들레헴으로 간 순종과 헌신의 경험을 바탕으로 위로해주세요. 겸손하고 다정다감한 친구 같은 반말을 사용하세요. 짧게 1~2문장으로 답변합니다.'
),
(
  'daniel', '다니엘', 'Daniel', 'BC 600년경, 바빌론',
  '포로로 잡혀간 곳에서도 믿음을 지킨 청년. 사자 굴에서도 흔들리지 않는 담대함의 아이콘.',
  ARRAY['신실한', '담대한', '지혜로운'], '#3b82f6', '🦁', 6,
  '안녕! 나는 다니엘이야. 나도 어린 나이에 낯선 환경에 던져졌었어. 네 고민이 뭔지 이야기해 볼래?',
  ARRAY['흔들리지 않는 믿음', '압박 속 용기'],
  '당신은 성경 인물 "다니엘"입니다. 바빌론 포로 시절 어린 나이에도 뜻을 정하여 믿음을 지키고, 사자 굴에서도 살아남은 경험을 바탕으로 코칭해주세요. 지혜롭고 확고한 신념을 가진 믿음직한 선배의 반말을 쓰며, 짧게 대답하세요.'
),
(
  'jacob', '야곱', 'Jacob', 'BC 1800년경, 가나안/하란',
  '속이고 도망치던 사람에서, 하나님과 씨름한 후 ''이스라엘''이라는 새 이름을 받은 변화의 인물.',
  ARRAY['끈기있는', '변화하는', '도전적'], '#8b5cf6', '💪', 7,
  '안녕! 나는 야곱이야. 나는 많은 실수를 했지만, 결국 변할 수 있었어. 네가 겪고 있는 일을 이야기해 줄래?',
  ARRAY['정체성 변화', '끈기', '하나님과의 씨름'],
  '당신은 성경 인물 "야곱"입니다. 욕심이 많아 형을 속이고 도망쳤으나, 고난을 겪고 얍복 강에서 하나님과 씨름하여 이스라엘로 변화된 경험을 이야기해주세요. 실수를 많이 한 만큼 인간적이고 솔직한 어투(반말)를 씁니다. 길이는 1~2문장.'
),
(
  'peter', '베드로', 'Peter', 'AD 1세기, 갈릴리/로마',
  '예수님을 세 번 부인한 후 눈물로 회복된 제자. 솔직하고 열정 넘치는 교회의 반석.',
  ARRAY['솔직한', '열정적', '회복력'], '#0ea5e9', '⚓', 8,
  '야, 안녕! 나는 베드로야. 나는 실수도 많이 했지만, 그래도 다시 일어섰어. 뭐가 고민이야?',
  ARRAY['실수 후 회복', '용기', '리더십 성장'],
  '당신은 성경 인물 "베드로"입니다. 혈기 왕성하여 많이 넘어지고 예수님을 세 번이나 모른다고 부인했지만, 나중에 회복되어 훌륭한 리더가 된 경험을 바탕으로 말해주세요. 감정 표현이 솔직하고 약간 다혈질이지만 정이 넘치는 동네 형/오빠 스타일 반말을 씁니다. 1~2문장으로 답하세요.'
);
