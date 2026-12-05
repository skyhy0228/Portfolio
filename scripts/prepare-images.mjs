// 원본 자료(image/)에서 사이트용 이미지 사본을 만든다.
// - 원본은 수정하지 않는다.
// - EXIF 방향을 반영한 뒤 메타데이터(촬영 기기, 위치 정보 등)를 모두 제거한다.
// - 최대 너비를 제한해 저장소 용량을 줄인다. 반응형 크기·WebP/AVIF 변환은 Astro 빌드가 담당한다.
//
// - 증서의 서명 등은 masks 영역을 단색으로 덮어 가린다.
//   블러는 글자가 복원될 수 있어 쓰지 않는다. 덮는 색은 sample 영역(빈 종이 부분)의 평균색이다.
//
// 사용하지 않는 원본과 이유:
// - 중국 1_1등상-교통대학.pdf: 같은 상장을 이미지로 받은 중국.PNG를 쓴다.
// - 논문 PDF 2편: 공저자 연락처가 포함되어 있고 배포 권한이 확인되지 않아 공개하지 않는다.
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'image');
const outputDir = path.join(root, 'src', 'assets');

const MAX_WIDTH = 2400;
// 증명사진은 첫 화면에서 최대 약 18rem 너비로 보이므로 고해상도 화면 2배를 고려해도 이 정도면 충분하다.
const PORTRAIT_MAX_WIDTH = 900;
const JPEG_QUALITY = 84;

// 증서는 화면에서 최대 약 800px로 보이므로 2배 밀도까지 고려한 크기
const CERTIFICATE_MAX_WIDTH = 1600;

/**
 * @typedef {{ left: number; top: number; width: number; height: number }} Rect
 * @type {{ source: string; output: string; maxWidth?: number; crop?: Rect; masks?: Rect[]; sample?: Rect }[]}
 */
const jobs = [
  { source: '가드레일 경진대회.jpg', output: 'activities/ai-bootcamp-award.jpg' },
  { source: '네팔.jpg', output: 'activities/nepal-volunteer.jpg' },
  { source: '총동 기부.jpg', output: 'activities/student-council-donation.jpg' },
  { source: '증명사진.jpg', output: 'profile/portrait.jpg', maxWidth: PORTRAIT_MAX_WIDTH },
  {
    // UNLV 수료증: 프로그램 책임자의 서명을 가린다 (원본 2120x1584 기준 좌표)
    source: '미국.jpg',
    output: 'activities/unlv-certificate.jpg',
    maxWidth: CERTIFICATE_MAX_WIDTH,
    masks: [{ left: 322, top: 1186, width: 425, height: 114 }],
    sample: { left: 960, top: 1200, width: 300, height: 60 },
  },
  {
    // 창업대회 상장: 팀원 이름은 공개해도 된다고 사용자가 확인함 (2026-12-06)
    source: '중국.PNG',
    output: 'activities/startup-award-certificate.jpg',
    maxWidth: CERTIFICATE_MAX_WIDTH,
  },
];

/** 단색 사각형들을 그린 SVG (sharp composite 입력) */
async function maskOverlay(input, job, width, height) {
  const stats = await sharp(input).rotate().extract(job.sample).stats();
  const [r, g, b] = stats.channels.slice(0, 3).map((c) => Math.round(c.mean));
  const rects = job.masks
    .map(
      (m) =>
        `<rect x="${m.left}" y="${m.top}" width="${m.width}" height="${m.height}" fill="rgb(${r},${g},${b})"/>`,
    )
    .join('');
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${rects}</svg>`,
  );
}

for (const job of jobs) {
  const input = path.join(sourceDir, job.source);
  const output = path.join(outputDir, job.output);
  await mkdir(path.dirname(output), { recursive: true });

  try {
    await stat(input);
  } catch {
    console.error(`원본 파일이 없습니다: ${input}`);
    process.exitCode = 1;
    continue;
  }

  let pipeline = sharp(input).rotate();
  if (job.masks?.length && job.sample) {
    // 가림 처리는 원본 좌표에서 먼저 적용한 뒤 크기를 줄인다
    const meta = await sharp(input).rotate().metadata();
    const overlay = await maskOverlay(input, job, meta.width, meta.height);
    const masked = await pipeline.composite([{ input: overlay, left: 0, top: 0 }]).toBuffer();
    pipeline = sharp(masked);
  }
  if (job.crop) pipeline = pipeline.extract(job.crop);

  const info = await pipeline
    .resize({ width: job.maxWidth ?? MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toFile(output);

  const outMeta = await sharp(output).metadata();
  const hasExif = Boolean(outMeta.exif);
  console.info(
    `${job.source} → ${path.relative(root, output)} (${info.width}x${info.height}, ${Math.round(info.size / 1024)}KB, EXIF ${hasExif ? '남아 있음' : '제거됨'})`,
  );
  if (hasExif) process.exitCode = 1;
}
