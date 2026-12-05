// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 프로젝트 페이지(https://skyhy0228.github.io/Portfolio/)에 맞춘 설정
export default defineConfig({
  site: 'https://skyhy0228.github.io',
  base: '/Portfolio',
  // 디렉터리형 URL(/projects/knut-halt/)로 생성해 GitHub Pages에서 새로고침·직접 접근 시 404가 나지 않게 한다.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // 페이지 CSS는 작으므로(약 20KB) HTML에 넣어 렌더링을 막는 요청을 없앤다.
    // 큰 웹폰트 CSS는 BaseLayout에서 별도로 비동기 로드한다.
    inlineStylesheets: 'always',
  },
  integrations: [sitemap()],
  image: {
    // 원격 이미지는 사용하지 않는다. 모든 이미지는 src/assets에서 빌드 시 최적화한다.
    domains: [],
  },
});
