// 기술 스택: 실제로 코드나 연구에서 사용한 기술만 넣고, 사용한 프로젝트 id와 연결한다.
// 숙련도 점수나 그래프는 근거가 없으므로 쓰지 않는다.
// note: 팀 프로젝트에서 사용 범위가 제한적이었거나 AI 에이전트가 주로 구현한 경우 그 범위를 적는다.

export interface SkillGroup {
  title: string;
  skills: { name: string; projects: string[]; note?: string }[];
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
        note: 'AI 에이전트 구현, 설계·검증 담당',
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
      { name: 'Scene Graph 데이터 분석', projects: ['lvlm-scene-schema'] },
      { name: 'LVLM 관계 검증', projects: ['lvlm-scene-schema'], note: '연구팀 공동 수행' },
      {
        name: '라벨 일치도 분석 (Cohen·Fleiss κ)',
        projects: ['lvlm-scene-schema'],
        note: '연구팀 공동 수행',
      },
      { name: 'Prophet 시계열 예측', projects: ['korail-forecasting'] },
      { name: '강화학습 보상 함수 설계', projects: ['ros-rl-simulation'] },
      {
        name: 'ROS2, Gazebo',
        projects: ['ros-rl-simulation'],
        note: '환경 구성은 개발팀, 보상 함수 연동 담당',
      },
      { name: '실험 설계와 교차 검증', projects: ['knut-halt'] },
      {
        name: '모델 추론 API 연동 (Transformers)',
        projects: ['deepnews'],
        note: '모델 학습은 팀원 담당',
      },
    ],
  },
  {
    title: '백엔드·데이터베이스',
    skills: [
      { name: 'FastAPI', projects: ['knut-halt', 'deepnews'] },
      { name: 'PostgreSQL', projects: ['deepnews'] },
      { name: 'Apache Airflow', projects: ['deepnews'], note: '팀원이 만든 DAG를 수정' },
      {
        name: 'Cloud Firestore, Security Rules',
        projects: ['event-reservation'],
        note: 'AI 에이전트 구현, 설계·검증 담당',
      },
      { name: 'Express', projects: ['assignment-submission'], note: 'AI 에이전트 구현' },
      { name: 'SQLite', projects: ['assignment-submission'], note: 'AI 에이전트 구현' },
      { name: 'Supabase', projects: ['campuse-place'], note: 'AI 에이전트 구현' },
    ],
  },
  {
    title: 'AI 인프라 및 시스템 운영',
    skills: [
      {
        name: 'Linux, Ubuntu, SSH',
        projects: ['lab-ai-infrastructure', 'local-coding-llm-cluster'],
      },
      { name: 'NVIDIA GPU, CUDA', projects: ['lab-ai-infrastructure', 'local-coding-llm-cluster'] },
      { name: 'NVIDIA MIG', projects: ['lab-ai-infrastructure'] },
      { name: '25GbE, GlusterFS', projects: ['lab-ai-infrastructure'] },
      {
        name: '10GbE, iperf3, NCCL',
        projects: ['local-coding-llm-cluster'],
        note: '통신 경로와 병목 분석',
      },
      { name: 'Kubernetes (kubeadm), containerd', projects: ['local-coding-llm-cluster'] },
      { name: 'NVIDIA Container Toolkit, Device Plugin', projects: ['local-coding-llm-cluster'] },
      { name: 'Calico CNI, VXLAN', projects: ['local-coding-llm-cluster'] },
      {
        name: 'KubeRay, Ray',
        projects: ['local-coding-llm-cluster'],
        note: 'GPU Worker 등록 및 인증 검증; LLM 서빙은 계획 단계',
      },
      { name: '시스템 로그 및 OOM 분석, RAM 증설', projects: ['lab-ai-infrastructure'] },
      { name: 'LVM, SMART, PCIe 진단', projects: ['local-coding-llm-cluster'] },
      { name: '로컬 모델 파인튜닝 환경 구성', projects: ['lab-ai-infrastructure'] },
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
          'portfolio',
        ],
      },
    ],
  },
];

// 아직 구축 완료하지 않은 기술은 숙련도 목록과 분리해 표시한다.
export const plannedInfrastructure = {
  project: 'local-coding-llm-cluster',
  skills: [
    'vLLM, llama.cpp (GGUF 및 RAM 오프로드)',
    'LiteLLM, VS Code·OpenCode 코딩 에이전트 연동',
    'Prometheus, Grafana, DCGM Exporter, node_exporter',
    'Calico NetworkPolicy·HostEndpoint, Tailscale ACL 정책 적용',
  ],
};
