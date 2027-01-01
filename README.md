# 이호열 | AI 개발 및 인프라 포트폴리오

검색·추천 시스템을 개발하고 이미지와 시계열 데이터를 분석하며 GPU 연구 환경과 멀티 노드 Kubernetes 인프라를 구축합니다. 각 프로젝트에 직접 맡은 일과 팀의 연구 결과를 구분하고, 코드와 실험 조건을 함께 정리했습니다.

**[포트폴리오 열기](https://skyhy0228.github.io/Portfolio/)** · [연구와 논문](https://skyhy0228.github.io/Portfolio/#research) · [전체 프로젝트](https://skyhy0228.github.io/Portfolio/#projects) · [기술](https://skyhy0228.github.io/Portfolio/#skills)

| 대표 프로젝트 | 역할 | 구현과 분석 |
| --- | --- | --- |
| [AI 가드레일·교육용 튜터](https://skyhy0228.github.io/Portfolio/projects/knut-halt/) | 팀장 · 튜터 개발 | 교재 검색과 인용 검증을 구현했습니다. 공개 개발 세트 119문항에서 근거 섹션 Recall@1이 가장 높은 BM25(0.891)를 채택했습니다. |
| [DeepNews](https://skyhy0228.github.io/Portfolio/projects/deepnews/) | 팀장 · 데이터 처리와 추천 | 한국어 뉴스 본문을 정제하고, 키워드의 TF-IDF 유사도와 독자의 관심 분야·열람 이력을 반영해 추천 순위를 정했습니다. |
| [공사현장 Scene Graph 연구](https://skyhy0228.github.io/Portfolio/projects/lvlm-scene-schema/) | 공동 제1저자 · 그래프 분석 | CompGCN으로 객체와 관계를 벡터로 표현하고, 텍스트·그래프·결합 표현으로 장면 유형을 구분할 수 있는지 비교했습니다. |

연구실에서는 코레일 예매 데이터를 전처리하고 Prophet으로 시계열을 예측했습니다. ROS2 강화학습 시뮬레이션 연구에서는 로봇의 위치와 방향을 반영한 보상 함수를 설계하고 제1저자로 학술대회에서 발표했습니다.

### AI 인프라

- [연구실 AI 인프라 구축 및 운영](https://skyhy0228.github.io/Portfolio/projects/lab-ai-infrastructure/): A100/A6000 및 파일 서버 2대, 25GbE·GlusterFS, OOM 조사와 RAM 증설.
- [멀티 노드 GPU 기반 로컬 코딩 LLM 구축](https://skyhy0228.github.io/Portfolio/projects/local-coding-llm-cluster/): RTX 3090 6장, Kubernetes·KubeRay·NCCL 통신 및 Pod 네트워크 검증. LLM 추론과 코딩 에이전트 연동은 계획 단계.

실측 수치는 조건과 한계를 명시하며 내부 기록과 식별 정보는 공개하지 않습니다.

## 기술 구성

- [Astro](https://astro.build) 7 정적 사이트 생성. 클라이언트 JavaScript는 메뉴, 테마, 프로젝트 필터, 사진 확대에만 씁니다.
- 콘텐츠는 UI와 분리된 데이터 파일(Markdown frontmatter, YAML, TypeScript)로 관리하고, 빌드 시 스키마로 검증합니다.
- 이미지는 빌드할 때 AVIF·WebP 반응형 이미지로 변환합니다.
- GitHub Actions에서 타입 검사, Lint, 형식 검사를 통과해야 GitHub Pages로 배포합니다.

## 실행

Node.js 22.12 이상이 필요합니다.

```bash
npm ci
npm run dev       # 개발 서버 (http://localhost:4321/Portfolio/)
npm run build     # 프로덕션 빌드 → dist/
npm run preview   # 빌드 결과 미리보기
npm run verify    # 타입 검사 + Lint + 형식 검사 + 빌드
```

## 디렉터리

```text
src/
├── content/
│   ├── projects/*.md       # 프로젝트 1개 = 파일 1개 (frontmatter에 구조화된 내용)
│   ├── publications.yaml   # 논문
│   └── activities.yaml     # 활동·수상
├── content.config.ts       # 콘텐츠 스키마 (필드 정의와 검증)
├── data/
│   ├── profile.ts          # 이름, 소개, 학력, 연락처
│   └── skills.ts           # 기술과 사용한 프로젝트 연결
├── components/             # UI 컴포넌트
├── pages/                  # 홈, 프로젝트 상세(projects/[id]), 404
├── assets/                 # 사이트에 쓰는 이미지 (빌드 시 최적화)
└── styles/global.css       # 디자인 토큰과 공통 스타일
scripts/
├── prepare-images.mjs      # 원본 사진 → 메타데이터 제거·크기 조정한 사본
└── og-image.html           # 공유 이미지 템플릿
```

## 콘텐츠 수정 방법

### 프로젝트 추가

`src/content/projects/`에 새 Markdown 파일을 만듭니다. 파일 이름이 URL이 됩니다(`my-project.md` → `/projects/my-project/`). 필수 필드는 다음과 같습니다.

```yaml
---
title: 프로젝트 이름
subtitle: 한 줄 설명
category: ai-ml # ai-ml | research | infrastructure | vibe-coding | etc
status: completed # completed | prototype | in-progress | experiment | discontinued
team:
  type: team # personal | team
  size: 4 # 프로젝트 참여 인원 (논문 저자 수와 다를 수 있음)
  lead: true # 팀장이면 true
role: 맡은 역할
summary: 목록에 보일 요약 (2문장 이내)
techStack: [Python, FastAPI]
visibility: public # public | private
---
```

- 상세 페이지를 만들려면 `detail: true`를 추가하고 `architecture`, `implementation`, `technicalDecisions`, `challenges`, `contribution`, `evaluation`, `limitations`를 채웁니다. 필드 구조는 `src/content.config.ts`에 있습니다.
- 대표 프로젝트는 `detail: true`, `featured: true`와 `order`를 지정합니다. 홈에 표시할 핵심 작업과 결과는 `highlights`, 수상이나 논문 게재 등은 `outcome`에 적습니다.
- 다른 프로젝트의 하위 사례로 묶으려면 `parent`에 상위 프로젝트 id를 적습니다(예: `parent: vibe-coding`). 상위 페이지의 '그 밖의 사례'로 보내려면 `supporting: true`를 더합니다. 하위 사례도 전체 프로젝트 목록에서 검색·필터로 찾을 수 있습니다.
- 진행 중인 프로젝트는 `period.end`에 `present`를 적으면 '현재'로 표시됩니다.
- 각 항목에는 `evidence`(커밋, 코드, 문서 링크)를 붙일 수 있고, 화면에서 주장 옆에 근거로 표시됩니다.
- 기술 목록에 연결하려면 `src/data/skills.ts`의 `projects` 배열에 파일 이름(id)을 추가합니다. 없는 id를 쓰면 빌드가 실패해 바로 알 수 있습니다.

### 사진 추가

1. 원본을 `image/`에 둡니다. 이 폴더는 개인정보 보호를 위해 Git에 올리지 않습니다.
2. `scripts/prepare-images.mjs`의 `jobs`에 항목을 추가하고 `npm run images`를 실행합니다. 메타데이터(촬영 위치 등)를 지운 사본이 `src/assets/`에 생깁니다.
3. 콘텐츠 파일의 `images`에 경로와 대체 텍스트(`alt`)를 적습니다.

서명, 학번, 연락처, 타인의 이름이 보이는 사진은 가리거나 쓰지 않습니다.

### 연락처 공개

`src/data/profile.ts`의 `contact.email`에 값을 넣으면 연락 섹션에 이메일이 표시됩니다.

### 공유 이미지 다시 만들기

이름이나 소개 문구를 바꾸면 `scripts/og-image.html`을 1200×630 크기 브라우저 창에서 캡처해 `public/og-image.png`를 교체합니다.

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 검사, 빌드, 배포를 차례로 실행합니다. 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.

사이트는 프로젝트 페이지 주소(`/Portfolio/`)를 기준으로 빌드되며, 모든 내부 링크와 이미지 경로에 이 base path가 붙습니다. 각 프로젝트 상세 페이지는 별도 HTML로 생성되어 새로고침이나 직접 접근 시에도 404가 나지 않습니다.
