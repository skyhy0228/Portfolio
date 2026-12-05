---
title: DeepNews
subtitle: 기사를 읽는 화면에서 광고성 판별, 요약, 개인화 추천을 제공하는 Chrome 확장 프로그램 기반 뉴스 분석 서비스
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
summary: Chrome 확장 프로그램의 사이드 패널에서 기사 요약, 기사 분석, 광고성 기사 판별, 핵심 키워드, 개인화 뉴스 추천을 함께 제공하는 4인 팀 졸업작품입니다. 팀장을 맡았고, 뉴스 데이터 처리와 개인화 추천 로직을 설계·구현했습니다.
problem: 기사형 광고는 일반 기사와 구별하기 어렵고, 열람 기록이 없는 신규 사용자에게는 추천에 쓸 데이터가 부족합니다. 또한 네이버 뉴스의 robots.txt와 약관이 자동 수집을 금지하고 있어, 초기의 크롤링 기반 수집 구조를 그대로 사용할 수 없었습니다.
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
  - 기사의 핵심 키워드를 TF-IDF 벡터로 표현하고 코사인 유사도로 관련성을 계산했습니다. 여기에 사용자 관심 키워드와 분야, 기사 최신성을 반영해 추천 순위를 결정했습니다.
  - 가입 시 선택한 관심 분야를 활용해 신규 사용자의 추천 데이터 부족 문제를 완화했습니다. 이후 기사 열람 이력이 쌓일수록 실제 이용 기록을 더 많이 반영하도록 구성했습니다.
  - 자동 수집을 금지하는 정책에 맞춰 서버 크롤링 경로를 없애고, 빅카인즈 데이터와 사용자가 연 기사 본문을 활용하는 방식으로 수집 구조를 바꿨습니다.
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
        - 사용자, 열람 기록, 관심 분야, 관심 키워드
    - title: 개인화 추천
      items:
        - '후보: 키워드 300, 분야별 40, 최신 50'
        - TF-IDF 코사인 유사도와 관심 키워드·분야·최신성 가산점
        - 같은 사건 기사 중복 제거
    - title: 사이드 패널
      items:
        - 요약, 광고성, 키워드를 먼저 표시
        - 추천은 별도 요청으로 이어서 표시
  note: 광고 분류기와 KoBART 요약 모델의 학습은 팀원이 맡았습니다. 서버는 기사 URL에 직접 접속하지 않고, 브라우저가 추출한 본문만 받습니다.
