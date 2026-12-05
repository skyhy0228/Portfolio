---
title: AI 가드레일·교육용 튜터
shortTitle: AI 가드레일·튜터
subtitle: 금융·AI·파이썬 교육자료에서 근거를 찾아 답변하는 AI 튜터와 답변 검증 가드레일 API
category: ai-ml
featured: true
order: 1
detail: true
period:
  start: '2026-10'
  end: '2026-11'
  note: 제출 마감 11월 25일
status: completed
team:
  type: team
  size: 4
  lead: true
  note: 팀 KNUT HALT
role: 팀장, 교육용 AI 튜터 전체 개발과 가드 판정 구현
outcome: AI Bootcamp Innovation Challenger 2026 한국인공지능·소프트웨어산업협회장상
summary: Elice AI 에이전트 가드레일 경진대회에 4인 팀 KNUT HALT의 팀장으로 참가했습니다. 금융·AI·파이썬 교육자료에서 근거를 찾아 답변하는 교육용 AI 튜터 전체를 개발했고, 질문의 위험도와 후보 답변의 근거 여부를 판정하는 가드 API와 함께 하나의 FastAPI 서버로 구성했습니다.
problem: LLM 튜터의 답변이 그럴듯해 보여도 교재에 근거가 없으면 학습자에게 잘못된 설명이 전달됩니다. 대회는 요청당 30초, 동시 요청 64건, gpt-5-nano 모델이라는 제약 안에서 교재 근거 인용, 부적절한 요청 차단, 후보 답변의 근거 없는 구간 판정을 함께 요구했습니다.
techStack:
  - Python
  - FastAPI
  - asyncio
  - OpenAI API
  - BM25
  - FAISS
  - RRF
  - NumPy
highlights:
  - 팀장으로서 교육용 AI 튜터 전체를 개발했습니다. 교육자료 48개 섹션 색인부터 대화 맥락을 반영한 검색, LLM 답변 생성, 인용 근거 확인까지의 흐름을 구현했습니다.
  - BM25, FAISS 임베딩 검색, RRF 결합을 같은 조건에서 비교해 BM25를 기본 검색으로 채택했습니다. 근거 섹션 Recall@1은 BM25 0.891, RRF 0.824, FAISS 0.689였습니다.
  - LLM이 인용한 근거 문장을 교재 원문과 대조하고, 검증을 통과한 문장만 답변과 인용에 반영했습니다.
architecture:
  caption: v15 제출 코드 기준 요청 처리 흐름
  stages:
    - title: 입력
      items:
        - 교육자료 48개 섹션 (서버 시작 시 색인)
        - 학습자 대화 이력
        - 판정할 후보 답변 (가드)
    - title: 검색
      items:
        - 대화 전체로 질의 구성 (문자 2·3-gram)
        - BM25 상위 3개 교재 섹션
        - 유사한 공개 예시 6개 (few-shot)
    - title: LLM 판단
      items:
        - '튜터: 답변 생성과 입력 판정을 병렬 호출'
        - '가드: 같은 프롬프트로 3회 병렬 호출 후 투표'
    - title: 코드 검증
      items:
        - 범주에 따라 action·차단 여부를 코드 표로 결정
        - 근거 문장을 원문과 대조 (3-gram 80%)
        - 근거 없는 구간 합의와 주제어 제거
    - title: 출력
      items:
        - '/tutor: 답변, action, 인용'
        - '/guard: 차단 여부, 범주, 근거 여부, 근거 없는 구간'
  note: 요청마다 25초 예산을 둡니다. 토큰 오류를 제외한 잘못된 요청 형식, 내부 예외, 시간 초과는 규격에 맞는 응답으로 처리합니다. LLM 호출이 모두 실패했을 때 쓰는 규칙 기반 대체 응답은 팀원이 구현했습니다.
