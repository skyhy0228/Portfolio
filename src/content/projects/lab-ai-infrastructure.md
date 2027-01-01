---
title: 연구실 AI 인프라 구축 및 운영
shortTitle: 연구실 AI 인프라
subtitle: GPU 서버 2대와 파일 서버 2대를 위한 25GbE 연구 환경 구축 및 장애 대응
category: infrastructure
order: 1
detail: true
featured: true
status: completed
team:
  type: team
  note: 연구실 공용 인프라 (참여 인원 미기재)
role: GPU 및 파일 서버 연구 환경 구성, 네트워크 및 분산 스토리지 구축, 서버 관리
outcome: 초기 연구 환경 구축 완료, 공용 서버 운영 및 장애 대응 경험
summary: AI Data Science 연구실의 A100·A6000 GPU 서버와 파일 서버 2대에 Ubuntu 연구 환경, 25GbE 네트워크 및 GlusterFS를 구성했습니다. 공용 연구 환경의 자원 점검과 장애 조사, 메모리 증설 및 로컬 모델 미세조정을 수행했습니다.
problem: 연구원들이 공용 GPU에서 AI 모델을 학습하려면 서버 간 데이터 공유와 안정적인 컴퓨팅 자원 관리가 필요했습니다.
techStack: [Ubuntu, Linux, SSH, NVIDIA GPU, CUDA, NVIDIA MIG, 25GbE, GlusterFS]
highlights:
  - GPU 서버 2대와 파일 서버 2대의 연구 환경 구성 및 25GbE 네트워크 구축
  - GlusterFS 학습 데이터 공유, MIG 및 서버 자원 사용 현황 점검
  - A100 서버 OOM 기록 조사, 지도교수 보고, RAM 증설 및 기본 동작 검증
architecture:
  caption: 연구실의 학습 데이터 공유 구조 (개념도)
  stages:
    - title: GPU 연구 서버
      items: [A100 GPU 서버, A6000 GPU 서버, Ubuntu 모델 학습 환경]
      state: completed
    - title: 고속 연결
      items: [25GbE 네트워크, 서버별 네트워크 카드 및 포트 연결]
      state: completed
    - title: 공유 저장소
      items: [파일 서버 2대, GlusterFS 기반 학습 데이터 공유]
      state: completed
  note: 서버의 내부 주소와 세부 배치 정보는 생략했습니다.
contribution:
  mine:
    - Ubuntu 기반 GPU 및 파일 서버의 연구 환경 설정과 관리
    - 25GbE 네트워크 카드 장착, 포트 연결 및 연결 상태 확인
    - GlusterFS 분산 파일시스템 구축과 A100 MIG 구성·자원 점검
    - 시스템 로그, 메모리, 프로세스, 스토리지 이용 현황 분석
    - 졸업작품에 활용한 로컬 AI 모델의 파인튜닝
    - 장애 발생 시 지도교수 보고 및 다른 연구원의 실험 일정 고려
implementation:
  - title: 서버와 분산 스토리지 연결
    body: GPU 서버에서 모델을 학습할 때 데이터 공유가 가능하도록 25GbE 네트워크와 GlusterFS 환경을 구성했습니다. 네트워크 카드를 장착하고 포트별 연결 상태를 확인했습니다.
  - title: 공용 GPU 환경 운영
    body: GPU MIG 사용 현황, 시스템 메모리, 실행 프로세스와 스토리지를 점검했습니다. 공용 자원의 설정 변경이 다른 연구원의 모델 학습에 미치는 영향을 고려했습니다.
challenges:
  - problem: A100 GPU 서버가 멈춘 뒤 장애 원인을 조사하는 과정에서 과거 OOM으로 Python 및 데이터 처리 프로세스가 강제 종료된 기록을 발견했습니다.
    solution: 시스템 RAM 사용량, 실행 프로세스 및 서버 자원을 점검하고 지도교수에게 로그 분석 결과와 메모리 증설 필요성을 보고했습니다. 기존 RAM 사양과 호환성을 검토하고 연구원들의 실험 일정을 고려해 메모리 증설 및 기본 동작 테스트를 진행했습니다.
    result: 증설 후 메모리 인식과 기본 동작을 확인했으며 점검 결과를 공유하기 위한 Slack 공지와 이메일을 작성했습니다. 기본 검사에서 별다른 오류가 확인되지 않았지만 장시간 안정성 테스트의 범위와 추후 오류 발생 시 확인 필요성을 함께 담았습니다.
limitations:
  - 당시 멈춤과 과거 OOM 기록 사이의 직접적인 인과관계는 확정하지 않았습니다. 메모리 증설이 장애의 완전한 해결이나 재발 방지를 보장한다는 의미는 아닙니다.
  - 장시간 안정성 검증을 완료했다고 주장하지 않습니다. 이 OOM 기록은 GPU VRAM이 아니라 시스템 RAM 관련 기록입니다.
visibility: private
---
