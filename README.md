# Prompt Translator

> One prompt, every platform

프롬프트 하나로 여러 이미지 생성 모델에 최적화된 프롬프트를 만들어주는 룰 기반 번역기.
각 모델의 프롬프트 스타일(태그/자연어/하이브리드), CFG, Steps, 토큰 제한 등을 자동으로 맞춰준다.

https://prompt-translator.pages.dev

## 지원 모델

| 모델 | 스타일 | Neg. | CFG | 인코더 |
|------|--------|------|-----|--------|
| SD 1.5 | Tags | O | 1–20 | CLIP-L/14 |
| SDXL | Hybrid | O | 1–15 | CLIP-L/14 + OpenCLIP-bigG |
| SD 3.5 | Hybrid | O | 1–10 | CLIP-L/14 + OpenCLIP-bigG + T5-XXL |
| Flux | Natural | X | 1–7 | CLIP-L + T5-XXL |
| NoobAI / Illustrious XL | Tags | O | 1–12 | CLIP-L/14 + OpenCLIP-bigG |
| Pony Diffusion V6 XL | Tags | O | 1–15 | CLIP-L/14 + OpenCLIP-bigG |
| Z-Image (Tongyi) | Natural | X | 1–7 | T5 |

## 번역 동작

- **Tags → Natural**: Flux, Z-Image 등 자연어 모델 대상으로 태그를 문장으로 변환
- **Quality/Score 태그 제거**: `masterpiece`, `best quality`, `score_9` 등 불필요한 태그 자동 제거
- **Quality 태그 삽입**: SD 1.5, NoobAI 등 필요한 모델에 퀄리티 태그 자동 추가
- **Score 태그 삽입**: Pony V6의 `score_9, score_8_up, ...` 자동 프리픽스
- **Negative 프롬프트 경고**: 미지원 모델(Flux, Z-Image)에서 네거티브 입력 시 경고
- **CFG / Steps 매핑**: 0–10 품질 슬라이더 → 모델별 범위에 자동 매핑

## 기능

- 다크모드 (시스템 설정 연동 + 수동 토글)
- CJK 언어 감지 및 영어 번역
- 번역 히스토리 (IndexedDB)

## 구조

```
src/
├── app/                          # Next.js App Router
├── components/
│   ├── ui/                       # shadcn/ui 컴포넌트
│   ├── prompt/                   # 입력 패널 (에디터, 파라미터, CJK)
│   ├── platform/                 # 모델 선택
│   └── results/                  # 번역 결과 뷰
├── contexts/                     # TranslationContext, CjkTranslationContext
└── lib/
    ├── types/                    # UnifiedPrompt, ModelConfig, TranslationResult
    ├── translation/
    │   ├── engine.ts             # 번역 엔진 (모델 순회)
    │   ├── platforms/            # 모델별 번역기 (SD15, SDXL, Flux, ...)
    │   └── utils/                # prompt-format, quality-map, aspect-ratio
    └── cjk/                      # 언어 감지, 번역 API
```

## 개발

```bash
npm install
npm run dev          # http://localhost:3000
npx vitest run       # 테스트 (108 tests)
npx tsc --noEmit     # 타입 체크
```

## 배포

```bash
npm run build
npx wrangler pages deploy out --project-name prompt-translator
```

## 스택

Next.js 16 · React 19 · Tailwind CSS v4 · Radix UI · Vitest · Cloudflare Pages