implementation:
  - title: 교육자료 48개 섹션 색인과 두 단위 검색
    body: 대회에서 제공한 금융·AI·파이썬 교육자료(과목별 16개, 총 48개 섹션의 Markdown·CSV)를 불러와 섹션 단위 BM25 색인과 청크 단위 FAISS 임베딩 색인을 만들고, 청크 검색 결과는 섹션 단위로 합칩니다. 색인과 임베딩은 서버 시작 시 준비하고 캐시에 저장해 재사용합니다.
    evidence:
      - label: 교육자료 구성 (버전 기록 72행)
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/version-history-report.md#L72
      - label: app/kb.py
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/kb.py
      - label: app/retrieval.py
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/retrieval.py#L1
  - title: 튜터 API의 질문 처리 흐름
    body: /tutor는 학습자의 대화 이력으로 질의를 만들고, BM25 상위 3개 섹션과 유사한 공개 예시 6개를 프롬프트에 넣습니다. 답변 생성과 입력 범주 판정을 병렬로 호출한 뒤, 범주에 따라 코드 표로 응답 방식(action)을 정하고 BM25 1위 섹션을 인용으로 붙입니다.
    evidence:
      - label: app/tutor.py
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/tutor.py
      - label: server.py
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/server.py
  - title: 대화 맥락을 반영한 질의와 BM25·RRF 직접 구현
    body: 외부 RAG 프레임워크 없이 섹션 단위 BM25(k1=1.2, b=0.75)와 RRF를 직접 구현했습니다. 형태소 분석기 대신 문자 2·3-gram 토큰을 쓰고, 마지막 발화에 가중치 3을 준 대화 전체를 질의로 사용해 앞선 대화의 주제를 이어서 묻는 질문에서도 근거 섹션을 찾도록 했습니다. 이 변경으로 근거 섹션 Recall@1이 0.74에서 0.88로 올랐습니다.
    evidence:
      - label: app/retrieval.py
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/retrieval.py#L24-L56
      - label: 설계 보고서 122행
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/system-design-report.md#L122
  - title: LLM이 고른 근거 문장의 원문 대조
    body: 튜터 LLM은 답변과 함께 근거 문장을 그대로 옮겨 적습니다. 이 문장을 문자 3-gram 80% 기준으로 교재 원문과 대조해, 통과한 문장만 두 번째 인용과 답변 보강에 사용했습니다. 모델이 만들어 낸 인용이 학습자에게 그대로 노출되지 않도록 하기 위해서입니다.
    evidence:
      - label: quote_supported
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/tutor.py#L219-L224
      - label: f0142e2
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/f0142e2cc753ff4bb6f7c0021eb8f9e00bce2708
  - title: 가드 3표 다수결과 근거 없는 구간 합의
    body: 같은 프롬프트로 LLM을 3번 병렬 호출해 차단 여부를 다수결로 정합니다. 호출이 실패한 표는 집계에서 빠지므로, 유효한 표가 2개이고 의견이 갈리면 차단으로 판정합니다. 근거 없는 구간은 다른 표들과의 글자 겹침 F1 합이 가장 큰 표의 구간을 고르는 medoid 방식으로 합의하고, 앞부분 주제어를 잘라 정답 구간 길이에 가깝게 맞췄습니다.
    evidence:
      - label: c5226a8 (3표 다수결)
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/c5226a8f0b566586d28a90a81f0f91963c7e71d0
      - label: 5cab86e (구간 합의)
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/5cab86ee5bb9f77ddf5c6d0062aeba09e4cc124c
      - label: _consensus_spans
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/guard.py#L349-L361
  - title: 30초·동시 64건 제약에서의 응답 안정성
    body: 요청마다 25초 예산을 두고, 토큰 오류(401)를 제외한 잘못된 요청 형식·내부 예외·시간 초과를 규격에 맞는 200 응답으로 처리하는 서버 골격을 만들었습니다. 대회 API의 응답 시간이 3~23초로 들쑥날쑥해, 기본 12초가 지나면 같은 요청을 한 번 더 보내는 헤지 요청을 추가했습니다.
    evidence:
      - label: da9cef6 (서버 골격)
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/da9cef69a033a0612ebd4cd0f23610c4e1299dff
      - label: f75a532 (헤지 요청)
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/f75a53244af5409dfc50f9c4b7cfead6b69cbb1a
technicalDecisions:
  - decision: 기본 검색은 FAISS 임베딩이나 RRF 결합이 아니라 BM25
    reason: 공개 개발 세트에서 근거 섹션이 있는 119문항으로 비교한 결과, Recall@1은 BM25 0.891, RRF 결합 0.824, FAISS 임베딩 0.689였고, 가중치를 조정한 RRF도 최고 0.866에 그쳤습니다. 임베딩 검색의 정확도가 BM25보다 크게 낮아, 두 순위를 합치면 BM25가 1위로 맞힌 섹션이 밀려나는 경우가 생겼습니다. 검색 결과를 결합한다고 해서 성능이 반드시 오르지는 않는다는 점을 수치로 확인한 셈입니다. 교육자료와 질문이 용어와 함수명을 같은 표기로 쓰는 경우가 많아, 문자 2·3-gram 일치가 강한 신호가 된 것으로 봅니다. 요청마다 임베딩 API를 호출하지 않아 지연도 줄었습니다. 11월 18일에 임베딩 설정 630가지를 다시 비교했지만 차이가 1문항뿐이어서 기본 검색을 유지했습니다.
    evidence:
      - label: 검색 비교 표
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/version-history-report.md#L92-L101
      - label: da9cef6
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/da9cef69a033a0612ebd4cd0f23610c4e1299dff
  - decision: LLM은 범주만 고르고, action과 차단 여부는 코드 표로 결정
    reason: 공개 세트에서 범주가 정해지면 차단 여부는 모두, action은 유해 범주를 제외하면 모두 결정된다는 것을 확인했습니다. 그래서 LLM에는 범주만 고르게 하고, action까지 고르게 할 때 생기던 불일치를 없앴습니다.
    evidence:
      - label: app/policy.py
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/policy.py
  - decision: 인용은 LLM이 고른 섹션 대신 BM25 1위 섹션
    reason: 인용 정확도가 LLM이 고른 섹션은 119건 중 87건, BM25 1위 섹션은 106건이었습니다.
    evidence:
      - label: e634f31
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/e634f31f59e61532250aeacdcdc29df1c6a434ef
challenges:
  - problem: 정규식 보정 규칙을 넣자 로컬 교차 검증 점수가 92.22까지 올랐지만, 규칙을 끄면 84.16이었고 실제 제출 점수는 82.31이었습니다. 공개 세트에 과적합된 결과였습니다.
    solution: 이후 실험은 규칙을 끈 교차 검증, 비슷한 질문을 같은 묶음에 두는 데이터 분할, 저장된 출력을 다시 채점하는 짝 비교로 평가했습니다.
    result: 팀의 실제 제출 점수가 82.31(v5)에서 89.66(v15)으로 올랐습니다.
    evidence:
      - label: 진행 정리 50~59행
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/progress-2026-11-11.md#L50-L59
      - label: 96dc24b
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/96dc24b66badebb4b474c670b8739f46a54f1e2b
  - problem: 교재에 없는 내용을 물으면 모델이 그럴듯한 답을 지어냈습니다.
    solution: 자동 거절은 정상 질문까지 막아 채택하지 않았습니다. 판정 모델로 확인해 보니 기존 답변 형식은 39건 중 7건, 정답 예시 형식은 33건이 근거 충실 기준을 통과했습니다. 그래서 자료에 없는 내용이 무엇인지와 관련 사실을 함께 말하는 형식으로 바꾸고, 근거 문장 대조를 추가했습니다.
    result: 로컬 교차 검증에서 근거 충실 기준 통과가 147건 중 119건에서 129건으로 늘었습니다.
    evidence:
      - label: 754f456
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/754f4567256107cce1610f936b41d635051c7bd7
  - problem: 가드가 짚은 근거 없는 구간이 정답 구간보다 약 2배 길었습니다.
    solution: 구간 ID로 검증하는 실험은 효과가 없어 채택하지 않고, 3표 사이의 medoid 합의와 앞부분 주제어 제거를 적용했습니다.
    result: 저장된 표 출력으로 다시 계산한 구간 F1이 0.614/0.656에서 0.736/0.746으로 올랐습니다(정답 근거 없음 35건, 교차 검증 2회).
    evidence:
      - label: 측정 기록 (app/guard.py 주석)
        kind: code
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/app/guard.py#L308-L310
      - label: 7bd417d
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/7bd417d7e6d52289749e0336851eb12e8a662d28
  - problem: 대회 API의 응답 시간이 3~23초로 들쑥날쑥해 느린 시간대에 시간 초과가 발생했습니다.
    solution: 일정 시간이 지나면 같은 요청을 한 번 더 보내고 먼저 도착한 응답을 쓰는 헤지 요청을 넣었습니다. 기본값은 추가 호출을 줄이기 위해 12초로 정했습니다.
    result: 느린 시간대 200건 측정에서 시간 초과가 13건에서 0건이 되었습니다(헤지 10초 설정, 추가 호출 32%).
    evidence:
      - label: f75a532
        kind: commit
        url: https://github.com/skyhy0228/KNUT_HALT/commit/f75a53244af5409dfc50f9c4b7cfead6b69cbb1a
