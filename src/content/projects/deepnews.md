---
title: DeepNews
subtitle: 기사를 읽는 화면에서 광고성 판별, 요약, 개인화 추천을 보여 주는 뉴스 분석 서비스
category: ai-ml
featured: true
order: 2
detail: true
period:
  start: '2025-08'
  end: '2026-10'
status: prototype
team:
  type: team
  size: 4
  lead: true
  note: 팀 졸업작품
role: 팀장, 뉴스 데이터 처리와 개인화 추천 개발
summary: Chrome 확장 프로그램 사이드 패널에서 기사 요약, 기사 분석, 광고성 기사 판별, 핵심 키워드, 개인화 뉴스 추천을 함께 보여 주는 팀 졸업작품입니다. 팀장을 맡아 뉴스 데이터 처리와 개인화 추천 로직을 설계·구현했습니다.
problem: 기사형 광고는 일반 기사와 구별하기 어렵고, 읽은 기록이 없는 신규 사용자에게는 추천 근거가 없습니다. 또 네이버 뉴스의 robots.txt와 약관이 자동 수집을 막고 있어, 초기의 크롤링 기반 수집 구조를 그대로 쓸 수 없었습니다.
techStack:
  - Python
  - FastAPI
  - PostgreSQL
  - SQLAlchemy
  - Apache Airflow
  - Hugging Face Transformers
  - Kiwi
  - multilingual-e5
  - Chrome Extension (MV3)
  - GitHub Actions
highlights:
  - 기사 핵심 키워드의 TF-IDF 벡터와 코사인 유사도로 관련 뉴스를 고르고, 관심 키워드·분야·최신성을 더해 순위를 매기는 추천을 구현했습니다.
  - 가입 때 고른 관심 분야로 Cold Start를 해결하고, 읽은 기록이 쌓이면 실제 이용 이력이 추천을 이끌게 했습니다. 이미 읽은 기사와 제외 키워드가 든 기사는 후보에서 뺍니다.
  - 자동 수집 금지 정책에 맞춰 직접 만든 크롤러를 걷어내고, 빅카인즈 import와 사용자 브라우저 본문 기반으로 수집 구조를 바꿨습니다.
architecture:
  caption: main 브랜치 기준 데이터 흐름
  stages:
    - title: 기사 입력
      items:
        - 빅카인즈 엑셀 import (Airflow inbox DAG)
        - '확장 프로그램: 사용자가 연 기사의 본문 추출'
    - title: 분석 API (FastAPI)
      items:
        - 본문 정제, 빅카인즈 본문 앞부분 대조
        - 광고성 판별 (RoBERTa 분류기)
        - 요약 (KoBART)
        - 'Kiwi 명사구 + e5 문맥 점수 + MMR 키워드'
    - title: PostgreSQL
      items:
        - 기사, 키워드, 분석 결과
        - 사용자, 읽은 기록, 관심 분야, 관심 키워드
    - title: 개인화 추천
      items:
        - '후보: 키워드 300, 분야별 40, 최신 50'
        - TF-IDF 코사인과 관심 키워드·분야·최신성 가산점
        - 같은 사건 기사 중복 제거
    - title: 사이드 패널
      items:
        - 요약, 광고성, 키워드를 먼저 표시
        - 추천은 별도 요청으로 이어서 표시
  note: 광고 분류기와 KoBART 요약 모델의 학습은 팀원이 맡았습니다. 서버는 기사 URL에 직접 접속하지 않고, 브라우저가 추출한 본문만 받습니다.
