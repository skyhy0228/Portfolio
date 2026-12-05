---
title: 강의실 예약
subtitle: 예약 시간 충돌을 검사하는 Python 예약 규칙을 브라우저에서 그대로 실행한 실기 과제
category: vibe-coding
parent: vibe-coding
order: 6
period:
  start: '2026-10'
status: completed
team:
  type: personal
role: 규칙 해석, AI 결과 검증
summary: 강의실 예약 생성·취소와 예약 시간 충돌 검사를 Python 클래스로 구현한 바이브 코딩 실기 시험 과제입니다. 끝나는 시각에 바로 시작하는 예약은 허용하도록 반열린 구간으로 겹침을 판단하고, 같은 Python 파일을 Pyodide로 불러 웹 화면에서도 실행합니다.
techStack:
  - Python
  - Pyodide
  - Claude Code
highlights:
  - 예약 생성·취소와 반열린 구간 기반 시간 충돌 검사
  - 같은 Python 파일을 Pyodide로 불러 브라우저 화면에서도 그대로 실행
contribution:
  mine:
    - 문제 규칙 해석과 경계 조건 검증
  aiAssist: AI에게 구현을 맡기고 결과를 검증하는 형식의 시험이었고, Claude Code로 구현했습니다(커밋의 공동 작성 기록).
links:
  github: https://github.com/skyhy0228/vibe_mid_test
visibility: public
evidence:
  - label: solution.py
    kind: code
    url: https://github.com/skyhy0228/vibe_mid_test/blob/c009a5a03a000d06f07f2f8f921352efda69988a/solution.py
---
