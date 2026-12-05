---
title: 바이브 코딩 기반 웹 서비스 개발
shortTitle: 바이브 코딩
subtitle: Claude Code와 Codex를 활용해 요구사항 정의부터 테스트·검증까지 직접 진행한 개인 개발
category: vibe-coding
order: 1
detail: true
period:
  start: '2026-01'
  end: present
status: in-progress
team:
  type: personal
role: 기획, 요구사항 작성, 개발 과정 관리, 테스트와 검증
outcome: 개별 프로젝트 11건, 그중 예약 시스템은 실제 행사 2건에 적용
summary: 2026년 1월부터 Claude Code와 Codex를 활용해 웹 서비스를 개발하고 있습니다. 요구사항 정의부터 결과 검토·테스트·개선까지 직접 수행했고, 코드 작성은 주로 AI 에이전트가 맡았습니다. 개별 프로젝트는 아래에 모았으며, 전체 프로젝트 목록에서도 각각 찾을 수 있습니다.
techStack:
  - Claude Code
  - Codex
  - React
  - TypeScript
  - Python
  - Firebase
  - GitHub Actions
  - Playwright
highlights:
  - 요구사항을 구체화해 AI 에이전트에 구현을 맡기고, 결과를 검토·테스트해 수정하는 과정을 반복했습니다.
  - 축제 체험 예약 시스템은 실제 행사 두 건에 적용해 예약 접수를 운영했습니다.
  - 에이전트가 만든 결과는 테스트와 실제 화면 확인을 거친 뒤 배포했습니다.
contribution:
  mine:
    - 요구사항 구체화와 작업 단위 설계
    - AI 코딩 에이전트에 작업 지시, 결과 코드 검토
    - 문제 발견과 수정 지시, 테스트 실행과 동작 검증
    - 기능 개선을 위한 반복 개발
    - 배포와 실제 운영 (축제 예약 시스템, 축제 안내 사이트)
  aiAssist: Claude Code와 Codex를 활용해 서비스를 개발했으며, 요구사항 정의부터 결과 검토·테스트·개선까지 직접 수행했습니다. 코드 작성은 주로 AI 에이전트가 맡았고, 프로젝트별 AI 활용 방식은 각 사례에 적었습니다.
implementation:
  - title: 테스트를 통과해야 배포되는 구조
    body: 교통대 꿀팁 모음은 단위·E2E·접근성 테스트를 통과해야 배포되도록 했고, 선호 기반 매칭은 테스트 37개를 배포 워크플로에서 실행합니다. 축제 체험 예약 시스템은 Firestore 에뮬레이터 테스트로 두 행사의 데이터가 서로 섞이지 않는지 확인했습니다.
    evidence:
      - label: campuse_place
        kind: repo
        url: https://github.com/skyhy0228/campuse_place
      - label: vibe_meet
        kind: repo
        url: https://github.com/skyhy0228/vibe_meet
      - label: MoonLight
        kind: repo
        url: https://github.com/skyhy0228/MoonLight
  - title: AI 출력의 오류를 검증하고 예외 상황에 대응하기
    body: 선호 기반 매칭에서는 로컬 LLM이 다시 쓴 추천 문장에 이름이나 수치가 빠지면 사실 기반 초안으로 되돌립니다. 교통대 꿀팁 모음에서는 팀원 데이터를 기존 장소와 연결하지 못하면 목록에 넣지 않아 중복을 막았습니다. AI가 만든 결과를 그대로 쓰지 않고, 잘못되었을 때의 동작을 미리 정해 두었습니다.
    evidence:
      - label: vibe_meet
        kind: repo
        url: https://github.com/skyhy0228/vibe_meet
      - label: campuse_place
        kind: repo
        url: https://github.com/skyhy0228/campuse_place
visibility: public
---

### 진행 방식

1. 만들 서비스의 사용자, 규칙, 예외 상황을 요구사항으로 구체화합니다.
2. 작업 단위로 나눠 Claude Code나 Codex에 구현을 맡깁니다.
3. 결과 코드를 읽고, 테스트를 실행하고, 실제 화면에서 동작을 확인합니다.
4. 요구사항과 다른 부분을 찾아 수정을 지시하고 다시 검증합니다.
