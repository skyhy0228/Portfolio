---
title: 도서관 대출 시뮬레이터
subtitle: 대출·반납과 연체 정지 규칙을 Python으로 구현한 실기 과제
category: vibe-coding
parent: vibe-coding
supporting: true
order: 2
period:
  start: '2026-10'
status: completed
team:
  type: personal
role: 규칙 해석, AI 결과 검증
summary: 도서관 대출·반납과 연체 정지 규칙을 Python 클래스로 구현한 바이브 코딩 실기 시험 과제입니다. 연체 정지 기간을 구간으로 저장해 대출할 때만 검사하고, 같은 파일을 Pyodide로 불러 웹 화면에서도 실행합니다.
techStack:
  - Python
  - Pyodide
  - Claude Code
highlights:
  - 교수자 안내에 따라 연체 정지 방식을 누적식에서 구간식으로 변경
contribution:
  mine:
    - 문제 규칙 해석과 경계 조건 검증
  aiAssist: AI에게 구현을 맡기고 결과를 검증하는 형식의 시험이었고, Claude Code로 구현했습니다(커밋의 공동 작성 기록).
links:
  github: https://github.com/skyhy0228/vibe_mid_test2
visibility: public
evidence:
  - label: solution.py
    kind: code
    url: https://github.com/skyhy0228/vibe_mid_test2/blob/158f09e201b889414020bb3dfe2ce54622aaabf0/solution.py
---
