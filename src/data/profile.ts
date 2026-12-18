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
  tagline: '검색·추천 시스템을 개발하고 이미지와 시계열 데이터를 분석합니다.',
  intro:
    '교육용 AI 튜터와 개인화 뉴스 추천 시스템을 개발하며 두 팀을 이끌었습니다. 연구실에서는 공사현장 사진 속 객체 관계를 그래프로 분석하고, 코레일 예매 추이를 예측했습니다.',
  facts: [
    { label: '전공', value: '국립한국교통대학교 컴퓨터공학과' },
    { label: '연구', value: 'AI Data Science 연구실 학부연구생' },
    { label: '논문', value: '학술대회 제1저자 1편 · 제2저자 1편' },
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
    title: '이호열 | AI·데이터 포트폴리오',
    description:
      '이호열의 AI·데이터 포트폴리오. 교육용 AI 튜터의 검색 성능 비교, DeepNews의 뉴스 개인화 추천, 공사현장 그래프 분석과 철도 예매 시계열 예측을 소개합니다.',
  },
};
