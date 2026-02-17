# Prompt Translator

하나의 프롬프트를 여러 AI 이미지 생성 모델에 맞게 자동 변환하는 웹 앱.

**Live:** https://prompt-translator.pages.dev

## 지원 모델

| 모델 | 프롬프트 스타일 | 네거티브 프롬프트 | 비고 |
|------|----------------|------------------|------|
| Stable Diffusion 1.5 | Tags | O | 퀄리티 태그 자동 추가 |
| Stable Diffusion XL | Hybrid | O | 듀얼 CLIP 인코더 |
| Stable Diffusion 3.5 | Hybrid | O | 트리플 인코더 |
| Flux | Natural language | X | 태그→자연어 자동 변환 |
| NoobAI / Illustrious XL | Tags | O | Danbooru 포맷 |
| Pony Diffusion V6 XL | Tags | O | score_9 시스템 |
| Z-Image (Tongyi) | Natural language | X | 6B DiT, T5 인코더 |

## 주요 기능

- **통합 프롬프트 입력** — 하나의 프롬프트로 여러 모델 동시 번역
- **CJK 자동 감지** — 한국어/중국어/일본어 입력 시 영어 번역
- **모델별 최적화** — CFG, Steps, 토큰 제한 등 자동 매핑
- **다크모드** — 시스템 설정 연동 + 수동 토글
- **태그↔자연어 변환** — 모델 요구사항에 맞춰 자동 변환

## 기술 스택

- **Framework:** Next.js 16 (Static Export)
- **UI:** Tailwind CSS v4, Radix UI, Lucide Icons
- **Testing:** Vitest
- **Deploy:** Cloudflare Pages

## 개발

```bash
npm install
npm run dev       # 개발 서버 (http://localhost:3000)
npm run build     # 정적 빌드 (out/)
npx vitest run    # 테스트 실행
```

## 배포

```bash
npm run build
npx wrangler pages deploy out --project-name prompt-translator
```