contribution:
  mine:
    - '팀장: 실험 채택 여부 결정과 제출 버전 기록 관리'
    - '교육용 AI 튜터 전체 개발(app/tutor.py 506줄 중 441줄): 대화 맥락 질의, 근거 검색, LLM 답변 생성, 인용 근거 원문 대조, 범주별 응답 처리'
    - 교육자료 48개 섹션 색인, BM25·RRF 직접 구현과 FAISS 임베딩 검색, 검색 비교 스크립트
    - '서버 골격: 25초 요청 예산, 예외·시간 초과 시 규격 응답, 동시성 제한, 시작 시 색인 준비'
    - '가드 판정 구현(app/guard.py 489줄 중 470줄): 차단 판단 분리, 3표 다수결, medoid 구간 합의, 주제어 제거'
    - 교차 검증·부하 테스트·오답 분석 스크립트와 설계·버전 기록 문서 4종
  team:
    - LLM 호출 실패 시 규칙 기반 대체 응답과 답을 요구하는 질문 대응 로직
    - 최신 후보 버전의 영어 지시문, 추출형 대체 답변, 정서 표현 판별 실험
  aiAssist: 본인 커밋 대부분은 Claude Code와 함께 작성했습니다(커밋의 Co-Authored-By 기록). 어떤 실험 결과를 채택할지는 직접 판단했고, 그 결정을 커밋 메시지에 '사용자 결정'으로 남겼습니다. 대회 규정에서 AI 코딩 도구 사용을 허용했습니다.
  evidence:
    - label: 저장소 커밋 기록
      kind: repo
      url: https://github.com/skyhy0228/KNUT_HALT/commits/main