implementation:
  - title: 개인화 추천 점수
    body: 현재 기사와 사용자 관심 프로필을 키워드 TF-IDF 벡터로 나타냅니다. 관련도는 현재 기사와의 코사인 0.6과 프로필과의 코사인 0.4를 섞고, 일치한 관심 키워드(최대 0.3), 같은 관심 분야(0.15 × 분야 강도), 최신성(7일 반감기)을 더합니다. 프로필은 읽은 기사 키워드에 14일 반감기와 읽은 횟수를 반영합니다. 제목 2-gram Jaccard 0.25 이상인 같은 사건 기사는 하나만 남깁니다.
    evidence:
      - label: ranking.py 상수
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/personalization/ranking.py#L18-L56
      - label: 점수 계산
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/personalization/ranking.py#L276-L286
  - title: 관심 분야 콜드 스타트
    body: 가입할 때 빅카인즈 대분류 8개 중 관심 분야를 고르면, DB 기사에서 분야별 대표어 25개(분야 안 비율 × log lift)를 계산해 프로필에 섞습니다. 분야 강도는 1/(1 + 읽은 기사 수/10)로 줄어들되 0.3 아래로는 내려가지 않습니다. 기록이 쌓일수록 실제 열람 행동이 추천을 이끌고, 나중에 바꾼 관심 분야도 계속 반영됩니다.
    evidence:
      - label: 3d3d2ed
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/3d3d2ed250a34da53c580180575572df32eaebff
      - label: topic_strength
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/personalization/ranking.py#L152-L154
  - title: 이미 읽은 기사와 제외 키워드 필터링
    body: 사용자가 이미 읽은 기사와 지금 보고 있는 기사는 후보를 조회하는 단계에서 뺍니다. 최근에 읽은 기사와 제목이 비슷한 다른 언론사 기사도 같은 사건으로 보고 건너뜁니다. 사용자가 제외로 지정한 키워드는 후보를 찾는 씨앗 단어에서 빼고, 그 키워드가 든 기사는 순위 계산 전에 제거합니다.
    evidence:
      - label: 후보 조회와 제외 목록
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/61630778fbe46a146d5e499c587edcc60f8bf7f6/backend/domains/personalization/service.py#L118-L140
      - label: 제외 키워드 후보 제거
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/61630778fbe46a146d5e499c587edcc60f8bf7f6/backend/domains/personalization/ranking.py#L250-L258
  - title: 정책에 맞춘 수집 구조 재설계
    body: 2026년 10월에 네이버 뉴스의 robots.txt가 모든 봇을 막고 있음을 확인하고, 4월에 직접 만든 크롤러를 포함한 서버 크롤링 경로를 삭제했습니다. 대신 빅카인즈 엑셀 import와 Airflow inbox DAG, 사용자가 클릭한 탭의 본문만 분석하는 수집 도우미를 만들었습니다. 다른 사용자가 가짜 본문으로 후보 기사를 먼저 등록하지 못하도록, 빅카인즈 본문 앞 200자와 2-gram 포함률을 대조합니다.
    evidence:
      - label: 3d3d2ed
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/3d3d2ed250a34da53c580180575572df32eaebff
      - label: 089cfea (수집 도우미)
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/089cfeab6f35df8538bfac97c9562bb9444f9d5f
  - title: 응답 지연 개선
    body: 서버 시작 시 형태소 분석기, 모델, 분야 대표어를 미리 불러옵니다. 대표어 캐시가 만료되면 기존 값으로 응답하면서 백그라운드에서 다시 계산합니다. 분석 요청에서 추천 계산을 빼고, 패널이 결과를 먼저 그린 뒤 추천을 따로 받게 했습니다.
    evidence:
      - label: 4ef9f81
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/4ef9f8157796da769b236ec2524e9a38b3e7ad72
  - title: 한국어 키워드 추출 개선
    body: Okt 빈도 상위어에 형태소 오분석(상승률이 상+승률로 나뉘는 등)과 일반어가 많았습니다. Kiwi 명사구로 바꾸고 빈도·IDF·위치(제목, 요약, 앞부분) 점수에 multilingual-e5 문장 임베딩 유사도를 반씩 섞은 뒤, MMR로 서로 겹치지 않는 키워드를 고릅니다.
    evidence:
      - label: 08cf1ca
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/08cf1ca670126eddb15ba25f6eae9c21d11ddc38
      - label: '6163077'
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/61630778fbe46a146d5e499c587edcc60f8bf7f6
technicalDecisions:
  - decision: MIND 기반 행동 모델 대신 한국어 기사 키워드의 TF-IDF 추천
    reason: 초기에는 MIND(Microsoft News Dataset)의 뉴스 제목·요약을 임베딩하고 클릭 이력으로 사용자 관심사를 표현해, 뉴스 간 벡터 유사도와 행동 정보를 함께 쓰는 방식을 검토했습니다. 그러나 MIND는 2019년 영어 뉴스라 한국어 뉴스와 언어가 다르고, 국내 사용자와 관심사·행동 분포도 다릅니다. 기사 본문 전체가 없고 과거 기사 URL로 원문을 확보하기도 어려웠습니다. 그래서 실제로 확보할 수 있는 한국어 뉴스 데이터의 키워드로 TF-IDF 벡터를 만들고, 관심 분야와 열람 기록을 반영하는 방식으로 구현했습니다. MIND 기반 모델은 학습하거나 정량 비교하지 않았고, 초기 기술 검토에 그쳤습니다.
  - decision: 네이버 검색 API 결과는 저장하지 않고 그대로 전달
    reason: API 약관이 결과의 저장·캐시, AI 입력, 재정렬을 금지합니다. 그래서 DB, 로그, 확장 프로그램 저장소 어디에도 남기지 않고 패널에 그대로 보여 줍니다.
    evidence:
      - label: 089cfea
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/089cfeab6f35df8538bfac97c9562bb9444f9d5f
  - decision: 모델 추론은 DB 세션 밖에서, 동시 2건으로 제한
    reason: 느린 추론이 DB 연결을 붙잡지 않도록 세션을 둘로 나눴습니다. 공용 GPU(MIG)에서 측정해 보니 동시 2~3건은 분당 약 180건, 4건 이상은 약 70건으로 떨어져, 동시 추론을 2건으로 묶고 120초를 넘게 기다리면 503을 돌려줍니다.
    evidence:
      - label: analysis/service.py
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/analysis/service.py#L12-L20
      - label: 63b96da
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/63b96da1debeca18c03e8d7ac7fa13a55ef94b42
challenges:
  - problem: Supabase 무료 한도를 넘어 DB가 멈췄고, 연결 끊김과 statement timeout으로 분석 API가 500을 냈습니다.
    solution: 공용 GPU 서버에 root 권한 없이 PostgreSQL 17을 설치하고, pg_dump와 복원 뒤 테이블별 행 수를 대조하는 이전 스크립트를 만들었습니다.
    evidence:
      - label: d3dde82
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/d3dde82343c54467374c2c01c321cfdbed59efd2
  - problem: 신문사 등록 정보와 저작권 문구가 본문에 섞여 요약과 키워드 품질을 떨어뜨렸습니다.
    solution: 본문 끝의 신문사 정보를 지우는 정제 단계를 넣고, 남은 본문이 80자보다 짧으면 분석하지 않고 거절합니다.
    evidence:
      - label: e1ecffd
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/e1ecffd79e5ef2ca6147a683f36db6924409ac80
contribution:
  mine:
    - '팀장: 4인 팀 졸업작품 진행'
    - '개인화 추천 로직 설계·구현: TF-IDF 코사인 랭킹, 관심 분야 Cold Start, 읽은 기사·제외 키워드 필터링, 관련 테스트'
    - '뉴스 데이터 처리: 빅카인즈 import와 Airflow inbox DAG, 수집 도우미, 본문 정제, Kiwi 기반 키워드 추출 개선'
    - '계정 기능: scrypt 비밀번호 해시, 세션 토큰 해시 저장, 로그인·가입 횟수 제한'
    - 응답 지연 개선, PostgreSQL 이전, GitHub Actions CI
    - 초기 DB 스키마(핵심 테이블 4개)와 확장 프로그램 패널 0.3 개편
  team:
    - Spring에서 FastAPI로의 백엔드 전환, 모델 연동, 확장 프로그램 최초 골격
    - 광고 분류기(klue/roberta-base)와 KoBART 요약 모델의 학습·평가
    - 확장 프로그램 로그인 화면
  aiAssist: 마무리 단계의 본인 커밋 12개는 모두 Claude Code와 함께 작성했습니다(Co-Authored-By 기록). 6월의 협업 필터링 실험은 codex/ 접두어 브랜치에서 진행했습니다.
  evidence:
    - label: 커밋 기록 (main)
      kind: repo
      url: https://github.com/KKKIMDG/DeepNews/commits/main
