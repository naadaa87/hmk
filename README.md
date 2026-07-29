# HMK 스토리지 — 사업계획 웹사이트

무인 공유창고 부동산·토큰증권(STO) 사업 구조를 소개하는 정적 웹사이트입니다.
빌드 도구나 프레임워크 없이 순수 HTML·CSS·JavaScript로만 작성했습니다.

---

## 페이지 구성

| 파일 | 페이지 | 다루는 내용 |
|---|---|---|
| `index.html` | 홈 | 사업 정의, 세 가지 질문, 자본 순환 5단계, 5개년 요약 |
| `business.html` | 사업 구조 | 3단 구조, 자본 순환 상세, 표준 매장 전제 |
| `market.html` | 시장과 기회 | 왜 지금인가, 건축법 개정, 시장 규모, 수요 구조 |
| `sourcing.html` | AI 소싱 플랫폼 | 5단계 프로세스, 매입 기준선 |
| `portfolio.html` | 보유 물건 | 일산·화성·강동 3건, 실증 데이터 비교 |
| `operation.html` | 무인 운영 모델 | 상품 정의, 5대 경쟁력, AIoT, 매장 경제성 |
| `sto.html` | 토큰증권 구조 | 발행가치 산정, 발행 로직, 일정, 투자자 관점 |
| `financials.html` | 재무 계획 | 5개년 손익, CAPEX 민감도, 위험 관리 |
| `partnership.html` | 협업 제안 | 역할 분담, 제안 2건, 진행 순서 |

읽는 순서는 **싸게 살 수 있는가 → 사서 돈이 되는가 → 넣은 돈을 회수할 수 있는가**
세 질문을 따라가도록 짰습니다. 각 페이지 하단의 이전·다음 링크로 순서대로 넘어갈 수 있습니다.

---

## 폴더 구조

```
.
├── index.html          홈
├── business.html       이하 8개 내용 페이지
├── market.html
├── sourcing.html
├── portfolio.html
├── operation.html
├── sto.html
├── financials.html
├── partnership.html
├── 404.html            없는 주소로 들어왔을 때
├── assets/
│   ├── style.css       전체 스타일 (색상·타이포 토큰 포함)
│   └── site.js         모바일 메뉴, 스크롤 애니메이션, 차트 진입
├── _headers            Cloudflare Pages 캐시·보안 헤더
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## GitHub에 올리기

터미널에서 이 폴더로 이동한 뒤:

```bash
git init
git add .
git commit -m "HMK 스토리지 사업계획 사이트"
git branch -M main
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```

GitHub에서 저장소를 먼저 만들어 두셔야 합니다. `README` 체크는 해제한 빈 저장소로 만드시면 충돌이 없습니다.

---

## Cloudflare Pages에 연결하기

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. GitHub 계정을 연결하고 방금 올린 저장소를 선택합니다.
3. 빌드 설정은 아래와 같이 둡니다. **빌드 명령은 비워두는 것이 중요합니다.**

   | 항목 | 값 |
   |---|---|
   | Framework preset | `None` |
   | Build command | *(비워둠)* |
   | Build output directory | `/` |
   | Root directory | *(비워둠)* |

4. **Save and Deploy** 를 누르면 1분 안에 `프로젝트명.pages.dev` 주소로 올라갑니다.

이후 `main` 브랜치에 push할 때마다 자동으로 다시 배포됩니다.

### 자체 도메인 연결

프로젝트 → **Custom domains** → **Set up a custom domain** 에서 도메인을 입력합니다.
도메인이 Cloudflare에 등록돼 있으면 DNS 레코드가 자동으로 잡히고,
다른 곳에 등록돼 있으면 안내되는 CNAME 값을 해당 등록기관 DNS에 추가하시면 됩니다.

---

## 내용 수정하기

빌드 과정이 없기 때문에 HTML 파일을 직접 열어 고치시면 그대로 반영됩니다.

- **문구와 숫자** — 각 `.html` 파일의 해당 위치를 찾아 수정합니다.
- **메뉴 이름과 순서** — 9개 파일 모두의 `<nav class="nav">`, `<nav class="drawer">` 영역을 함께 고쳐야 합니다.
- **색상과 글꼴** — `assets/style.css` 맨 위 `:root` 블록의 변수만 바꾸면 전체에 적용됩니다.

```css
:root{
  --navy:#1B2E52;    /* 기본 남색 */
  --orange:#DE5A14;  /* 강조 주황 */
  --ink:#0E1829;     /* 어두운 배경 */
  --paper:#F5F7F9;   /* 페이지 배경 */
}
```

로컬에서 확인하려면 이 폴더에서 아래 명령을 실행하고 `http://localhost:8000` 에 접속합니다.

```bash
python3 -m http.server 8000
```

---

## 만들 때 신경 쓴 것

- **외부 의존성 없음** — 프레임워크나 차트 라이브러리를 쓰지 않아 로딩이 빠르고 오래 유지됩니다.
  글꼴만 CDN에서 불러옵니다(Pretendard, IBM Plex Mono).
- **모바일 대응** — 390px 화면까지 확인했습니다. 표는 가로 스크롤로 처리하고, 필요할 때만 안내 문구가 붙습니다.
- **접근성** — 키보드 포커스 표시, 본문 바로가기 링크, `prefers-reduced-motion` 설정 존중.
- **인쇄** — 브라우저 인쇄 시 메뉴와 장식 요소가 빠지고 본문만 나옵니다.

---

## 수치에 대한 안내

사이트에 실린 모든 수치는 HMK 재무모델의 표준 매장 기준 계획치이며 실제 결과를 보장하지 않습니다.
발행 시기·규모·조건은 감정평가, 시장 상황, 주관 증권사와의 협의에 따라 확정됩니다.
본 자료는 투자 권유나 청약 유인을 목적으로 하지 않습니다.
