---
title: 공사현장 Scene Graph 및 LVLM 관계 검증 연구
shortTitle: 공사현장 Scene Graph 연구
subtitle: LVLM 기반 관계 검증과 그래프 임베딩·클러스터링을 활용한 공사현장 장면 분석
category: research
featured: true
order: 3
detail: true
period:
  start: '2025-12'
  end: '2026-05'
status: completed
team:
  type: team
  size: 3
  note: 연구 참여 학생 3명. 논문 저자는 교신저자인 지도교수를 포함해 4명
role: 그래프 임베딩·클러스터링 담당, 논문 제2저자
outcome: 2026 한국인공지능학회(KAIA) 춘계학술대회 논문 게재·발표 (제2저자)
summary: 공사현장 이미지 속 객체와 관계를 그래프 구조로 표현하고 분석한 연구입니다. 연구팀은 LVLM이 생성한 그래프형 캡션의 관계 주장(예를 들어 '작업자가 굴착기 가까이 있음')을 바운딩 박스, 마스크, 단안 깊이로 만든 시각 그래프와 대조해, 근거가 확인된 관계만 장면 스키마 구성에 사용했습니다. 저는 Scene Graph의 CompGCN 그래프 임베딩과 클러스터링을 맡았습니다.
problem: 공사현장 이미지에 작업자와 굴착기가 함께 보인다고 해서 안전과 관련된 '가까이 있음' 관계가 성립하는 것은 아닙니다. LVLM이 생성한 캡션에는 실제 이미지에서 확인되지 않는 객체 간 관계가 포함될 수 있습니다. 이러한 관계를 검증 없이 활용하면 이후의 장면 스키마에도 부정확한 정보가 반영될 수 있습니다.
techStack:
  - Python
  - Scene Graph
  - CompGCN
  - HDBSCAN
  - scikit-learn
  - NetworkX
  - LVLM 구조화 캡션
  - SODA 데이터셋
  - Depth Anything V2
  - OpenCV
highlights:
  - 연구팀은 공사현장 사진 3,963장에서 작업자와 장비의 위치 관계를 분석하고, 모델이 생성한 설명 15,805개와 대조했습니다.
  - 저는 CompGCN으로 객체와 관계를 벡터로 표현하고, 장면 유형에 따라 군집이 나뉘는지 실험했습니다.
  - 텍스트와 그래프를 따로 써도, 결합해도 군집이 하나만 나왔습니다. 연구팀은 이후 작업자와 굴착기의 근접 관계를 기준으로 장면 스키마를 구성했습니다.
architecture:
  caption: 연구 흐름 (연구팀의 관계 검증과 본인이 맡은 그래프 분석)
  stages:
    - title: 입력
      items:
        - 공사현장 이미지 3,963장 (SODA/COCO 주석)
        - LVLM 구조화 캡션 15,805개
    - title: 시각 그래프 (연구팀)
      items:
        - SODA 바운딩 박스와 폴리곤 마스크
        - Depth Anything V2 상대 깊이
        - 간격·접촉·깊이로 공간 관계 엣지 구성
    - title: 관계 정렬 (연구팀)
      items:
        - 캡션 관계의 끝점을 시각 노드에 정렬
        - 근거 상태 부여 (일치, 약한 일치, 부분 일치, 한쪽 근거, 충돌)
    - title: 그래프 임베딩·클러스터링 (본인)
      items:
        - 객체·관계의 벡터 표현
        - CompGCN 그래프 임베딩
        - 텍스트·그래프·하이브리드 전역 클러스터링
    - title: 근거 관문 스키마 유도 (연구팀)
      items:
        - 전역 군집 대신 시드 관계로 이미지 639장 구성
        - 필수 관계는 일치·약한 일치만 허용
        - 필수·선택 그래프, 역할 변수, 출처를 담은 스키마 기록
  note: 전역 클러스터링 결과는 논문 II.C절에 실렸고, 연구팀은 이 결과를 바탕으로 시드 관계 기반 스키마 유도를 택했습니다. CompGCN 임베딩의 세부 실험은 논문 본문에 싣지 않았습니다.
