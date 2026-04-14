<p align="center">
  <img src="https://img.shields.io/badge/⚡-Superpowers_Guide-7c3aed?style=for-the-badge&labelColor=1e1b4b" alt="Superpowers Guide" />
</p>

<h1 align="center">Superpowers Guide</h1>

<p align="center">
  <strong>AI 코딩 에이전트의 모든 것을 초보자도 쉽게 이해할 수 있도록 정리한 인터랙티브 가이드</strong>
</p>

<p align="center">
  <a href="https://github.com/obra/superpowers">
    <img src="https://img.shields.io/badge/원본_레포-obra%2Fsuperpowers-blueviolet?style=flat-square&logo=github" alt="Original Repo" />
  </a>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-Radix-000?style=flat-square" alt="shadcn/ui" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
</p>

<br />

<p align="center">
  <img src="https://img.shields.io/badge/🇰🇷_한국어-완벽_지원-red?style=for-the-badge" alt="Korean" />
</p>

---

## 📖 소개

[obra/superpowers](https://github.com/obra/superpowers)는 **GitHub Stars 151,000+** 를 기록한 AI 코딩 에이전트용 워크플로우 시스템입니다.

하지만 원본 문서는 영어로 되어 있고, 개발 경험이 없는 사람에게는 이해하기 어렵습니다.

**이 프로젝트는 Superpowers의 모든 기능을 A부터 Z까지, 초등학생도 이해할 수 있도록 쉬운 한국어로 정리한 웹 가이드입니다.**

> 🍕 _"피자 반죽하는 사람, 토핑 준비하는 사람, 오븐 예열하는 사람이 동시에 일하는 거예요!"_  
> — 병렬 에이전트 배치 설명 중에서

---

## ✨ 주요 특징

| 특징 | 설명 |
|------|------|
| 🎯 **초보자 친화적** | 모든 기술 용어에 일상 비유를 함께 제공 |
| 📚 **A to Z 완벽 정리** | 13개 스킬, 5단계 작동 원리, 7단계 워크플로우 |
| 🎨 **모던 UI** | Next.js + shadcn/ui + Tailwind CSS로 구축 |
| 📱 **반응형 디자인** | 모바일 / 태블릿 / 데스크탑 완벽 지원 |
| 🔍 **인터랙티브** | 아코디언으로 펼쳐보는 스킬 상세 설명 |
| 🇰🇷 **한국어** | 100% 한국어로 작성 |

---

## 🗂️ 페이지 구성

```
┌─────────────────────────────────────────────┐
│  🧭 네비게이션 바 (스크롤 고정)               │
├─────────────────────────────────────────────┤
│  🟣 히어로 섹션                               │
│  "AI 코딩 에이전트를 위한 완벽한 개발 워크플로우"│
├─────────────────────────────────────────────┤
│  💡 소개 - Superpowers가 뭐예요?              │
│  ├── AI 에이전트란?                           │
│  ├── 스킬이란?                               │
│  └── 왜 필요해요?                             │
├─────────────────────────────────────────────┤
│  ⚙️ 작동 원리 (5단계)                         │
│  질문 → 설계 → 계획 → 실행 → 검증             │
├─────────────────────────────────────────────┤
│  📦 스킬 라이브러리 (4카테고리, 13개 스킬)      │
│  ├── 🧪 테스팅 (1개)                          │
│  ├── 🔍 디버깅 (2개)                          │
│  ├── 🤝 협업 (8개)                            │
│  └── 🔧 메타 (2개)                            │
├─────────────────────────────────────────────┤
│  🔄 전체 워크플로우 (7단계) + 핵심 철학         │
├─────────────────────────────────────────────┤
│  📥 설치 가이드 (5개 플랫폼)                   │
├─────────────────────────────────────────────┤
│  ❓ FAQ (8개 질문)                            │
├─────────────────────────────────────────────┤
│  📄 푸터                                      │
└─────────────────────────────────────────────┘
```

---

## 🚀 시작하기

### 사전 요구 사항

- [Node.js](https://nodejs.org/) 18.0 이상
- npm (Node.js와 함께 설치됨)

### 설치 및 실행

```bash
# 1. 레포지토리 클론
git clone https://github.com/giverforworld/Claude-SuperPowers-Guide.git

# 2. 프로젝트 폴더로 이동
cd Claude-SuperPowers-Guide

# 3. 의존성 설치
npm install

# 4. 개발 서버 실행
npm run dev
```

브라우저에서 **[http://localhost:3000](http://localhost:3000)** 을 열어 확인하세요.

### 프로덕션 빌드

```bash
# 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

---

## 🛠️ 기술 스택

| 기술 | 버전 | 용도 |
|------|------|------|
| **Next.js** | 15 | React 풀스택 프레임워크 |
| **TypeScript** | 5 | 타입 안전성 |
| **Tailwind CSS** | 4 | 유틸리티 기반 스타일링 |
| **shadcn/ui** | Radix Nova | UI 컴포넌트 라이브러리 |
| **Lucide React** | - | 아이콘 라이브러리 |

### 사용된 shadcn 컴포넌트

- `Card` — 정보 카드
- `Badge` — 카테고리 / 상태 표시
- `Accordion` — 스킬 상세 설명, FAQ
- `Separator` — 섹션 구분선

---

## 📂 프로젝트 구조

```
src/
├── app/
│   ├── globals.css      # 글로벌 스타일 + shadcn 테마 변수
│   ├── layout.tsx       # 루트 레이아웃 (한국어 설정)
│   └── page.tsx         # 메인 페이지 (모든 섹션 포함)
├── components/
│   └── ui/
│       ├── accordion.tsx
│       ├── badge.tsx
│       ├── card.tsx
│       ├── scroll-area.tsx
│       └── separator.tsx
└── lib/
    └── utils.ts         # cn() 유틸리티 함수
```

---

## 📋 다루는 Superpowers 스킬 목록

### 🧪 테스팅
| 스킬 | 설명 |
|------|------|
| `test-driven-development` | RED-GREEN-REFACTOR 사이클로 테스트 먼저 작성 |

### 🔍 디버깅
| 스킬 | 설명 |
|------|------|
| `systematic-debugging` | 4단계 체계적 버그 추적 |
| `verification-before-completion` | 완료 전 동작 확인 |

### 🤝 협업
| 스킬 | 설명 |
|------|------|
| `brainstorming` | 소크라테스식 아이디어 발전 |
| `writing-plans` | 2~5분 단위 작업 분해 |
| `executing-plans` | 체크포인트 기반 실행 |
| `dispatching-parallel-agents` | 동시 작업 처리 |
| `requesting-code-review` | 사전 코드 검증 |
| `receiving-code-review` | 피드백 반영 |
| `using-git-worktrees` | 격리된 작업 공간 |
| `finishing-a-development-branch` | PR 생성 및 머지 |
| `subagent-driven-development` | 하위 에이전트 관리 |

### 🔧 메타
| 스킬 | 설명 |
|------|------|
| `writing-skills` | 커스텀 스킬 생성 |
| `using-superpowers` | 시스템 튜토리얼 |

---

## 🤝 기여하기

기여를 환영합니다! 다음과 같은 방식으로 참여할 수 있어요:

1. 이 레포를 **Fork** 하세요
2. 새 브랜치를 만드세요 (`git checkout -b feature/amazing-feature`)
3. 변경 사항을 커밋하세요 (`git commit -m 'Add amazing feature'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. **Pull Request** 를 열어주세요

---

## 📄 라이선스

이 프로젝트는 [MIT License](LICENSE) 하에 배포됩니다.

원본 [obra/superpowers](https://github.com/obra/superpowers)도 MIT License입니다.

---

## 🙏 감사의 말

- [Jesse Vincent](https://github.com/obra) — Superpowers 원작자
- [obra/superpowers](https://github.com/obra/superpowers) — 원본 레포지토리
- [shadcn/ui](https://ui.shadcn.com/) — UI 컴포넌트
- [Vercel](https://vercel.com/) — Next.js 프레임워크

---

<p align="center">
  Made with ❤️ for beginners who want to understand AI coding agents
</p>
