---
title: 굴착기 작업 이미지 검수 도구
shortTitle: 이미지 검수 도구
subtitle: 사람 검수자가 이미지 120장에 작업 여부 라벨을 다는 원격 검수 페이지
category: vibe-coding
parent: vibe-coding
supporting: true
order: 1
period:
  start: '2026-10'
status: completed
team:
  type: personal
role: 검수 절차 설계, AI 코딩 도구를 활용한 구현
summary: 굴착기 조종석에 작업자가 있는지를 사람이 이미지마다 예, 아니오, 판정 불가로 표시하는 도구입니다. 검수자가 모델 예측에 영향을 받지 않도록 예측값을 보여 주지 않고, 검수자별 결과를 CSV로 내보냅니다.
techStack:
  - HTML
  - JavaScript
  - GitHub Pages
highlights:
  - 모델 예측을 숨기고 검수자별로 저장 공간을 분리해, 서로 독립적인 사람 기준 라벨을 모읍니다.
  - 단축키와 진행률 표시, 판정 근거 메모, CSV 내보내기를 지원합니다.
links:
  github: https://github.com/skyhy0228/work_certify
visibility: public
evidence:
  - label: index.html
    kind: code
    url: https://github.com/skyhy0228/work_certify/blob/2bccecc7d21d32e88e49a9f616fbae40617982a8/index.html
---