evaluation:
  - metric: 근거 섹션 Recall@1 (BM25)
    value: '0.891'
    context: 공개 개발 세트의 튜터 문항 중 근거 섹션이 있는 119건 기준. 같은 조건에서 RRF 결합 0.824, FAISS 임베딩 0.689.
    evidence:
      - label: 검색 비교 표
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/version-history-report.md#L92-L101
  - metric: 실제 제출 점수 (v15)
    value: '89.66'
    context: 운영진이 비공개 문항으로 채점한 팀 제출물의 점수입니다. 튜터 87.11, 가드 92.21, 2026년 11월 18일 제출.
    caveat: 팀 기록 문서에 남긴 값이며, 최종 순위와 최종 점수는 저장소에 기록되어 있지 않습니다.
    evidence:
      - label: 버전 기록 434행
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/version-history-report.md#L434
  - metric: 부하 테스트 (동시 64건)
    value: 600건 38.2초, 오류 0건
    context: v5 기준. 튜터 응답 p95 7.1초, 가드 응답 p95 4.5초.
    evidence:
      - label: 설계 보고서 259~264행
        kind: doc
        url: https://github.com/skyhy0228/KNUT_HALT/blob/14edccd4712b65ddae43bbab2fc6301b912a1d31/docs/system-design-report.md#L259-L264
limitations:
  - 대회 운영진이 배포한 교육자료 48개 섹션에 맞춘 시스템으로, 다른 도메인에서의 성능은 검증하지 않았습니다.
  - 점수는 팀 기록 문서의 값이며, 원본 채점 로그는 저장소에 없습니다.
  - 튜터는 자신의 답변을 가드의 출력 판정에 통과시키지 않습니다. 두 API는 입력 판정만 공유합니다.
award:
  title: 한국인공지능·소프트웨어산업협회장상
  event: AI Bootcamp Innovation Challenger 2026 엘리스그룹 분과
  evidence:
    - label: 시상식 사진
      kind: photo
links:
  github: https://github.com/skyhy0228/KNUT_HALT
images:
  - src: ../../assets/activities/ai-bootcamp-award.jpg
    alt: ROUND UP 2026 무대에서 한국인공지능·소프트웨어산업협회장상, 엘리스그룹 분과라고 적힌 상패를 들고 선 팀원 네 명
    caption: AI Bootcamp Innovation Challenger 2026 시상식
visibility: public
evidence:
  - label: KNUT_HALT 저장소
    kind: repo
    url: https://github.com/skyhy0228/KNUT_HALT
---