implementation:
  - title: 개인화 추천 점수
    body: 현재 기사와 사용자 관심 프로필을 키워드 TF-IDF 벡터로 표현합니다. 관련도는 현재 기사와의 코사인 유사도(가중치 0.6)와 프로필과의 코사인 유사도(0.4)를 합해 계산하고, 일치한 관심 키워드(최대 0.3), 같은 관심 분야(0.15 × 분야 반영 강도), 최신성(반감기 7일)을 더합니다. 프로필에는 읽은 기사의 키워드를 반감기 14일과 열람 횟수에 따라 반영합니다. 제목 2-gram Jaccard 유사도가 0.25 이상인 같은 사건 기사는 하나만 남깁니다.
    evidence:
      - label: ranking.py 상수
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/personalization/ranking.py#L18-L56
      - label: 점수 계산
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/personalization/ranking.py#L276-L286
  - title: 관심 분야를 활용한 Cold Start 대응
    body: 가입할 때 빅카인즈 대분류 8개 중 관심 분야를 고르면, DB의 기사에서 분야별 대표어 25개(분야 내 비율 × log lift)를 계산해 프로필에 더합니다. 분야 반영 강도는 1/(1 + 읽은 기사 수/10)로 줄어들지만 0.3 아래로는 내려가지 않습니다. 열람 기록이 쌓일수록 실제 이용 기록의 비중이 커지고, 나중에 바꾼 관심 분야도 계속 반영됩니다.
    evidence:
      - label: 3d3d2ed
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/3d3d2ed250a34da53c580180575572df32eaebff
      - label: topic_strength
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/personalization/ranking.py#L152-L154
  - title: 이미 읽은 기사와 제외 키워드 필터링
    body: 사용자가 이미 읽은 기사와 현재 보고 있는 기사는 후보 조회 단계에서 제외합니다. 최근에 읽은 기사와 제목이 비슷한 다른 언론사 기사도 같은 사건으로 보고 건너뜁니다. 사용자가 제외로 지정한 키워드는 후보 검색에 쓰는 키워드에서 빼고, 해당 키워드가 포함된 기사는 순위 계산 전에 제거합니다.
    evidence:
      - label: 후보 조회와 제외 목록
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/61630778fbe46a146d5e499c587edcc60f8bf7f6/backend/domains/personalization/service.py#L118-L140
      - label: 제외 키워드 후보 제거
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/61630778fbe46a146d5e499c587edcc60f8bf7f6/backend/domains/personalization/ranking.py#L250-L258
  - title: 정책에 맞춘 수집 구조 재설계
    body: 2026년 10월, 네이버 뉴스의 robots.txt가 모든 봇의 접근을 막고 있다는 것을 확인하고 4월에 직접 만든 크롤러를 포함한 서버 크롤링 경로를 삭제했습니다. 대신 빅카인즈 엑셀 import와, 사용자가 연 탭의 본문만 분석하는 수집 도우미를 만들었습니다. 팀원이 만든 Airflow 수집 DAG는 inbox 폴더의 빅카인즈 엑셀을 가져오는 방식으로 수정했습니다. 다른 사용자가 가짜 본문으로 후보 기사를 먼저 등록하지 못하도록, 빅카인즈 본문 앞 200자와 2-gram 포함률을 대조합니다.
    evidence:
      - label: 3d3d2ed
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/3d3d2ed250a34da53c580180575572df32eaebff
      - label: 089cfea (수집 도우미)
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/089cfeab6f35df8538bfac97c9562bb9444f9d5f
  - title: 응답 지연 개선
    body: 서버 시작 시 형태소 분석기, 모델, 분야 대표어를 미리 불러옵니다. 대표어 캐시가 만료되면 기존 값으로 먼저 응답하고 백그라운드에서 다시 계산합니다. 또 분석 요청에서 추천 계산을 분리해, 패널이 분석 결과를 먼저 표시한 뒤 추천을 따로 받도록 했습니다.
    evidence:
      - label: 4ef9f81
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/4ef9f8157796da769b236ec2524e9a38b3e7ad72
  - title: 한국어 키워드 추출 개선
    body: 초기에 직접 만든 Okt 빈도 기반 추출에는 형태소 오분석(예를 들어 '상승률'이 '상'과 '승률'로 분리)과 일반 명사가 많았습니다. 후보를 Kiwi 명사구로 바꾸고, 빈도·IDF·위치(제목, 요약, 본문 앞부분) 점수와 multilingual-e5 문장 임베딩 유사도를 절반씩 반영한 뒤, MMR로 서로 겹치지 않는 키워드를 고릅니다.
    evidence:
      - label: 08cf1ca
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/08cf1ca670126eddb15ba25f6eae9c21d11ddc38
      - label: '6163077'
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/61630778fbe46a146d5e499c587edcc60f8bf7f6
technicalDecisions:
  - decision: MIND 기반 협업 필터링은 목업 실험에 그치고, 서비스에는 한국어 기사 키워드의 TF-IDF 추천을 적용
    reason: 초기 설계에서는 MIND(Microsoft News Dataset)의 뉴스 제목·요약 임베딩과 사용자 클릭 이력을 함께 쓰는 추천을 검토했습니다. 2026년 6월에는 별도 브랜치에서 MIND 클릭 이력으로 사용자·뉴스 상호작용 행렬을 만들고 TruncatedSVD로 잠재 요인을 계산하는 목업을 구현했는데, 이때 MIND 뉴스 ID는 해시로 네이버 뉴스에 임의 연결했을 뿐 실제 기사와 내용상 대응하지 않았습니다. MIND는 2019년 영어 뉴스라 한국어 뉴스와 언어가 다르고, 국내 사용자와 관심사·행동 분포도 다르며, 기사 본문이 없고 과거 기사 URL로 원문을 확보하기도 어려웠습니다. 그래서 최종 서비스에는 실제로 확보할 수 있는 한국어 뉴스의 키워드 TF-IDF 벡터와 관심 분야, 열람 기록을 반영하는 콘텐츠 기반 추천을 적용했습니다. MIND 기반 모델로 한국어 뉴스 추천 성능을 측정하거나 비교하지는 않았습니다.
    evidence:
      - label: 20462fd (MIND SVD 목업)
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/20462fd0e27a9caa0378415568b9822d9f57e7ce
  - decision: 네이버 검색 API 결과는 저장하지 않고 그대로 표시
    reason: 네이버 검색 API 약관은 검색 결과의 저장·캐시, AI 입력, 재정렬을 금지합니다. 그래서 결과를 DB, 로그, 확장 프로그램 저장소 어디에도 남기지 않고 패널에 그대로 표시합니다.
    evidence:
      - label: 089cfea
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/089cfeab6f35df8538bfac97c9562bb9444f9d5f
  - decision: 모델 추론은 DB 세션 밖에서 실행하고 동시 2건으로 제한
    reason: 느린 모델 추론이 DB 연결을 오래 점유하지 않도록 DB 세션을 추론 전후로 나눴습니다. 공용 GPU(MIG)에서 측정한 결과 동시 2~3건일 때는 분당 약 180건을 처리했지만 4건 이상에서는 약 70건으로 떨어져, 동시 추론을 2건으로 제한하고 120초 넘게 대기하면 503을 반환하도록 했습니다.
    evidence:
      - label: analysis/service.py
        kind: code
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/backend/domains/analysis/service.py#L12-L20
      - label: 63b96da
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/63b96da1debeca18c03e8d7ac7fa13a55ef94b42
challenges:
  - problem: Supabase 무료 사용량 한도를 넘어 DB가 중단되었고, 연결 끊김과 statement timeout으로 분석 API가 500 오류를 반환했습니다.
    solution: 공용 GPU 서버에 root 권한 없이 PostgreSQL 17을 설치하고, pg_dump로 데이터를 옮긴 뒤 테이블별 행 수를 대조하는 이전 스크립트를 만들었습니다.
    evidence:
      - label: d3dde82
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/d3dde82343c54467374c2c01c321cfdbed59efd2
  - problem: 신문사 정보와 저작권 문구가 본문에 섞여 요약과 키워드 품질이 떨어졌습니다.
    solution: 본문 끝의 신문사 정보를 지우는 정제 단계를 추가하고, 정제 후 본문이 80자보다 짧으면 분석하지 않도록 했습니다.
    evidence:
      - label: e1ecffd
        kind: commit
        url: https://github.com/KKKIMDG/DeepNews/commit/e1ecffd79e5ef2ca6147a683f36db6924409ac80
