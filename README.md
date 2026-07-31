# HMK 스토리지 — 사업계획 홈페이지 최종본

무인 공유창고 × AI 프롭테크 × 토큰증권(STO) 사업계획을 소개하는 정적 웹사이트입니다.
빌드 도구 없이 순수 HTML / CSS / JS로만 구성되어 있어, 저장소에 올리는 것만으로 바로 배포됩니다.

## 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 — 히어로, 여섯 개의 숫자, 사업 개념도(순환 모델), 챕터 요약과 목차 |
| `market.html` | 01 왜 지금인가 — 시장 진단, 침투율 비교, 시장 추이, 건축법 개정 |
| `business.html` | 02 무엇을 하는가 — AI 소싱 퍼널, 플랫폼 설계도, 상품 설계, 고객군, 경쟁력, AIoT |
| `execution.html` | 03 검증된 실행 — 보유 물건 3건, 표준 대비 실측 |
| `financials.html` | 04 재무 계획 — 매장 단위 경제성, 매장 확장, 5개년 손익계산서 |
| `exit.html` | 05 회수 구조 — STO 제도화 타임라인, 발행가치 산정, 4개년 발행 스케줄 |
| `plan.html` | 06 사업 추진 계획 — 소요자금, 경쟁력, 리스크 대응, 로드맵 |
| `team.html` | 조직 — 5개 사업 조직 조직도, 핵심 인력 8인 프로필 |
| `contact.html` | 사업 문의 · 협업 제안 — 문의 폼, 직접 연락, 법적 고지 |
| `404.html` | 잘못된 주소 접근 시 안내 페이지 |

공통 리소스는 `assets/` 안에 있습니다 (`style.css`, `site.js`, 로고 · 파비콘 · OG 이미지).

## 배포 전에 한 가지만 바꿔 주세요 — 문의 수신 이메일

`contact.html` 하단 스크립트의 아래 줄에 문의를 받을 이메일 주소를 넣어 주세요.

```js
var CONTACT_EMAIL = "";   // 예) var CONTACT_EMAIL = "contact@hmkstorage.co.kr";
```

주소를 넣으면 문의 페이지의 "메일 앱으로 보내기" 버튼이 해당 주소로 메일 창을 열고,
"직접 연락" 카드에도 이메일이 표시됩니다. 비워 두어도 사이트는 정상 동작하며,
이 경우 받는사람이 비어 있는 메일 창이 열립니다. "문의 내용 복사" 버튼은 주소와 무관하게 항상 동작합니다.

## GitHub에 올리기

1. GitHub에서 새 저장소를 만듭니다 (예: `hmk-storage-site`).
2. 이 폴더의 파일 전체를 저장소 루트에 올립니다. 웹 화면에서 *Add file → Upload files*로
   전부 끌어다 놓아도 되고, 명령줄이라면 다음과 같습니다.

```bash
git init
git add .
git commit -m "HMK 스토리지 사업계획 홈페이지"
git branch -M main
git remote add origin https://github.com/<계정명>/hmk-storage-site.git
git push -u origin main
```

## Cloudflare Pages로 배포하기

1. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git**
2. 위에서 만든 저장소를 선택합니다.
3. 빌드 설정은 다음과 같이 둡니다.
   - Framework preset: **None**
   - Build command: (비워 두기)
   - Build output directory: **/**
4. Deploy를 누르면 `https://<프로젝트명>.pages.dev` 주소로 사이트가 열립니다.

GitHub Pages를 쓰는 경우에도 동일하게 동작합니다.
(저장소 Settings → Pages → Branch: `main`, 폴더: `/ (root)`)

## 도메인을 연결한 뒤

현재 HTML의 canonical · OG 태그와 `robots.txt`, `sitemap.xml`에는 임시 주소
`https://hmk-storage.pages.dev`가 들어 있습니다. 실제 배포 주소(또는 연결한 도메인)가 정해지면
전체 파일에서 이 주소를 한 번에 치환해 주세요. 치환하지 않아도 사이트 동작에는 문제가 없고,
검색 노출과 링크 미리보기(카카오톡 · 슬랙 등)의 정확도에만 영향을 줍니다.

## 법적 고지

본 사이트는 HMK 스토리지의 사업 소개를 목적으로 작성되었으며, 투자 권유 또는 청약 권유를
목적으로 하지 않습니다. 수록된 재무 추정치는 계획 기준 예시로 실제 결과를 보장하지 않습니다.
무단 복제 · 배포를 금합니다.
