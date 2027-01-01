// 기본 정보
// 출처: 사용자 제공 정보, 논문 PDF의 소속 표기, 기존 포트폴리오.
// 이메일과 전화번호는 사용자가 공개를 확인했다(2026-12-06). 값을 비우면 연락 섹션에서 빠진다.

export interface Profile {
  name: string;
  nameEn: string;
  tagline: string;
  intro: string;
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
  tagline: 'AI 모델과 검색·추천 서비스를 개발하고, GPU 연구 인프라를 구축합니다.',
  intro:
    '교육용 AI 튜터와 개인화 뉴스 추천 시스템을 개발하고, 연구실에서 그래프 신경망과 시계열 예측을 연구했습니다. GPU 서버 2대와 파일 서버 2대의 연구 환경을 구성하고 관리했으며, 현재 Kubernetes 기반 로컬 코딩 LLM 클러스터를 개발 중입니다.',
  facts: [
    { label: '전공', value: '국립한국교통대학교 컴퓨터공학과' },
    { label: '연구', value: 'AI Data Science 연구실 학부연구생' },
    { label: '논문', value: '제1저자 1편 · 공동 제1저자 1편' },
    { label: '수상', value: 'AI 가드레일 경진대회 협회장상' },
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
    title: '이호열 | AI 개발 및 인프라 포트폴리오',
    description:
      '이호열의 AI 연구 및 개발 기록. RAG와 추천 시스템, 그래프·시계열 연구, 25GbE 연구 인프라 및 Kubernetes GPU 클러스터 프로젝트를 소개합니다.',
  },
};
