# Design System Migration Plan
## "Dark Neon" -> "Digital Sanctuary (The Modern Hearth)"

---

## 1. 변경 개요

| 항목 | 현재 (Before) | 목표 (After) |
|------|-------------|-------------|
| 테마 | 다크 (#0f0f1a) | 라이트 (#fcf9f4) |
| Primary | 인디고 (#6366f1) | 오커 레드 (#a83820) |
| 분위기 | 네온/사이버 | 따뜻한 수련회 베이스캠프 |
| 폰트 | Noto Sans KR + Inter | Plus Jakarta Sans + Be Vietnam Pro |
| 테두리 | 1px solid borders | "No-Line" 규칙 (배경 전환으로 구분) |
| 그림자 | 강한 dark shadows | Tonal Layering + Ambient Sunlight Shadow |
| Glass | 다크 glass (rgba 어두운 톤) | 따뜻한 glass (surface 70% + blur 20px) |
| 버튼 | Flat indigo | Gradient (primary -> primary-container) |
| 카드 | border + dark bg | No border, 배경 색상 차이로 구분 |
| 라운딩 | sm:8 md:12 lg:16 xl:24 | sm:0.5rem lg:2rem xl:3rem |

---

## 2. 색상 팔레트 매핑

### Core Colors
```
surface:                  #fcf9f4  (베이스 배경)
surface-container-lowest: #ffffff  (플로팅 요소)
surface-container-low:    #f5f2ed  (서브 블록)
surface-container:        #f0ede8  (카드 배경)
surface-container-high:   #ebe8e3  (리세스 영역)
surface-container-highest:#e5e2dd  (강조 서피스)

primary:                  #a83820  (CTA, 강조)
primary-container:        #f26d50  (그라디언트 끝점)
on-primary:               #ffffff  (primary 위 텍스트)

secondary:                #5a6b3c  (포레스트 모스)
secondary-container:      #d4e4b4  (칩/태그 배경)

tertiary:                 #c78b2d  (앰버 악센트)

on-surface:               #1c1c19  (본문 텍스트, #000 금지)
on-surface-variant:       #5c5c52  (보조 텍스트)
outline-variant:          rgba(#5c5c52, 0.15) (고스트 보더)
```

### Character Theme Colors (유지, 따뜻한 톤 조정)
```
david:   #8b6f47  (ochre brown)
esther:  #c75c8a  (dusty rose)
paul:    #c78b2d  (warm amber)
joseph:  #5a8a5c  (forest green)
ruth:    #b85a5a  (warm coral)
daniel:  #5a7a9e  (muted blue)
jacob:   #7a6b8a  (dusty purple)
peter:   #4a8a8a  (teal)
```

---

## 3. 파일별 변경 계획

### Phase 1: Foundation (기반)
| 파일 | 변경 내용 |
|------|----------|
| `layout.tsx` | Plus Jakarta Sans + Be Vietnam Pro 폰트 적용, themeColor 변경 |
| `globals.css` | 전체 CSS 변수 교체, 유틸리티 클래스 재작성 |

### Phase 2: Components (컴포넌트)
| 파일 | 변경 내용 |
|------|----------|
| `BottomNav.tsx` | Glass nav, 따뜻한 색상, pill 버튼, 아이콘 색상 |
| `CharacterCard.tsx` | No-border 카드, 따뜻한 캐릭터 테마, 부드러운 그림자 |
| `ChatBubble.tsx` | 따뜻한 말풍선, 기도/성경구절 스타일 변경 |

### Phase 3: Pages (페이지)
| 파일 | 변경 내용 |
|------|----------|
| `page.tsx` (Home) | 스플래시 화면, 인사말, 공지 배너, 전체 레이아웃 |
| `chat/[characterId]/page.tsx` | 채팅 헤더, 입력창, backdrop 색상 |
| `login/page.tsx` | 로그인 화면 배경, 버튼 스타일 |
| `characters/[id]/page.tsx` | 캐릭터 상세 히어로, 태그, CTA |
| `mypage/page.tsx` | 프로필 카드, 통계 박스 |
| `history/page.tsx` | 대화 목록 카드 스타일 |
| `announcements/page.tsx` | 공지사항 리스트 |
| `feedback/page.tsx` | 피드백 폼, 카테고리 칩 |

### Phase 4: Data
| 파일 | 변경 내용 |
|------|----------|
| `characters.ts` | 캐릭터 themeColor 값을 따뜻한 톤으로 교체 |

---

## 4. 핵심 디자인 규칙 (design.md 기반)

### MUST DO
- [x] 배경 전환으로 섹션 구분 (No-Line Rule)
- [x] 큰 Display + 작은 Body 조합 (High-Contrast Scale)
- [x] 비대칭 마진 (왼쪽 거터 넓게)
- [x] 느린 ease-out 트랜지션 (Natural Motion)
- [x] Gradient CTA 버튼 (primary -> primary-container)
- [x] Reflection Chip 스타일 태그
- [x] 카드 내부 구분: 1.5rem whitespace (divider 금지)

### MUST NOT
- [x] 순수 검정(#000000) 사용 금지 -> on-surface (#1c1c19)
- [x] 100% 불투명 테두리 금지
- [x] 표준 FAB 금지 -> 넓은 pill 버튼
- [x] 화면 과밀 금지 -> 패딩 2배 원칙

---

## 5. 작업 순서 & 예상 변경 파일 수

```
총 변경 파일: 14개
- globals.css (전면 재작성)
- layout.tsx (폰트 교체)
- 3 components (BottomNav, CharacterCard, ChatBubble)
- 8 pages (home, chat, login, characters, mypage, history, announcements, feedback)
- 1 data (characters.ts)
```

---

## 6. 검증 체크리스트

- [ ] 빌드 성공 (0 errors)
- [ ] 모든 페이지 라이트 테마 적용 확인
- [ ] #000000 사용 없음
- [ ] 1px solid border 사용 없음 (Ghost Border 제외)
- [ ] 폰트 정상 로딩 (Plus Jakarta Sans + Be Vietnam Pro)
- [ ] 모바일 반응형 정상
- [ ] Glass morphism 네비게이션 동작
- [ ] 캐릭터별 따뜻한 테마 색상 적용
