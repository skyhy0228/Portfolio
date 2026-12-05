---
title: 교통대 꿀팁 모음
subtitle: 학생들이 직접 모은 맛집·장소·생활 정보를 검색하는 캠퍼스 PWA
category: vibe-coding
parent: vibe-coding
order: 2
detail: true
period:
  start: '2026-10'
  end: '2026-11'
status: completed
team:
  type: team
  note: 같은 수업 팀원 3명의 프로젝트 데이터를 통합
role: 요구사항 정리, 팀원 데이터 통합, AI 코딩 에이전트 활용 구현, 테스트 게이트 구성
summary: 국립한국교통대학교 충주캠퍼스 학생들이 수업 1주차에 제출한 추천 데이터 317개 항목을 검색·필터·지도로 보여 주는 설치형 웹앱입니다. 팀원 세 명의 프로젝트 데이터를 한 서비스로 합쳤고, Claude Code를 활용해 구현했습니다.
problem: 학생들이 모은 정보는 엑셀 한 장과 팀원별 저장소 세 곳에 흩어져 있었고, 같은 장소도 저장소마다 이름과 표기가 달랐습니다. 원본을 훼손하지 않으면서 한 화면에서 검색할 수 있어야 했습니다.
techStack:
  - React
  - TypeScript
  - Vite
  - Supabase
  - Leaflet
  - PWA
  - Node.js test runner
  - Playwright
  - axe-core
  - GitHub Actions
  - Claude Code
highlights:
  - 팀원 프로젝트의 중국어 번역 데이터(173곳)를 합쳐 한국어·중국어·영어 화면 전환을 지원합니다.
  - 정규화한 이름과 별칭 사전으로 팀원 데이터를 기존 장소에 1:1로 연결하고, 연결하지 못한 항목은 목록에 넣지 않아 중복을 막았습니다.
  - 원본 엑셀은 수정하지 않고, 정리 규칙과 처리 건수를 변환 단계에서 보고하게 했습니다.
  - 단위·E2E·접근성 테스트를 통과해야 배포되도록 GitHub Actions를 구성했습니다.
architecture:
  caption: 데이터 변환부터 배포까지의 흐름
  stages:
    - title: 원본 데이터
      items:
        - 학생 제출 엑셀 317개 항목
        - 팀원 저장소 3곳의 데이터 파일
    - title: 변환 스크립트
      items:
        - 이름 정규화와 별칭 사전으로 연결
        - 이름·날짜·위치·운영시간 정리, 처리 건수 보고
    - title: 웹앱
      items:
        - 검색, 필터, 지도, 캠퍼스 지도
        - 한국어·중국어·영어 화면, PWA
        - Supabase 회원·후기·제보 (키가 없으면 브라우저 저장)
    - title: 배포 게이트
      items:
        - 단위 테스트와 가짜 지도·백엔드를 쓴 E2E
        - axe-core 접근성 검사 통과 시 GitHub Pages 배포
implementation:
  - title: 원본을 덮어쓰지 않는 데이터 통합
    body: 공백, 괄호, 지점 표기, 학교 이름을 뗀 이름이 같은 장소끼리 연결하고, 이름이 다른 같은 장소는 별칭 파일에 등록합니다. 같은 건물의 다른 가게가 잘못 이어지는 것을 막기 위해 주소는 연결 기준으로 쓰지 않습니다. 팀원 데이터는 원본 칸을 덮어쓰지 않고 별도 필드로 붙입니다.
    evidence:
      - label: scripts/lib/teams.mjs
        kind: code
        url: https://github.com/skyhy0228/campuse_place/blob/27dc4d267d814fa4418325e91925ccd2d718e92d/scripts/lib/teams.mjs#L8-L66
  - title: 실제 서비스 없이 검증하는 E2E
    body: 카카오 지도 SDK와 Supabase를 테스트용 가짜 객체로 바꿔, 실제 키와 네트워크 없이 화면 동작과 전송 요청을 확인합니다. 접근성 검사는 밝은·어두운 화면과 언어별 화면에서 axe-core로 실행합니다.
    evidence:
      - label: tests/e2e/helpers.mjs
        kind: test
        url: https://github.com/skyhy0228/campuse_place/blob/27dc4d267d814fa4418325e91925ccd2d718e92d/tests/e2e/helpers.mjs
      - label: 배포 워크플로
        kind: code
        url: https://github.com/skyhy0228/campuse_place/blob/27dc4d267d814fa4418325e91925ccd2d718e92d/.github/workflows/deploy.yml
technicalDecisions:
  - decision: 팀원 데이터 중 일부는 가져오지 않음
    reason: 자취방 시세는 민간 매물 정보를 다시 게시하는 문제가 있었고, 학번과 이름만으로 로그인하는 방식은 비밀번호가 없어 다른 사람이 대신 로그인할 수 있었습니다. 그래서 두 기능은 통합 대상에서 제외했습니다.
    evidence:
      - label: README 팀원 작업 통합
        kind: doc
        url: https://github.com/skyhy0228/campuse_place/blob/27dc4d267d814fa4418325e91925ccd2d718e92d/README.md
contribution:
  mine:
    - 서비스 요구사항 정리와 팀원 데이터 통합 규칙 설계
    - 팀원 프로젝트(vanilla JS)를 React·TypeScript로 재구성 (Claude Code 활용)
    - 데이터 변환 파이프라인과 테스트 게이트가 있는 배포 구성
  team:
    - 팀원 세 명의 원본 프로젝트(캠퍼스 지도, 중국어 안내, 맛집 지도와 디자인)
    - 검색 중심 첫 화면 개편 커밋 1건
  aiAssist: Claude Code로 구현했습니다(커밋 9개 모두 Claude 공동 작성 기록). 요구사항과 데이터 통합 규칙을 정하고, 테스트와 화면 확인으로 결과를 검증했습니다.
  evidence:
    - label: 커밋 기록
      kind: repo
      url: https://github.com/skyhy0228/campuse_place/commits/main
evaluation:
  - metric: 자동 테스트 규모
    value: 단위 44개, E2E 약 113개
    context: 테스트 코드의 test() 개수를 센 값입니다. 배포 워크플로는 두 테스트를 모두 통과해야 빌드·배포합니다.
    caveat: 실제 Supabase의 행 수준 보안(RLS) 정책은 자동 테스트하지 않습니다.
    evidence:
      - label: tests/
        kind: test
        url: https://github.com/skyhy0228/campuse_place/tree/27dc4d267d814fa4418325e91925ccd2d718e92d/tests
limitations:
  - 방문자 수나 회원 수 같은 사용 기록은 저장소에 없습니다.
  - 음식 예시 사진은 팀원이 생성형 AI로 만든 이미지이며 실제 메뉴 사진이 아닙니다.
links:
  github: https://github.com/skyhy0228/campuse_place
  demo: https://skyhy0228.github.io/campuse_place/
images:
  - src: ../../assets/projects/campuse-place-home.png
    alt: 교통대 꿀팁 모음의 첫 화면. 가운데에 '무엇을 찾고 있나요?' 검색창이 있고, 아래에 수강신청·장학금·학교 버스 같은 추천 주제와 맛집·장소·정보 바로가기가 놓여 있다.
    caption: 배포된 서비스의 검색 중심 첫 화면 (2026년 12월 캡처)
visibility: public
evidence:
  - label: campuse_place 저장소
    kind: repo
    url: https://github.com/skyhy0228/campuse_place
---
