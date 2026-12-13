# 바라카작은도서관 웹사이트

GitHub Pages로 운영하는 정적 웹사이트입니다.

- **메인 사이트 (GitHub Pages)**: 단체 소개, 사업, 후원, 숍 상품 진열
- **국내 결제 (아임웹)**: 숍의 "국내 구매" 버튼 → 아임웹 상품 페이지에서 결제
- **해외 결제 (PayPal)**: 숍의 "Buy (Global)" 버튼 → 사이트 안에서 PayPal 결제창이 열림 (USD)

```
index.html      홈
about.html      소개 (단체소개·인사말·비전·연혁·섬기는 사람들·오시는 길)
programs.html   사업
shop.html       숍 (아임웹 + PayPal)
support.html    후원·나눔·자원봉사
assets/js/config.js   ← 연락처·사업자정보·아임웹 주소·PayPal 설정
data/products.js      ← 상품 목록 (상품 추가는 여기서)
assets/css/style.css  디자인
assets/img/           이미지
docs/DESIGN.md        디자인 기준 (색·글꼴·레퍼런스 분석·문구 규칙)
.claude/skills/       Claude Code 스킬 (frontend-design, korean-humanizer, site-design-replication)
```

### 함께 들어 있는 스킬
Claude Code로 이 폴더를 열면 아래 스킬을 쓸 수 있습니다. 출처와 라이선스는 각 폴더에 있습니다.
- `frontend-design` (anthropics/skills) — 흔한 AI 디자인 습관을 피하는 기준
- `korean-humanizer` (dotoricode/korean-humanizer, MIT) — "AI 티 빼줘"로 한국어 문구 다듬기
- `site-design-replication` (JDerekLomas/claude-code-skills, MIT) — 레퍼런스 사이트에서 디자인 토큰 뽑기

---

## 1. 자주 하는 수정

| 하고 싶은 일 | 고칠 파일 |
|---|---|
| 상품 추가·가격 변경·품절 처리 | `data/products.js` |
| 전화번호·이메일·주소·사업자정보 | `assets/js/config.js` |
| 아임웹 쇼핑몰 주소 | `config.js` 의 `shopUrl` |
| PayPal 설정, 해외 배송비 | `config.js` 의 `paypal` |

GitHub 웹사이트에서 파일을 열고 연필(✏️) 아이콘으로 수정한 뒤 **Commit changes**를 누르면 1~2분 뒤 사이트에 반영됩니다.

### 상품 하나 추가하기
1. 아임웹에 상품을 먼저 등록하고, 상품 상세 페이지 주소를 복사합니다.
2. 상품 사진을 `assets/img/` 에 올립니다 (정사각형, 1000×1000px 정도 권장).
3. `data/products.js` 의 마지막 상품 덩어리 `{ ... }` 를 복사해서 붙여 넣고 내용을 바꿉니다.
   - `imwebUrl`: 1번에서 복사한 주소
   - `priceUsd`: 해외 판매가 (해외 판매를 안 하면 `null`)
   - `international`: 해외 배송 가능하면 `true`
   - `comingSoon`: 판매를 시작하면 `false`

---

## 2. 처음 배포하기 (GitHub Pages)

1. GitHub에서 새 저장소(repository)를 만듭니다. 예: `baraka-website`
2. 이 폴더를 그 저장소에 올립니다.
   ```powershell
   git remote add origin https://github.com/<계정>/baraka-website.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages**에서 Source를 **Deploy from a branch**, 브랜치를 `main` / `/ (root)` 로 지정합니다.
4. 잠시 후 `https://<계정>.github.io/baraka-website/` 에서 사이트가 열립니다.

