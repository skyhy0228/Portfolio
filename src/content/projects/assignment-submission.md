---
title: 과제 제출 시스템
subtitle: 학생 재제출 버전 관리와 교수자 채점·일괄 다운로드를 지원하는 교내망용 서비스
category: vibe-coding
parent: vibe-coding
order: 4
period:
  start: '2026-09'
  end: '2026-10'
status: prototype
team:
  type: personal
role: 요구사항 정의, AI 코딩 도구 활용 구현, 검증
summary: 학생이 과제 파일을 제출·재제출하면 버전별로 보관하고 지각 여부를 계산합니다. 교수자는 미제출자 확인, 점수·피드백 입력, 최종본 일괄 다운로드, 제출 현황 CSV 내보내기를 할 수 있습니다.
techStack:
  - React
  - Vite
  - Express
  - SQLite
  - JWT
  - Docker
  - Codex
highlights:
  - 사용자별 버전 번호와 덮어쓰기 방지 파일명, SHA-256 해시로 제출 파일을 보관합니다.
  - 한글 파일명 복원, 경로 조작 방지, RFC 5987 다운로드 헤더를 적용했습니다.
contribution:
  mine:
    - 수업 운영 흐름을 바탕으로 한 요구사항 정의와 기능 검증
  aiAssist: 저장소 이름과 작업 경로가 바이브 코딩 작업임을 보여 주며, 한글 파일명 처리와 Docker 패키징 커밋 1건은 Codex가 작성했습니다.
limitations:
  - 실제 수업에서 사용한 기록은 없고, 자동 테스트 대신 실행 중인 서버를 호출하는 스모크 스크립트만 있습니다.
links:
  github: https://github.com/skyhy0228/vibe_workcheck
visibility: public
evidence:
  - label: submissionService.js
    kind: code
    url: https://github.com/skyhy0228/vibe_workcheck/blob/b875961faadb2b247d0f43833137e05f236b9f19/server/src/services/submissionService.js
---