contribution:
  mine:
    - '팀장: 4인 팀 졸업작품 진행'
    - '개인화 추천 로직 설계·구현: TF-IDF 코사인 랭킹, 관심 분야 Cold Start, 읽은 기사·제외 키워드 필터링, 관련 테스트'
    - '뉴스 데이터 처리: 초기 수집·적재 파이프라인과 DB 스키마(핵심 테이블 4개), 빅카인즈 import, 수집 도우미, 본문 정제, 키워드 추출 개선'
    - 팀원이 만든 Airflow 수집 DAG를 빅카인즈 inbox import 방식으로 수정
    - '계정 기능: scrypt 비밀번호 해시, 세션 토큰 해시 저장, 로그인·가입 횟수 제한'
    - 응답 지연 개선, 모델 추론 동시성 제한, Supabase에서 PostgreSQL로 DB 이전, GitHub Actions CI
    - 확장 프로그램 사이드 패널 0.3 개편
    - MIND 클릭 이력 기반 SVD 협업 필터링 목업 (별도 브랜치, 서비스 미반영)
  team:
    - Spring에서 FastAPI로의 백엔드 전환, 모델 API 최초 연동, 확장 프로그램 최초 골격
    - 백엔드 크롤링과 Airflow 수집 DAG 최초 구현
    - 광고 분류기(klue/roberta-base)와 KoBART 요약 모델의 학습·평가
    - 확장 프로그램 로그인 화면
  aiAssist: MIND 목업은 codex/ 접두어 브랜치에서 진행했고, 마무리 단계의 본인 커밋 12개는 모두 Claude Code와 함께 작성했습니다(Co-Authored-By 기록). 무엇을 바꿀지와 설계 방향은 직접 정하고, 결과는 테스트로 확인했습니다.
  evidence:
    - label: 커밋 기록 (main)
      kind: repo
      url: https://github.com/KKKIMDG/DeepNews/commits/main
evaluation:
  - metric: 단위 테스트
    value: Python 82개 (추천·개인화 23개)
    context: GitHub Actions에서 push와 PR마다 실행되도록 구성했습니다.
    caveat: CI 실행 결과는 저장소에서 확인할 수 없습니다.
    evidence:
      - label: tests/test_personalization.py
        kind: test
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/tests/test_personalization.py
  - metric: 요약 ROUGE-L (KoBART)
    value: '0.330'
    context: AI Hub 신문요약 검증 분할 500건 기준. ROUGE-1 0.375, ROUGE-2 0.247.
    caveat: 요약 모델 학습을 맡은 팀원이 측정한 값입니다.
    evidence:
      - label: 평가 결과 JSON
        kind: doc
        url: https://github.com/KKKIMDG/DeepNews/blob/2c3878d5e51ddef9e5cb4be33b302b193a7b14dd/ai/evaluation_results/summary_validation_20261102.json
limitations:
  - 추천 품질을 측정하는 오프라인 지표(HitRate, NDCG 등)는 아직 없습니다.
  - MIND 기반 협업 필터링은 별도 브랜치의 목업 실험에 그쳤고 서비스에는 반영하지 않았습니다.
  - 개체명 추출은 DB 필드만 만들고 구현하지 않았습니다.
links:
  github: https://github.com/KKKIMDG/DeepNews/tree/dev
visibility: public
evidence:
  - label: DeepNews 팀 저장소
    kind: repo
    url: https://github.com/KKKIMDG/DeepNews/tree/dev
---

### 팀 전체 범위와 본인 담당

DeepNews는 뉴스 수집·처리, 요약 모델, 광고 판별 모델, 추천 기능, API와 DB, Chrome 확장 프로그램으로 구성된 팀 프로젝트입니다. 저는 팀장으로 프로젝트를 이끌며 뉴스 데이터 처리와 개인화 추천 로직을 설계·구현했습니다. 계정 기능과 DB 이전처럼 커밋으로 확인되는 추가 작업과, 모델 학습처럼 팀원이 맡은 부분은 아래 '역할과 기여'에 나눠 적었습니다.