implementation:
  - title: 그래프 임베딩과 클러스터링 (본인 담당)
    body: Scene Graph 데이터 구조를 분석해 객체와 관계를 벡터로 표현하고, 관계 유형까지 함께 학습하는 CompGCN으로 그래프 임베딩을 만들었습니다. 임베딩 벡터의 특성과 유사도·거리 분포를 살핀 뒤 클러스터링하고, 군집별 특성과 분포를 비교·해석했습니다. 텍스트·그래프·하이브리드 표현을 이용한 전역 클러스터링에서는 장면 유형을 충분히 구분하지 못했고, 이 결과는 논문 II.C절에 실렸습니다. CompGCN 임베딩의 세부 실험은 논문에 싣지 않아 수치를 적지 않았습니다.
    evidence:
      - label: 논문 II.C절
        kind: paper
  - title: 근거 상태를 나눠 기록하는 관계 정렬 (연구팀)
    body: 캡션의 관계를 주어·목적어까지 시각 노드에 정렬한 뒤, 일치·약한 일치·부분 일치·캡션에만 있음·시각에만 있음·충돌로 상태를 나눴습니다. 시각 근거와 근접 규칙도 틀릴 수 있으므로, 불일치를 곧바로 환각으로 단정하지 않고 '뒷받침되지 않은 주장'으로 기록했습니다.
    evidence:
      - label: 논문 II.B절
        kind: paper
  - title: 라벨 출처를 분리한 검토 절차 (연구팀)
    body: 기계 판정 상태별로 층화한 235장을 두 명이 독립적으로 라벨링했습니다. 세 번째 라벨 세트는 Claude가 1차 라벨을 달고 연구자가 항목마다 확인·수정했으며, 모델 제안이 라벨에 영향을 줄 수 있어 독립 수동 라벨로 취급하지 않았습니다.
    evidence:
      - label: 논문 II.B절
        kind: paper
  - title: 근거 관문을 적용한 스키마 유도 (연구팀)
    body: 전역 클러스터링으로 장면 유형이 나뉘지 않자, 연구팀은 '작업자–굴착기 근접' 관계를 시드로 이미지 639장을 묶었습니다. 필수 관계는 일치(가중치 1)와 약한 일치(0.6)만 인정하고 지지도·근거·충돌 기준을 함께 적용했으며, 필수·선택 그래프, 역할 변수, 출처, 기각 규칙을 담은 스키마 기록을 만들었습니다.
    evidence:
      - label: 논문 II.C절
        kind: paper
  - title: 재현 가능한 실험 묶음 (연구팀)
    body: Python과 주요 패키지 버전, 난수 시드를 기록하고 실험 묶음을 테스트로 검증했습니다. 전체 작업 공간에서 테스트 129개가 통과했고, 독립 실행 묶음은 125개 통과, 환경 의존 4개 건너뜀이었습니다.
    evidence:
      - label: 논문 표 1
        kind: paper
contribution:
  mine:
    - Scene Graph 데이터 구조 분석
    - 객체와 관계의 벡터 표현
    - CompGCN 기반 그래프 임베딩
    - 임베딩 벡터의 특성 분석, 유사도·거리 분석
    - 그래프 임베딩 기반 클러스터링과 군집 결과 비교·해석 (전역 클러스터링 결과는 논문 II.C절에 수록)
    - 논문 제2저자로 참여
  teamTitle: 연구팀이 함께 수행한 일
  team:
    - LVLM 기반 관계 주장 생성, 이미지와 캡션의 관계 비교
    - 바운딩 박스·마스크·단안 깊이를 활용한 시각 그래프 구성
    - 관계 정렬과 근거 상태 정의
    - 라벨링과 일치도 분석
    - 시드 관계 선택과 관계 검증 결과를 이용한 장면 스키마 구성
  evidence:
    - label: KAIA 2026 춘계학술대회 논문
      kind: paper
evaluation:
  - metric: 전역 클러스터링 (본인 분석)
    value: 단일 군집
    context: 텍스트·그래프·하이브리드 표현 모두 하나의 군집만 반환해 장면 유형을 나누지 못했습니다. 연구팀은 이 결과를 바탕으로 시드 관계 기반 스키마 유도로 진행했습니다.
    evidence:
      - label: 논문 II.C절
        kind: paper
  - metric: 근거 상태별 양성률
    value: 일치 0.850, 부분 일치 0.025
    context: 작업자–굴착기 근접 관계, 층화 표본 235장, 세 라벨 세트의 다수결 기준. 독립 수동 검토 두 세트도 같은 순서를 보였습니다.
    caveat: 연구팀 결과
    evidence:
      - label: 논문 표 2
        kind: paper
  - metric: 라벨 일치도
    value: Fleiss κ 0.507, Cohen κ 0.574
    context: Fleiss κ는 세 최종 라벨 세트, Cohen κ는 독립 수동 검토 두 세트 기준.
    caveat: 연구팀 결과
    evidence:
      - label: 논문 III.A절
        kind: paper
  - metric: 근거 관문 적용 결과
    value: 107건 → 31건
    context: 작업자–굴착기–트럭 3객체 모티프에서, 세 관계 모두 일치 또는 약한 일치를 요구했을 때 남은 수.
    caveat: 연구팀 결과
    evidence:
      - label: 논문 III.B절
        kind: paper
  - metric: 후보 정밀도 (층화 가중)
    value: '0.763'
    context: 보수적 정의 기준. 판정 가능한 사례만 보면 0.852, 추정 재현율 0.520.
    caveat: 연구팀 결과
    evidence:
      - label: 논문 III.A절
        kind: paper
limitations:
  - 관계의 끝점은 데이터셋 주석을 사용해, 검출기를 쓰는 실제 배포 상황은 평가하지 않았습니다.
  - 검토 화면에 기계 판정 결과가 보여 블라인드 검토가 아니었고, 주요 관계 하나와 도메인 하나만 다뤘습니다.
  - 보조 관계(굴착기–트럭, 작업자–고정 크레인)는 후보 정밀도가 낮았습니다.
  - 전역 클러스터링으로는 장면 유형을 충분히 구분하지 못했습니다.
visibility: private
evidence:
  - label: KAIA 2026 춘계학술대회 논문 (저자 4명)
    kind: paper
---

### 논문 정보

이 연구는 2026 한국인공지능학회(KAIA) 춘계학술대회에 「Visual-Evidence Validation of LVLM Relation Claims for Provisional Scene Schema Induction in Construction-Site Images」로 게재·발표되었습니다. 저자는 Taegyum Kim, Hoyeol Lee(제2저자), Aeeun Son, Seokil Song(교신저자, 지도교수)입니다. 연구에 참여한 학생은 3명이고, 논문 저자는 지도교수를 포함해 4명입니다.

아래 '검증과 결과'에서 전역 클러스터링은 본인이 수행한 분석이고, 나머지 수치는 연구팀 전체의 결과입니다.
