---
title: 선호 기반 매칭 추천
subtitle: 필수 조건으로 거른 뒤 항목별 가중치로 상대를 추천하고 이유를 설명하는 웹앱
category: vibe-coding
parent: vibe-coding
order: 5
period:
  start: '2026-10'
  end: '2026-11'
status: prototype
team:
  type: personal
role: 요구사항 정의, AI 코딩 에이전트 지시와 결과 검증
summary: 사용자의 프로필과 선호 조건으로 가상 프로필 100명 중 상대를 추천합니다. 필수 조건으로 후보를 먼저 거르고, 사용자가 정한 가중치를 다섯 개 항목에 적용해 상위 5명과 추천 이유를 보여 줍니다.
techStack:
  - React
  - TypeScript
  - Vite
  - Vitest
  - Transformers.js
  - Codex
  - Claude Code
highlights:
  - 로컬 임베딩(multilingual-e5-small)으로 취미와 자기소개의 의미 유사도를 점수에 반영하고, 로컬 LLM(Qwen3-0.6B)이 추천 이유를 문장으로 다듬습니다.
  - 동점일 때 정렬 기준을 고정해 같은 입력에는 항상 같은 순위가 나오게 했습니다.
  - 로컬 LLM이 다시 쓴 추천 문장에 이름·수치가 빠지면 사실 기반 초안으로 되돌립니다.
  - 테스트 37개를 배포 워크플로에서 실행합니다.
contribution:
  mine:
    - 매칭 규칙과 추천 이유 표시 방식 정의, 결과 검증
  aiAssist: 코드는 Codex와 Claude Code가 작성했습니다(커밋 14개 모두 Codex 작성, 그중 9개에 Claude 공동 작성 기록). 매칭 규칙과 추천 이유 표시 방식을 정하고 결과를 검증했습니다.
limitations:
  - 실제 사용자 데이터가 아닌 가상 프로필 100명으로 만든 발표용 프로토타입입니다.
links:
  github: https://github.com/skyhy0228/vibe_meet
visibility: public
evidence:
  - label: src/lib/matching.ts
    kind: code
    url: https://github.com/skyhy0228/vibe_meet/blob/136183d3fd529068bb58c4070d4ca1b8ce51333e/src/lib/matching.ts
---
