// 기술 스택: 실제로 코드나 연구에서 사용한 기술만 넣고, 사용한 프로젝트 id와 연결한다.
// 숙련도 점수나 그래프는 근거가 없으므로 쓰지 않는다.

export interface SkillGroup {
  title: string;
  skills: { name: string; projects: string[] }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: '언어',
    skills: [
      {
        name: 'Python',
        projects: [
          'knut-halt',
          'deepnews',
          'lvlm-scene-schema',
          'korail-forecasting',
          'vibe-classroom',
          'vibe-library',
        ],
      },
      {
        name: 'TypeScript',
        projects: [
          'event-reservation',
          'campuse-place',
          'vibe-meet',
          'vibe-blackjack',
          'portfolio',
        ],
      },
      {
        name: 'JavaScript',
        projects: ['deepnews', 'assignment-submission', 'festival-guide', 'work-certify'],
      },
      { name: 'SQL', projects: ['deepnews'] },
    ],
  },
  {
    title: '검색·추천·NLP',
    skills: [
      { name: 'BM25, FAISS, RRF 검색 비교 (RAG)', projects: ['knut-halt'] },
      { name: '답변 근거 검증, 가드레일', projects: ['knut-halt'] },
      { name: 'LLM API 활용과 프롬프트 설계', projects: ['knut-halt', 'notice-secretary'] },
      { name: 'TF-IDF·코사인 유사도 추천', projects: ['deepnews'] },
      { name: '한국어 형태소 분석 (Kiwi)', projects: ['deepnews'] },
      { name: '문장 임베딩 (multilingual-e5)', projects: ['deepnews', 'vibe-meet'] },
      { name: 'AI 챗봇 개발', projects: ['chatbot-3d'] },
    ],
  },
  {
    title: '연구·데이터 분석',
    skills: [
      { name: '그래프 임베딩 (CompGCN), 클러스터링', projects: ['lvlm-scene-schema'] },
      { name: 'LVLM 캡션 검증, Scene Graph', projects: ['lvlm-scene-schema'] },
      { name: 'Prophet 시계열 예측', projects: ['korail-forecasting'] },
      { name: '강화 학습 환경·보상 함수 설계', projects: ['ros-rl-simulation'] },
      { name: 'ROS2, Gazebo', projects: ['ros-rl-simulation'] },
      { name: '실험 설계와 교차 검증', projects: ['knut-halt'] },
      { name: '라벨 일치도 분석 (Cohen·Fleiss κ)', projects: ['lvlm-scene-schema'] },
      { name: 'Hugging Face Transformers 모델 서빙', projects: ['deepnews'] },
    ],
  },
  {
    title: '백엔드·데이터베이스',
    skills: [
      { name: 'FastAPI', projects: ['knut-halt', 'deepnews'] },
      { name: 'Express', projects: ['assignment-submission'] },
      { name: 'PostgreSQL', projects: ['deepnews'] },
      { name: 'Apache Airflow', projects: ['deepnews'] },
      { name: 'Cloud Firestore, Security Rules', projects: ['event-reservation'] },
      { name: 'SQLite', projects: ['assignment-submission'] },
      { name: 'Supabase', projects: ['campuse-place'] },
    ],
  },
  {
    title: 'AI 코딩 도구',
    skills: [
      {
        name: 'Claude Code',
        projects: [
          'vibe-coding',
          'knut-halt',
          'deepnews',
          'campuse-place',
          'vibe-meet',
          'vibe-classroom',
          'portfolio',
        ],
      },
      {
        name: 'Codex',
        projects: [
          'vibe-coding',
          'event-reservation',
          'vibe-meet',
          'vibe-blackjack',
          'assignment-submission',
        ],
      },
    ],
  },
];
