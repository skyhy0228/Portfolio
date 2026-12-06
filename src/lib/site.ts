// 경로와 표시용 라벨을 한곳에서 관리한다.
import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;

/** base('/Portfolio/')를 붙인 내부 링크. GitHub Pages 프로젝트 페이지에서도 경로가 깨지지 않게 한다. */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function projectUrl(id: string): string {
  return withBase(`projects/${id}/`);
}

/** 입사 후 구현해 보고 싶은 기능(서비스 제안) 상세 페이지 */
export function proposalUrl(id: string): string {
  return withBase(`proposals/${id}/`);
}

/** 제안은 모두 미구현 아이디어다. 카드와 상세 페이지에서 같은 문구를 쓴다. */
export const PROPOSAL_STATUS = '미구현 제안';

export const categoryLabels: Record<Project['data']['category'], string> = {
  'ai-ml': 'AI·머신러닝',
  research: '연구',
  'vibe-coding': '바이브 코딩',
  etc: '기타',
};

/** 목록 필터에 보여 줄 분류 순서 */
export const categoryOrder: Project['data']['category'][] = [
  'ai-ml',
  'research',
  'vibe-coding',
  'etc',
];

export const statusLabels: Record<Project['data']['status'], string> = {
  completed: '완료',
  prototype: '프로토타입',
  'in-progress': '진행 중',
  experiment: '실험',
  discontinued: '중단',
};

/** 저자 순서 표기. 0 → '제1저자' */
export function authorPositionLabel(index: number): string {
  return `제${index + 1}저자`;
}

export const evidenceKindLabels: Record<string, string> = {
  commit: '커밋',
  code: '코드',
  doc: '문서',
  paper: '논문',
  photo: '사진',
  certificate: '증서',
  repo: '저장소',
  test: '테스트',
};

const PRESENT = 'present';

/** '2026-04' → '2026.04', 'present' → '현재' */
function formatYearMonth(value: string): string {
  return value === PRESENT ? '현재' : value.replace('-', '.');
}

export function formatPeriod(period: Project['data']['period']): string | undefined {
  if (!period) return undefined;
  const start = formatYearMonth(period.start);
  if (!period.end || period.end === period.start) return start;
  return `${start} – ${formatYearMonth(period.end)}`;
}

export function formatTeam(team: Project['data']['team']): string {
  if (team.type === 'personal') return '개인';
  const size = team.size ? `팀 ${team.size}명` : '팀';
  return team.lead ? `${size}, 팀장` : size;
}

/** 같은 묶음 안에서는 대표 프로젝트 먼저, 그다음 order 순 */
function byFeaturedThenOrder(a: Project, b: Project): number {
  return (
    Number(b.data.featured) - Number(a.data.featured) ||
    a.data.order - b.data.order ||
    a.id.localeCompare(b.id)
  );
}

/** 상위 프로젝트에 속한 하위 사례. 주요 사례가 먼저, 보조 사례가 나중에 온다. */
export function childrenOf(parentId: string, projects: Project[]): Project[] {
  return projects
    .filter((p) => p.data.parent === parentId)
    .sort(
      (a, b) => Number(a.data.supporting) - Number(b.data.supporting) || byFeaturedThenOrder(a, b),
    );
}

/** 분류 순서대로 정렬하고, 하위 사례는 상위 프로젝트 바로 뒤에 둔다. */
export function sortProjects(projects: Project[]): Project[] {
  const ids = new Set(projects.map((p) => p.id));
  const topLevel = projects
    .filter((p) => !p.data.parent || !ids.has(p.data.parent))
    .sort(
      (a, b) =>
        categoryOrder.indexOf(a.data.category) - categoryOrder.indexOf(b.data.category) ||
        byFeaturedThenOrder(a, b),
    );
  return topLevel.flatMap((p) => [p, ...childrenOf(p.id, projects)]);
}
