---
title: 축제 체험 예약 시스템
shortTitle: 축제 예약 시스템
subtitle: 총동아리연합회 축제 체험 '귀로'와 방탈출 'MoonLight'에 실제로 적용해 예약을 받은 서버리스 웹 서비스
category: vibe-coding
parent: vibe-coding
featured: true
order: 3
detail: true
period:
  start: '2026-09'
  end: '2026-10'
  note: 귀로 9월 29~30일, MoonLight 10월 29일 운영
status: completed
team:
  type: personal
  note: 개발과 운영 담당
role: 기획, 개발, 행사 운영
outcome: 실제 행사 2건에 적용해 예약 접수 운영 (귀로 2026.09.29–30, MoonLight 2026.10.29)
summary: 총동아리연합회 축제의 체험 프로그램 두 건에 실제로 적용해 참가 예약을 받고, 행사가 끝날 때까지 접수를 직접 운영한 예약 사이트입니다. 별도 서버 없이 Firestore 보안 규칙을 백엔드로 삼아, 동시 예약 충돌과 대표자 중복 예약을 서버 쪽에서 막았습니다.
problem: 15분 간격의 한정된 회차를 여러 팀이 동시에 신청하면 같은 회차가 두 팀에 배정되거나, 한 대표자가 여러 회차를 선점할 수 있습니다. 운영진은 입금 확인, 예약 변경, 회차 차단을 한 화면에서 처리해야 했습니다.
techStack:
  - React
  - TypeScript
  - Vite
  - Firebase Authentication
  - Cloud Firestore
  - Firestore Security Rules
  - Python
  - Vitest
  - GitHub Actions
highlights:
  - 실제 행사 두 건(귀로 9월 29~30일, MoonLight 10월 29일)에 적용해 참가 예약 접수를 직접 운영했습니다.
  - 트랜잭션과 보안 규칙으로 실제 접수 중 회차 중복과 대표자 중복 예약을 함께 막았습니다.
  - 접수 중 행사 날짜가 바뀌었을 때도 이미 발급한 예약번호와 입금 상태를 그대로 옮기는 이관 절차를 적용했습니다.
architecture:
  caption: 별도 서버 없이 동작하는 예약 처리 구조
  stages:
    - title: 참가자 화면
      items:
        - 회차 선택, 예약, 조회, 변경, 취소
        - 개인정보가 없는 회차 현황만 읽기
    - title: Firestore 트랜잭션
      items:
        - 회차 상태 확인
        - 예약, 조회 키, 대표자 잠금 문서를 한 번에 기록
    - title: Security Rules
      items:
        - 기록 후 상태(getAfter)로 문서 간 정합성 검증
        - 같은 대표자 잠금 문서의 재생성 거부
    - title: 운영진 화면
      items:
        - 입금 확인, 예약 이동, 회차 차단
        - CSV 내보내기, 감사 로그
  note: GitHub Actions가 빌드해 GitHub Pages로 배포하고, Firebase 설정값은 저장소 밖(Secrets, Variables)에서 주입합니다.
implementation:
  - title: 트랜잭션과 보안 규칙의 역할 분담
    body: 예약 트랜잭션은 회차 상태를 읽어 비어 있을 때만 예약, 조회 키, 회차 상태, 대표자 잠금 문서를 함께 씁니다. 대표자 잠금 문서는 전화번호 해시를 ID로 쓰고, 보안 규칙이 이 문서의 수정을 거부합니다. 같은 대표자가 두 번째 예약을 시도하면 트랜잭션 전체가 거부되고, 화면에는 중복 예약 안내가 나옵니다.
    evidence:
      - label: bookingService.ts
        kind: code
        url: https://github.com/skyhy0228/guiro/blob/56b6d54d995a71342f10abd7430edff9bc0864d4/src/services/bookingService.ts#L111-L150
      - label: firestore.rules
        kind: code
        url: https://github.com/skyhy0228/guiro/blob/56b6d54d995a71342f10abd7430edff9bc0864d4/firestore.rules#L205-L216
  - title: 공개 데이터와 개인정보의 분리
    body: 참가자 화면은 개인정보가 없는 회차 현황 컬렉션만 읽습니다. 예약 상세는 예약번호로 개별 문서만 조회할 수 있고, 목록 조회와 입금 확인은 관리자 계정에만 허용됩니다.
    evidence:
      - label: firestore.rules
        kind: code
        url: https://github.com/skyhy0228/guiro/blob/56b6d54d995a71342f10abd7430edff9bc0864d4/firestore.rules
  - title: 행사별 데이터 분리와 규칙 병합
    body: 두 번째 행사 MoonLight는 귀로의 코드를 재사용하되, 모든 데이터를 행사 문서 아래 하위 컬렉션으로 옮겼습니다. 기존 귀로 규칙을 보존한 채 MoonLight 규칙을 합치는 스크립트를 두고, Rules 에뮬레이터 테스트로 두 행사의 데이터 격리를 확인했습니다.
    evidence:
      - label: MoonLight README
        kind: doc
        url: https://github.com/skyhy0228/MoonLight/blob/cb5afaf9509aef9577fcc3de60f1e653fbe35653/README.md
      - label: tests/rules-test.ts
        kind: test
        url: https://github.com/skyhy0228/MoonLight/blob/cb5afaf9509aef9577fcc3de60f1e653fbe35653/tests/rules-test.ts
