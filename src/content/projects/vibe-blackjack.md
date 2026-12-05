---
title: 브라우저 블랙잭
subtitle: 베팅·인슈어런스·더블다운·스플릿을 지원하는 카드 게임
category: vibe-coding
parent: vibe-coding
order: 7
period:
  start: '2026-10'
status: completed
team:
  type: personal
role: 게임 규칙 정의, AI 코딩 에이전트 지시와 결과 검증
summary: 칩 베팅, 인슈어런스, 더블다운, 최대 4핸드 스플릿을 지원하는 브라우저 블랙잭입니다. 게임 단계에 따라 가능한 버튼만 활성화해 중복 입력과 순서에 맞지 않는 조작을 막습니다.
techStack:
  - React
  - TypeScript
  - Vite
  - GitHub Actions
  - Codex
highlights:
  - 베팅, 인슈어런스, 플레이, 딜러, 라운드 종료 단계를 상태 머신으로 나누고 단계별로 버튼을 활성화했습니다.
  - 애니메이션 중에는 입력을 막고, 각 동작 함수 첫머리에서도 상태를 다시 검사합니다.
contribution:
  mine:
    - 게임 규칙과 화면 흐름 정의, 플레이 검증
  aiAssist: 코드는 Codex가 작성했습니다(커밋 작성자 모두 Codex). 게임 규칙과 화면 흐름을 정하고 직접 플레이하며 검증했습니다.
links:
  github: https://github.com/skyhy0228/vibe_blackjack
  demo: https://skyhy0228.github.io/vibe_blackjack/
visibility: public
evidence:
  - label: src/main.tsx
    kind: code
    url: https://github.com/skyhy0228/vibe_blackjack/blob/92f8ef3919cc27b70355864e02ac74a80e1df5c8/src/main.tsx
---