evaluation:
  - metric: 단위 테스트
    value: Python 82개 (추천·개인화 23개)
    context: GitHub Actions에서 push와 PR마다 실행하도록 구성했습니다.
    caveat: CI 실행 결과는 저장소로 확인할 수 없습니다.
    evidence:
      - label: tests/test_personalization.py
        kind: test
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/tests/test_personalization.py
  - metric: 요약 ROUGE-L (KoBART)
    value: '0.330'
    context: AI Hub 신문요약 검증 분할 500건. ROUGE-1 0.375, ROUGE-2 0.247.
    caveat: 요약 모델 학습을 맡은 팀원이 측정한 검증셋 기준 값입니다.
    evidence:
      - label: 평가 결과 JSON
        kind: doc
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/ai/evaluation_results/summary_validation_20261102.json
limitations:
  - 추천 품질을 측정하는 오프라인 지표(HitRate, NDCG 등)는 아직 없습니다.
  - 협업 필터링(사용자·기사 기반, MIND SVD)은 별도 브랜치에서 목업 데모로만 시도했고 main에는 반영하지 않았습니다.
  - 개체명 추출은 DB 필드만 있고 구현하지 않았습니다.
links:
  github: https://github.com/KKKIMDG/DeepNews/tree/dev
visibility: public
evidence:
  - label: DeepNews 팀 저장소
    kind: repo
    url: https://github.com/KKKIMDG/DeepNews/tree/dev
---

### 팀 전체 범위와 본인 담당

DeepNews는 뉴스 수집·처리, 요약 모델, 광고 판별 모델, 추천 기능, API와 DB, Chrome 확장 프로그램으로 이루어진 팀 프로젝트입니다. 이 가운데 팀장으로 프로젝트를 이끌며 뉴스 데이터 처리와 개인화 추천 로직의 설계·구현을 맡았습니다. 모델 학습처럼 팀원이 맡은 부분은 아래 '역할과 기여'에 나눠 적었습니다.