challenges:
  - problem: MoonLight 접수를 연 뒤 행사 날짜를 10월 28일에서 29일로 정정해야 했습니다. 이미 발급한 예약번호와 입금 상태는 그대로 유지해야 했습니다.
    solution: 기본이 dry-run인 이관 스크립트로 진행했습니다. 운영 중인 규칙이 검토한 버전과 다르면 중단하고, 회차·예약·조회 키·대표자 잠금의 일관성을 먼저 검사합니다. 실제 적용 때는 비공개 백업, 이전 접수 마감, 규칙 배포, 조건부 단일 커밋, 필드 단위 재확인 순서를 따릅니다.
    result: 날짜 정정 전에 발급한 예약번호로도 조회·변경·취소할 수 있게 했고, 예약번호와 입금 상태 보존을 단위 테스트로 확인했습니다.
    evidence:
      - label: scripts/migrateEventDate.py
        kind: code
        url: https://github.com/skyhy0228/MoonLight/blob/cb5afaf9509aef9577fcc3de60f1e653fbe35653/scripts/migrateEventDate.py
      - label: tests/migration-test.py
        kind: test
        url: https://github.com/skyhy0228/MoonLight/blob/cb5afaf9509aef9577fcc3de60f1e653fbe35653/tests/migration-test.py
contribution:
  mine:
    - 예약 흐름, 관리자 화면, Firestore 데이터 구조와 보안 규칙 설계·구현 (귀로)
    - 귀로 코드를 재사용한 MoonLight 구성, 행사별 데이터 분리, 규칙 병합
    - 실제 행사의 접수 운영과 배포
  aiAssist: AI 코딩 도구로 구현하고, 결과를 검토·테스트한 뒤 실제 행사에 적용했습니다. MoonLight의 날짜 정정 이관 스크립트와 테스트는 Codex가 작성했고, 검토한 뒤 병합했습니다.
  evidence:
    - label: cb5afaf (병합)
      kind: commit
      url: https://github.com/skyhy0228/MoonLight/commit/cb5afaf9509aef9577fcc3de60f1e653fbe35653
evaluation:
  - metric: 자동 테스트
    value: 예약 규칙 단위 테스트, 보안 규칙 에뮬레이터 테스트, 이관 테스트 4개
    context: 예약금·인원·예약번호 형식 규칙, 두 행사 데이터 격리, 예약번호·입금 상태 보존을 검사합니다. 수동 시나리오 문서도 함께 두었습니다.
    caveat: 테스트는 CI에 연결되어 있지 않아 로컬에서 실행합니다.
    evidence:
      - label: MoonLight tests/
        kind: test
        url: https://github.com/skyhy0228/MoonLight/tree/cb5afaf9509aef9577fcc3de60f1e653fbe35653/tests
limitations:
  - 예약번호만 알면 조회·변경·취소가 가능해, 예약번호가 사실상 유일한 비밀입니다.
  - 예약 건수와 이용자 수는 저장소에 기록되어 있지 않습니다.
links:
  github: https://github.com/skyhy0228/guiro
visibility: public
evidence:
  - label: guiro 저장소
    kind: repo
    url: https://github.com/skyhy0228/guiro
  - label: MoonLight 저장소
    kind: repo
    url: https://github.com/skyhy0228/MoonLight
---

### 실제 행사 적용

- 귀로: 총동아리연합회와 사랑방 극 예술연구회가 운영한 축제 스릴러파크 체험. 2026년 9월 29일과 30일, 날마다 15개 회차의 예약을 받았습니다.
- MoonLight: 방탈출 체험. 2026년 10월 29일 17시부터 20시까지 15분 간격 12개 회차, 팀당 2~4명을 받았고 예약금은 전액 기부했습니다.

두 행사 모두 참가 예약을 이 사이트로 받았고, 운영진은 관리자 화면으로 입금 확인과 예약을 관리했습니다.
