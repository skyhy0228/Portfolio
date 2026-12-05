// 기본 정보
// 출처: 사용자 제공 정보, 논문 PDF의 소속 표기, 기존 포트폴리오.
// 이메일과 전화번호는 사용자가 공개를 확인했다(2026-12-06). 값을 비우면 연락 섹션에서 빠진다.

export interface Profile {
  name: string;
  nameEn: string;
  tagline: string;
  intro: string[];
  interests: string[];
  facts: { label: string; value: string }[];
  education: {
    school: string;
    major: string;
    gpa?: string;
    note?: string;
  };
  lab: {
    name: string;
    role: string;
    duration: string;
  };
  contact: {
    github: string;
    email?: string;
    /** 화면 표시용 (예: 010-0000-0000) */
    phone?: string;
  };
  site: {
    title: string;
    description: string;
  };
}

export const profile: Profile = {
  name: '이호열',
  nameEn: 'Hoyeol Lee',
  tagline:
    '검색·추천 시스템과 LLM 기반 서비스를 개발하며, 실제 데이터와 실험 결과를 바탕으로 구현 방식을 검증해 왔습니다.',
  intro: [
    '국립한국교통대학교 컴퓨터공학과에서 공부하며, AI Data Science 연구실에서 약 1년 6개월간 학부연구생으로 활동했습니다.',
    'AI 가드레일 경진대회에서는 4인 팀의 팀장으로 교육자료에서 근거를 찾아 답변하는 AI 튜터를 개발해 협회장상을 받았습니다. 졸업작품 DeepNews에서도 팀장을 맡아 뉴스 데이터 처리와 개인화 추천을 개발했고, 연구실에서는 공사현장 Scene Graph의 그래프 임베딩과 클러스터링을 담당했습니다.',
  ],
  interests: ['NLP·LLM', '검색·추천', 'AI Agent 가드레일', '데이터 사이언스', '백엔드'],
  facts: [
    { label: '전공', value: '국립한국교통대학교 컴퓨터공학과' },
    { label: '연구', value: 'AI Data Science 연구실 학부연구생 (약 1년 6개월)' },
    { label: '논문', value: '제1저자 1편, 공동저자 1편 (학술대회 게재·발표)' },
    { label: '수상', value: 'AI Bootcamp Innovation Challenger 2026 협회장상 외 1건' },
    { label: '리더십', value: '경진대회·졸업작품 팀장, 제42대 총동아리연합회 회장' },
  ],
  education: {
    school: '국립한국교통대학교',
    major: '컴퓨터공학과',
    gpa: '3.9 / 4.5',
  },
  lab: {
    name: 'AI Data Science 연구실',
    role: '학부연구생',
    duration: '약 1년 6개월',
  },
  contact: {
    github: 'https://github.com/skyhy0228',
    email: 'skyhy0228@naver.com',
    phone: '010-2643-8358',
  },
  site: {
    title: '이호열 | AI 개발자 포트폴리오',
    description:
      '이호열의 개발자 포트폴리오. 교육용 AI 튜터와 가드레일, 뉴스 개인화 추천, 공사현장 Scene Graph 연구, 실제 행사에 적용한 예약 시스템을 근거 자료와 함께 소개합니다.',
  },
};
