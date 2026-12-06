// 콘텐츠 컬렉션 스키마
// 원칙: 확인된 사실만 넣는다. 확인되지 않은 값은 필드를 비워 두고 internal/content-verification.md에 기록한다.
// 모든 데이터는 UI와 분리되어 있어 향후 기업별 PDF 포트폴리오 제작 시 그대로 재사용할 수 있다.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** 주장의 근거: 커밋, 코드, 문서, 논문, 사진 등 */
const evidence = z.object({
  label: z.string(),
  kind: z.enum(['commit', 'code', 'doc', 'paper', 'photo', 'certificate', 'repo', 'test']),
  url: z.url().optional(),
});

const withEvidence = { evidence: z.array(evidence).default([]) };

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** 기술 목록 등 좁은 자리에서 쓰는 짧은 이름 */
      shortTitle: z.string().optional(),
      /** 한 줄 설명: 무엇을 하는 프로젝트인가 */
      subtitle: z.string(),
      category: z.enum(['ai-ml', 'research', 'vibe-coding', 'etc']),
      featured: z.boolean().default(false),
      /** 같은 분류 안에서의 노출 순서 (작을수록 먼저) */
      order: z.number().default(100),
      /** 상세 페이지 생성 여부 */
      detail: z.boolean().default(false),
      /** 상위 프로젝트 id. 예: 바이브 코딩의 개별 사례는 'vibe-coding' */
      parent: z.string().optional(),
      /** 상위 프로젝트 페이지에서 '그 밖의 사례'로 따로 묶어 보여 줄지 여부 */
      supporting: z.boolean().default(false),
      period: z
        .object({
          start: z.string(),
          /** 진행 중이면 'present' */
          end: z.string().optional(),
          note: z.string().optional(),
        })
        .optional(),
      status: z.enum(['completed', 'prototype', 'in-progress', 'experiment', 'discontinued']),
      team: z.object({
        type: z.enum(['personal', 'team']),
        /** 프로젝트에 참여한 인원. 논문 저자 수와 다를 수 있다. */
        size: z.number().int().positive().optional(),
        lead: z.boolean().default(false),
        note: z.string().optional(),
      }),
      /** 본인 역할 한 줄 */
      role: z.string(),
      /** 카드에 보여 줄 대표 성과 한 줄 (확인된 사실만) */
      outcome: z.string().optional(),
      /** 카드·목록용 요약 (2문장 이내) */
      summary: z.string(),
      problem: z.string().optional(),
      techStack: z.array(z.string()),
      /** 메인 페이지에 노출할 핵심 포인트 (3개 내외) */
      highlights: z.array(z.string()).default([]),
      architecture: z
        .object({
          caption: z.string(),
          stages: z.array(
            z.object({
              title: z.string(),
              items: z.array(z.string()),
            }),
          ),
          note: z.string().optional(),
        })
        .optional(),
      implementation: z
        .array(z.object({ title: z.string(), body: z.string(), ...withEvidence }))
        .default([]),
      technicalDecisions: z
        .array(z.object({ decision: z.string(), reason: z.string(), ...withEvidence }))
        .default([]),
      challenges: z
        .array(
          z.object({
            problem: z.string(),
            solution: z.string(),
            result: z.string().optional(),
            ...withEvidence,
          }),
        )
        .default([]),
      contribution: z
        .object({
          mine: z.array(z.string()),
          /** team 목록의 제목. 연구처럼 분담이 나뉘지 않은 경우 바꿔 쓴다. */
          teamTitle: z.string().default('팀원이 맡은 일'),
          team: z.array(z.string()).default([]),
          /** AI 코딩 도구 활용 방식에 대한 사실 기반 설명 */
          aiAssist: z.string().optional(),
          ...withEvidence,
        })
        .optional(),
      evaluation: z
        .array(
          z.object({
            metric: z.string(),
            value: z.string(),
            context: z.string(),
            /** 측정 주체가 본인이 아닌 경우 등 해석 주의 사항 */
            caveat: z.string().optional(),
            ...withEvidence,
          }),
        )
        .default([]),
      results: z.array(z.string()).default([]),
      limitations: z.array(z.string()).default([]),
      award: z
        .object({
          title: z.string(),
          event: z.string(),
          ...withEvidence,
        })
        .optional(),
      links: z
        .object({
          github: z.url().optional(),
          demo: z.url().optional(),
          paper: z.url().optional(),
        })
        .default({}),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
      visibility: z.enum(['public', 'private']),
      /** 프로젝트 전체에 대한 대표 근거 */
      ...withEvidence,
    }),
});