### 도메인 연결 (barakakorea.com)
- **메인**: `barakakorea.com` / `www.barakakorea.com` → GitHub Pages
  - Settings → Pages → Custom domain에 `www.barakakorea.com` 입력 (저장소에 `CNAME` 파일이 생깁니다)
  - 도메인 업체 DNS: `www` 는 CNAME `<계정>.github.io`, 루트(@)는 A 레코드 `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - **Enforce HTTPS** 체크
- **쇼핑몰**: `shop.barakakorea.com` → 아임웹 (아임웹 관리자 → 도메인 연결 안내에 따라 CNAME 추가)

> ⚠️ **도메인을 옮기기 전에 이미지부터 옮기세요.** 지금 홈·소개 페이지의 활동 사진은 기존 Weebly 사이트(`barakakorea.com/uploads/...`)에서 불러옵니다. 도메인이 GitHub로 넘어가면 이 사진들이 사라지므로, 사진을 `assets/img/` 로 내려받아 넣고 `config.js` 의 `imgBase` 를 `"assets/img/"` 로 바꿔야 합니다.

---

## 3. 아임웹 설정 (국내 결제)

1. 아임웹에서 쇼핑몰 사이트를 만들고 **쇼핑 → 상품 관리**에서 상품을 등록합니다.
2. **쇼핑 → 결제 설정**에서 PG(토스페이먼츠, KG이니시스 등) 전자결제를 신청합니다. 사업자등록증, 통신판매업 신고증, 통장 사본이 필요합니다.
3. 아임웹 도메인을 `shop.barakakorea.com` 으로 연결하고, `config.js` 의 `shopUrl` 을 바꿉니다.
4. 아임웹 사이트 상단 메뉴에 "바라카 홈" 링크(`https://www.barakakorea.com`)를 넣어 두면 구매자가 오가기 편합니다.

---

## 4. PayPal 설정 (해외 결제)

1. [paypal.com](https://www.paypal.com/kr/business) 에서 **비즈니스 계정**을 만듭니다 (단체 명의 권장).
2. [developer.paypal.com](https://developer.paypal.com) 에 같은 계정으로 로그인 → **Apps & Credentials**.
3. **Sandbox(테스트)** 탭에서 앱의 **Client ID**를 복사해 `config.js` 의 `paypal.clientId` 에 넣습니다.
4. `data/products.js` 에서 시험할 상품의 `comingSoon` 을 `false` 로 바꾸고, 숍에서 "Buy (Global)"로 테스트 결제를 해 봅니다. (Sandbox 테스트용 구매자 계정은 개발자 대시보드 → Sandbox accounts 에 있습니다.)
5. 잘 되면 **Live** 탭의 Client ID로 교체합니다.
6. PayPal 계정에 국내 은행 계좌를 연결하면 받은 대금을 원화로 출금할 수 있습니다.

### 꼭 알아둘 점
- **Client ID는 공개돼도 괜찮지만, Secret은 절대 파일에 넣지 마세요.** 이 사이트는 서버가 없어서 Secret이 필요 없습니다.
- 서버 없이 브라우저에서 결제 금액을 만드는 방식이라, 이론상 금액을 조작한 결제가 들어올 수 있습니다. **발송 전 PayPal 대시보드에서 결제 금액이 상품가와 맞는지 꼭 확인하세요.** 주문이 많아지면 PayPal 대시보드의 "PayPal 버튼(호스팅 버튼)"이나 서버 연동으로 바꾸는 것을 권장합니다.
- 주문 알림은 PayPal 가입 이메일로 옵니다. 구매자의 배송지 주소도 PayPal 거래 상세에서 확인할 수 있습니다.
- **식품(밀키트)은 국가별 식품 수입 규정 때문에 해외 배송이 어렵습니다.** 기본값으로 해외 판매를 꺼 두었습니다.
- 해외 배송비는 `config.js` 의 `intlShippingUsd` (주문 1건당 고정). 우체국 EMS/K-Packet 요금을 참고해 정하세요.

---

## 5. 내 컴퓨터에서 미리 보기

`index.html` 을 더블클릭하면 브라우저에서 바로 열립니다. (PayPal 결제창 테스트는 GitHub Pages에 올린 뒤 하는 것이 정확합니다.)

## 6. 아직 채워야 할 정보

- [ ] 사업자등록번호, 통신판매업 신고번호, 정확한 상호 (`config.js` → 푸터에 법적 필수 표시)
- [ ] 후원 계좌 (`support.html`)
- [ ] 이태원라볶이 밀키트 가격·사진·아임웹 주소 (`data/products.js`)
- [ ] 활동 사진을 `assets/img/` 로 옮기기
- [ ] SNS 주소 (`config.js` → `sns`)
- [ ] 인사말 전문 (`about.html`)