const publications = defineCollection({
  loader: file('src/content/publications.yaml'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    titleKo: z.string().optional(),
    authors: z.array(z.string()),
    /** authors 배열에서 본인의 위치 (0부터) */
    selfIndex: z.number().int().nonnegative(),
    role: z.enum(['first-author', 'co-author']),
    /** authors 배열에서 교신저자의 위치 (0부터) */
    correspondingIndex: z.number().int().nonnegative().optional(),
    venue: z.string().optional(),
    year: z.number().int().optional(),
    type: z.enum(['conference', 'journal', 'preprint', 'manuscript']),
    presentation: z.enum(['oral', 'poster']).optional(),
    /** 게재·발표 상태. 예: '논문집 게재 및 발표' */
    status: z.string().optional(),
    /** 논문 저자와 프로젝트 참여 인원의 차이 등 해석에 필요한 설명 */
    note: z.string().optional(),
    summary: z.string(),
    keywords: z.array(z.string()).default([]),
    /** 관련 프로젝트 id */
    project: z.string().optional(),
    url: z.url().optional(),
    ...withEvidence,
  }),
});

const activities = defineCollection({
  loader: file('src/content/activities.yaml'),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      title: z.string(),
      kind: z.enum(['leadership', 'global', 'volunteer', 'award', 'education']),
      /** 확인된 경우에만 표시 */
      period: z.string().optional(),
      /** 정렬용 (YYYY-MM). 기간을 모르면 생략하며 목록 끝에 둔다. */
      sortKey: z.string().optional(),
      organization: z.string().optional(),
      role: z.string().optional(),
      summary: z.string(),
      points: z.array(z.string()).default([]),
      images: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      ...withEvidence,
    }),
});

/** ArchitectureFlow 컴포넌트로 그리는 단계 흐름 */
const flow = z.object({
  caption: z.string(),
  stages: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
  note: z.string().optional(),
});

/**
 * 입사 후 구현해 보고 싶은 기능(서비스 제안).
 * 개발한 프로젝트와 섞이지 않도록 별도 컬렉션으로 둔다. 모두 미구현 아이디어다.
 * 외부 서비스에 대한 서술은 공개 자료로 확인한 것만 observed에 출처와 함께 적는다.
 */
const proposals = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proposals' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    order: z.number().default(100),
    /** 대상 서비스 */
    target: z.string(),
    /** 관련 분야 */
    fields: z.array(z.string()),
    /** 제안 목적 한 줄 */
    purpose: z.string(),
    /** 카드에 보여 줄 핵심 기능 */
    features: z.array(z.string()),
    /** 구분. 예: '개인 서비스 아이디어' */
    kind: z.string(),
    /** 카드용 요약 (2문장 이내) */
    summary: z.string(),
    /** 상세 페이지 첫 문장 */
    intro: z.string(),
    /** 기존 서비스와 구분되는 점 */
    difference: z.string(),
    /** 공개 자료를 확인한 시점 (YYYY-MM-DD) */
    researchedAt: z.string(),
    observed: z.array(
      z.object({
        title: z.string(),
        body: z.string(),
        source: z.object({ label: z.string(), url: z.url() }),
      }),
    ),
    problem: z.string(),
    hypotheses: z.array(z.string()),
    /** 기능 설명 블록. 필요한 요소만 채운다. */
    sections: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        lead: z.string().optional(),
        flow: flow.optional(),
        /** 텍스트로 그리는 가상 화면 (실제 작품명·이미지는 쓰지 않는다) */
        mock: z
          .object({
            heading: z.string(),
            caption: z.string(),
            items: z.array(z.object({ title: z.string(), text: z.string() })),
          })
          .optional(),
        cardsTitle: z.string().optional(),
        cards: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
        listTitle: z.string().optional(),
        list: z.array(z.string()).default([]),
        /** 전제 조건이나 주의 사항 */
        callout: z.string().optional(),
      }),
    ),
    evaluation: z.object({
      hypothesis: z.string(),
      control: z.string(),
      treatment: z.string(),
      metrics: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
      note: z.string(),
    }),
    /** 기존 프로젝트 경험과의 연결 (project는 projects 컬렉션 id) */
    connections: z.array(
      z.object({
        project: z.string(),
        area: z.string(),
        experience: z.string(),
        application: z.string(),
      }),
    ),
    limitations: z.array(z.string()),
  }),
});

export const collections = { projects, publications, activities, proposals };
